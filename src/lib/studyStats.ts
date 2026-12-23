/**
 * Student Dashboard analytics.
 *
 * Everything is derived from data already stored on the device: local
 * Predict/sample practice results (`hiraal_predict_rankings_v1`, see
 * predictRanking.ts) and the Smart Revision store. No fabricated results:
 * when a student has no activity yet, the dashboard says so and guides them
 * to their first exam.
 */

import { readLocalPredictRankings, type PredictRankingEntry } from "./predictRanking";
import { readRevisionItems, summarizeRevision, type RevisionSummary } from "./revision";
import type { StorageLike } from "./proSecurity";

export interface SubjectPerformance {
  subjectId: string;
  subjectName: string;
  attempts: number;
  averagePct: number;
  bestPct: number;
  lastPct: number;
  totalTimeSec: number;
}

export interface StudyStats {
  totalExams: number;
  totalTimeSec: number;
  overallAveragePct: number;
  bestScorePct: number;
  /** Consecutive days with at least one exam, ending today or yesterday. */
  streakDays: number;
  subjectPerformance: SubjectPerformance[];
  recentResults: PredictRankingEntry[];
  /** Average of the 5 most recent exams vs the 5 before them. */
  trendDeltaPct: number | null;
  weakestSubject: SubjectPerformance | null;
  revision: RevisionSummary;
  /** True when there is at least one recorded exam. */
  hasActivity: boolean;
}

export function startOfDayMs(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

export function dayKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** Count consecutive days with activity, allowing the streak to start yesterday. */
export function computeStreak(activeDayKeys: Set<string>, now: number = Date.now()): number {
  const today = new Date(now);
  let cursor = startOfDayMs(today);
  const cursorKey = dayKey(cursor);
  if (!activeDayKeys.has(cursorKey)) {
    // Streak may still be alive if the last activity was yesterday.
    const yesterday = new Date(cursor - 24 * 60 * 60 * 1000);
    if (!activeDayKeys.has(dayKey(startOfDayMs(yesterday)))) return 0;
    cursor = startOfDayMs(yesterday);
  }
  let streak = 0;
  while (activeDayKeys.has(dayKey(cursor))) {
    streak += 1;
    cursor -= 24 * 60 * 60 * 1000;
  }
  return streak;
}

export function computeSubjectPerformance(entries: PredictRankingEntry[]): SubjectPerformance[] {
  const bySubject = new Map<string, PredictRankingEntry[]>();
  for (const entry of entries) {
    const list = bySubject.get(entry.subjectId) ?? [];
    list.push(entry);
    bySubject.set(entry.subjectId, list);
  }
  const out: SubjectPerformance[] = [];
  for (const [subjectId, list] of bySubject.entries()) {
    const sorted = [...list].sort((a, b) => b.submittedAt - a.submittedAt);
    const averagePct =
      list.reduce((sum, e) => sum + e.scorePct, 0) / Math.max(1, list.length);
    out.push({
      subjectId,
      subjectName: sorted[0].subjectName,
      attempts: list.length,
      averagePct: Math.round(averagePct * 10) / 10,
      bestPct: Math.max(...list.map((e) => e.scorePct)),
      lastPct: sorted[0].scorePct,
      totalTimeSec: list.reduce((sum, e) => sum + e.elapsedSec, 0),
    });
  }
  // Weakest first: lowest average, then fewest attempts (least practiced).
  out.sort((a, b) => a.averagePct - b.averagePct || a.attempts - b.attempts);
  return out;
}

export function computeTrendDeltaPct(sortedDesc: PredictRankingEntry[]): number | null {
  if (sortedDesc.length < 2) return null;
  const recent = sortedDesc.slice(0, 5);
  const previous = sortedDesc.slice(5, 10);
  if (previous.length === 0) return null;
  const recentAvg = recent.reduce((s, e) => s + e.scorePct, 0) / recent.length;
  const previousAvg = previous.reduce((s, e) => s + e.scorePct, 0) / previous.length;
  return Math.round((recentAvg - previousAvg) * 10) / 10;
}

export function computeStudyStats(
  storage: StorageLike,
  now: number = Date.now()
): StudyStats {
  const school = readLocalPredictRankings(storage, "school");
  const jus = readLocalPredictRankings(storage, "jus");
  const entries = [...school, ...jus].sort((a, b) => b.submittedAt - a.submittedAt);
  const revisionItems = readRevisionItems(storage);
  const revision = summarizeRevision(revisionItems, now);

  const subjectPerformance = computeSubjectPerformance(entries);
  const totalTimeSec = entries.reduce((s, e) => s + e.elapsedSec, 0);
  const overallAveragePct =
    entries.length > 0
      ? Math.round((entries.reduce((s, e) => s + e.scorePct, 0) / entries.length) * 10) / 10
      : 0;

  return {
    totalExams: entries.length,
    totalTimeSec,
    overallAveragePct,
    bestScorePct: entries.length > 0 ? Math.max(...entries.map((e) => e.scorePct)) : 0,
    streakDays: computeStreak(new Set(entries.map((e) => dayKey(e.submittedAt))), now),
    subjectPerformance,
    recentResults: entries.slice(0, 5),
    trendDeltaPct: computeTrendDeltaPct(entries),
    weakestSubject: subjectPerformance[0] ?? null,
    revision,
    hasActivity: entries.length > 0,
  };
}

export type NextAction =
  | { kind: "first_exam"; subjectId?: string }
  | { kind: "revision"; dueCount: number }
  | { kind: "weak_subject"; subjectId: string; subjectName: string; averagePct: number }
  | { kind: "faculty_quiz" };

/**
 * Pick one honest, data-driven next activity. Revision due items win first
 * (spaced repetition works best when reviews are not delayed), then the
 * weakest subject, then a first exam, then the free faculty assessment.
 */
export function pickNextAction(stats: StudyStats): NextAction {
  if (stats.revision.dueNow > 0) return { kind: "revision", dueCount: stats.revision.dueNow };
  if (stats.weakestSubject && stats.weakestSubject.averagePct < 70) {
    return {
      kind: "weak_subject",
      subjectId: stats.weakestSubject.subjectId,
      subjectName: stats.weakestSubject.subjectName,
      averagePct: stats.weakestSubject.averagePct,
    };
  }
  if (!stats.hasActivity) return { kind: "first_exam" };
  return { kind: "faculty_quiz" };
}
