import { faculties } from "../data/quizData";
import type { QuizOutcome } from "../screens/QuizScreen";

export const LAST_QUIZ_STORAGE_KEY = "hk_last_quiz_result_v1";

export interface SavedFacultyMatch {
  id: string;
  percent: number;
}

export interface SavedQuizSummary {
  savedAt: number;
  answered: number;
  planLen: number;
  matches: SavedFacultyMatch[];
}

const VALID_FACULTY_IDS = new Set(faculties.map((f) => f.id));

function isSafePercent(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 100;
}

function isSafeInt(v: unknown, max: number): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
}

/**
 * Persists only non-PII faculty match percentages locally so the Home showcase
 * can reflect a returning student's actual result without storing names or answers.
 */
export function saveLastQuizSummary(outcome: QuizOutcome): void {
  try {
    if (typeof localStorage === "undefined") return;
    const matches = outcome.matches
      .slice(0, 5)
      .filter((m) => VALID_FACULTY_IDS.has(m.f.id) && isSafePercent(m.percent))
      .map((m) => ({
        id: m.f.id,
        percent: Math.round(m.percent),
      }));
    if (matches.length === 0) return;

    const payload: SavedQuizSummary = {
      savedAt: Date.now(),
      answered: Math.max(0, Math.min(200, Math.round(outcome.answered))),
      planLen: Math.max(0, Math.min(200, Math.round(outcome.planLen))),
      matches,
    };
    localStorage.setItem(LAST_QUIZ_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly
  }
}

export function readLastQuizSummary(): SavedQuizSummary | null {
  try {
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(LAST_QUIZ_STORAGE_KEY);
    if (!raw || raw.length > 4096) return null;

    const parsed = JSON.parse(raw) as Partial<SavedQuizSummary>;
    if (!parsed || typeof parsed !== "object") return null;
    if (typeof parsed.savedAt !== "number" || !Number.isFinite(parsed.savedAt) || parsed.savedAt <= 0) {
      return null;
    }
    if (!Array.isArray(parsed.matches) || parsed.matches.length === 0) return null;

    const cleanMatches: SavedFacultyMatch[] = [];
    for (const entry of parsed.matches.slice(0, 5)) {
      if (
        entry &&
        typeof entry === "object" &&
        typeof entry.id === "string" &&
        VALID_FACULTY_IDS.has(entry.id) &&
        isSafePercent(entry.percent)
      ) {
        cleanMatches.push({ id: entry.id, percent: Math.round(entry.percent) });
      }
    }
    if (cleanMatches.length === 0) return null;

    return {
      savedAt: parsed.savedAt,
      answered: isSafeInt(parsed.answered, 200) ? parsed.answered : 0,
      planLen: isSafeInt(parsed.planLen, 200) ? parsed.planLen : 0,
      matches: cleanMatches,
    };
  } catch {
    try {
      localStorage.removeItem(LAST_QUIZ_STORAGE_KEY);
    } catch {
      // ignore
    }
    return null;
  }
}

export function clearLastQuizSummary(): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(LAST_QUIZ_STORAGE_KEY);
  } catch {
    // ignore
  }
}
