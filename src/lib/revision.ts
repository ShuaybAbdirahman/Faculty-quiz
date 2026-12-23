/**
 * Smart Revision - spaced repetition store (local only).
 *
 * When a student answers a Predict exam or free sample-practice question
 * incorrectly, the question is saved here with a review schedule. Correct
 * answers push the next review further out; wrong answers reset the interval
 * to one day. Everything stays on the student's own device (localStorage),
 * so revision works offline and no student data leaves the device.
 */

import type { StorageLike } from "./proSecurity";

export const REVISION_STORAGE_KEY = "hiraal_revision_v1";
export const REVISION_MAX_ITEMS = 500;

export type RevisionScope = "school" | "jus" | "sample";

/** Spaced-repetition intervals in days, from first miss to mastery. */
export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;

export interface RevisionItem {
  /** Stable key: scope + subject + question id. */
  id: string;
  scope: RevisionScope;
  subjectId: string;
  subjectName: string;
  questionId: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  /** Chosen option when first missed (may be -1 when unanswered). */
  lastChosen?: number;
  firstMissedAt: number;
  lastMissedAt: number;
  dueAt: number;
  /** Current step inside REVIEW_INTERVALS_DAYS (0 = next review in 1 day). */
  intervalStep: number;
  reviewCount: number;
  /** True after answering correctly at the longest interval. */
  mastered: boolean;
  /** True when the student has answered it correctly at least once. */
  everCorrect: boolean;
}

export interface MissedQuestionInput {
  scope: RevisionScope;
  subjectId: string;
  subjectName: string;
  questionId: string;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  chosenIndex?: number;
}

function isFiniteNumber(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

function isValidRevisionItem(raw: unknown): raw is RevisionItem {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    (r.scope === "school" || r.scope === "jus" || r.scope === "sample") &&
    typeof r.subjectId === "string" &&
    typeof r.subjectName === "string" &&
    typeof r.questionId === "string" &&
    typeof r.topic === "string" &&
    typeof r.prompt === "string" &&
    Array.isArray(r.options) &&
    r.options.length >= 2 &&
    r.options.every((o) => typeof o === "string") &&
    Number.isInteger(r.correctIndex) &&
    (r.correctIndex as number) >= 0 &&
    (r.correctIndex as number) < r.options.length &&
    typeof r.explanation === "string" &&
    isFiniteNumber(r.firstMissedAt) &&
    isFiniteNumber(r.lastMissedAt) &&
    isFiniteNumber(r.dueAt) &&
    Number.isInteger(r.intervalStep) &&
    (r.intervalStep as number) >= 0 &&
    (r.intervalStep as number) < REVIEW_INTERVALS_DAYS.length &&
    Number.isInteger(r.reviewCount) &&
    (r.reviewCount as number) >= 0 &&
    typeof r.mastered === "boolean" &&
    typeof r.everCorrect === "boolean"
  );
}

export function readRevisionItems(storage: StorageLike): RevisionItem[] {
  const raw = storage.getItem(REVISION_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidRevisionItem);
  } catch {
    return [];
  }
}

function writeRevisionItems(storage: StorageLike, items: RevisionItem[]): void {
  storage.setItem(REVISION_STORAGE_KEY, JSON.stringify(items.slice(0, REVISION_MAX_ITEMS)));
}

export function makeRevisionId(scope: RevisionScope, subjectId: string, questionId: string): string {
  return `${scope}:${subjectId}:${questionId}`;
}

/**
 * Persist a batch of incorrectly answered questions. Re-missing an existing
 * question keeps its history but resets the interval to the first step.
 */
export function saveMissedQuestions(
  storage: StorageLike,
  missed: MissedQuestionInput[],
  now: number = Date.now()
): RevisionItem[] {
  if (missed.length === 0) return readRevisionItems(storage);
  const existing = readRevisionItems(storage);
  const byId = new Map(existing.map((item) => [item.id, item]));

  for (const m of missed) {
    const id = makeRevisionId(m.scope, m.subjectId, m.questionId);
    const prev = byId.get(id);
    const options = m.options.slice(0, 6);
    const correctIndex = Math.min(Math.max(0, Math.round(m.correctIndex)), options.length - 1);
    if (prev) {
      byId.set(id, {
        ...prev,
        subjectName: m.subjectName || prev.subjectName,
        topic: m.topic || prev.topic,
        prompt: m.prompt || prev.prompt,
        options,
        correctIndex,
        explanation: m.explanation || prev.explanation,
        lastChosen: m.chosenIndex,
        lastMissedAt: now,
        dueAt: now + REVIEW_INTERVALS_DAYS[0] * 24 * 60 * 60 * 1000,
        intervalStep: 0,
        mastered: false,
      });
    } else {
      byId.set(id, {
        id,
        scope: m.scope,
        subjectId: m.subjectId,
        subjectName: m.subjectName,
        questionId: m.questionId,
        topic: m.topic,
        prompt: m.prompt,
        options,
        correctIndex,
        explanation: m.explanation,
        lastChosen: m.chosenIndex,
        firstMissedAt: now,
        lastMissedAt: now,
        dueAt: now + REVIEW_INTERVALS_DAYS[0] * 24 * 60 * 60 * 1000,
        intervalStep: 0,
        reviewCount: 0,
        mastered: false,
        everCorrect: false,
      });
    }
  }

  const next = [...byId.values()].sort((a, b) => a.dueAt - b.dueAt);
  writeRevisionItems(storage, next);
  return next;
}

