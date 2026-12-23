import test from "node:test";
import assert from "node:assert/strict";
import {
  computeStreak,
  computeStudyStats,
  computeSubjectPerformance,
  dayKey,
  pickNextAction,
} from "./studyStats";
import { saveLocalPredictScore } from "./predictRanking";
import { saveMissedQuestions } from "./revision";
import { generateSecureDeviceId, type StorageLike } from "./proSecurity";

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => (map.has(k) ? map.get(k)! : null),
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();

function recordScore(
  storage: StorageLike,
  deviceId: string,
  overrides: Partial<{
    scope: "school" | "jus";
    subjectId: string;
    subjectName: string;
    scorePct: number;
    submittedAt: number;
  }> = {}
) {
  saveLocalPredictScore(storage, {
    scope: overrides.scope ?? "school",
    subjectId: overrides.subjectId ?? "math",
    subjectName: overrides.subjectName ?? "Xisaab",
    studentName: "Test",
    deviceId,
    scorePct: overrides.scorePct ?? 80,
    correctCount: 8,
    totalQuestions: 10,
    elapsedSec: 300,
    submittedAt: overrides.submittedAt ?? now,
  });
}

test("empty storage produces an empty, honest dashboard state", () => {
  const storage = createMemoryStorage();
  const stats = computeStudyStats(storage, now);
  assert.equal(stats.hasActivity, false);
  assert.equal(stats.totalExams, 0);
  assert.equal(stats.streakDays, 0);
  assert.equal(stats.weakestSubject, null);
  assert.equal(pickNextAction(stats).kind, "first_exam");
});

test("subject performance aggregates attempts and sorts weakest first", () => {
  const storage = createMemoryStorage();
  const deviceId = generateSecureDeviceId();
  recordScore(storage, deviceId, { subjectId: "math", scorePct: 90 });
  recordScore(storage, deviceId, { subjectId: "math", scorePct: 70, submittedAt: now - DAY });
  recordScore(storage, deviceId, { subjectId: "bio", subjectName: "Bayoolaji", scorePct: 40 });

  const perf = computeSubjectPerformance([
    ...[
      { scope: "school" as const, subjectId: "math", subjectName: "Xisaab", studentName: "T", deviceIdShort: "X", scorePct: 90, correctCount: 9, totalQuestions: 10, elapsedSec: 300, submittedAt: now },
      { scope: "school" as const, subjectId: "math", subjectName: "Xisaab", studentName: "T", deviceIdShort: "X", scorePct: 70, correctCount: 7, totalQuestions: 10, elapsedSec: 300, submittedAt: now - DAY },
      { scope: "school" as const, subjectId: "bio", subjectName: "Bayoolaji", studentName: "T", deviceIdShort: "X", scorePct: 40, correctCount: 4, totalQuestions: 10, elapsedSec: 300, submittedAt: now - 2 * DAY },
    ],
  ]);
  assert.equal(perf[0].subjectId, "bio");
  assert.equal(perf[1].subjectId, "math");
  assert.equal(perf[1].attempts, 2);
  assert.equal(perf[1].averagePct, 80);
  assert.equal(perf[1].bestPct, 90);

  const stats = computeStudyStats(storage, now);
  assert.equal(stats.totalExams, 3);
  assert.equal(stats.weakestSubject?.subjectId, "bio");
  assert.equal(pickNextAction(stats).kind, "weak_subject");
});

test("streak counts consecutive days and survives a missing today", () => {
  const today = now;
  const keys = new Set([dayKey(today), dayKey(today - DAY), dayKey(today - 2 * DAY)]);
  assert.equal(computeStreak(keys, today), 3);

  // Last activity yesterday: streak still alive.
  const yesterdayOnly = new Set([dayKey(today - DAY), dayKey(today - 2 * DAY)]);
  assert.equal(computeStreak(yesterdayOnly, today), 2);

  // Gap yesterday: streak broken.
  const gapped = new Set([dayKey(today), dayKey(today - 3 * DAY)]);
  assert.equal(computeStreak(gapped, today), 1);
  assert.equal(computeStreak(new Set(), today), 0);
});

test("due revision items take priority over weak subjects", () => {
  const storage = createMemoryStorage();
  const deviceId = generateSecureDeviceId();
  recordScore(storage, deviceId, { subjectId: "bio", subjectName: "Bayoolaji", scorePct: 30 });
  saveMissedQuestions(
    storage,
    [
      {
        scope: "school",
        subjectId: "bio",
        subjectName: "Bayoolaji",
        questionId: "bio_q1",
        topic: "Unugyada",
        prompt: "Q?",
        options: ["A", "B", "C", "D"],
        correctIndex: 0,
        explanation: "E",
      },
    ],
    now - 2 * DAY
  );
  const stats = computeStudyStats(storage, now);
  assert.equal(stats.revision.dueNow, 1);
  const action = pickNextAction(stats);
  assert.equal(action.kind, "revision");
  if (action.kind === "revision") assert.equal(action.dueCount, 1);
});