/** Items whose review is due now (dueAt <= now) and not yet mastered. */
export function getDueRevisionItems(items: RevisionItem[], now: number = Date.now()): RevisionItem[] {
  return items.filter((item) => !item.mastered && item.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt);
}

/**
 * Record a revision attempt. Correct answers advance the interval; a correct
 * answer at the longest interval marks the item mastered. Wrong answers reset
 * the interval to the first step and clear mastery.
 */
export function recordRevisionAttempt(
  storage: StorageLike,
  itemId: string,
  correct: boolean,
  now: number = Date.now()
): RevisionItem[] {
  const items = readRevisionItems(storage);
  const next = items.map((item) => {
    if (item.id !== itemId) return item;
    const updated: RevisionItem = { ...item, reviewCount: item.reviewCount + 1 };
    if (correct) {
      updated.everCorrect = true;
      const nextStep = Math.min(item.intervalStep + 1, REVIEW_INTERVALS_DAYS.length - 1);
      updated.intervalStep = nextStep;
      updated.dueAt = now + REVIEW_INTERVALS_DAYS[nextStep] * 24 * 60 * 60 * 1000;
      updated.mastered = nextStep === REVIEW_INTERVALS_DAYS.length - 1;
    } else {
      updated.intervalStep = 0;
      updated.dueAt = now + REVIEW_INTERVALS_DAYS[0] * 24 * 60 * 60 * 1000;
      updated.mastered = false;
    }
    return updated;
  });
  writeRevisionItems(storage, next);
  return next;
}

export function removeRevisionItem(storage: StorageLike, itemId: string): RevisionItem[] {
  const next = readRevisionItems(storage).filter((item) => item.id !== itemId);
  writeRevisionItems(storage, next);
  return next;
}

export function clearRevisionItems(storage: StorageLike): void {
  storage.removeItem(REVISION_STORAGE_KEY);
}

export interface RevisionSummary {
  total: number;
  dueNow: number;
  mastered: number;
  inProgress: number;
  bySubject: Array<{ subjectId: string; subjectName: string; total: number; due: number }>;
  byTopic: Array<{ topic: string; total: number; due: number }>;
  nextDueAt: number | null;
}

export function summarizeRevision(items: RevisionItem[], now: number = Date.now()): RevisionSummary {
  const due = getDueRevisionItems(items, now);
  const mastered = items.filter((item) => item.mastered).length;

  const subjectMap = new Map<string, { subjectName: string; total: number; due: number }>();
  for (const item of items) {
    const entry = subjectMap.get(item.subjectId) ?? { subjectName: item.subjectName, total: 0, due: 0 };
    entry.total += 1;
    if (!item.mastered && item.dueAt <= now) entry.due += 1;
    subjectMap.set(item.subjectId, entry);
  }

  const topicMap = new Map<string, { total: number; due: number }>();
  for (const item of items) {
    const entry = topicMap.get(item.topic) ?? { total: 0, due: 0 };
    entry.total += 1;
    if (!item.mastered && item.dueAt <= now) entry.due += 1;
    topicMap.set(item.topic, entry);
  }

  return {
    total: items.length,
    dueNow: due.length,
    mastered,
    inProgress: items.length - mastered,
    bySubject: [...subjectMap.entries()]
      .map(([subjectId, v]) => ({ subjectId, ...v }))
      .sort((a, b) => b.due - a.due || b.total - a.total),
    byTopic: [...topicMap.entries()]
      .map(([topic, v]) => ({ topic, ...v }))
      .sort((a, b) => b.due - a.due || b.total - a.total),
    nextDueAt: due.length > 0 ? due[0].dueAt : null,
  };
}

/** Human-friendly relative label for a due timestamp (days from now). */
export function revisionDueLabel(dueAt: number, now: number = Date.now()): string {
  const diffMs = dueAt - now;
  if (diffMs <= 0) return "Hadda";
  const hours = Math.floor(diffMs / (60 * 60 * 1000));
  if (hours < 24) return hours <= 1 ? "1 saac gudahood" : `${hours} saac gudahood`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "Berri" : `${days} maalmood kadib`;
}
