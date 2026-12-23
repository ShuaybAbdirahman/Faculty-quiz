import test from "node:test";
import assert from "node:assert/strict";
import {
  getDueRevisionItems,
  readRevisionItems,
  recordRevisionAttempt,
  removeRevisionItem,
  saveMissedQuestions,
  summarizeRevision,
  type MissedQuestionInput,
} from "./revision";
import type { StorageLike } from "./proSecurity";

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

function missed(overrides: Partial<MissedQuestionInput> = {}): MissedQuestionInput {
  return {
    scope: "school",
    subjectId: "math",
    subjectName: "Xisaab (Mathematics)",
    questionId: "math_q1",
    topic: "Algebra",
    prompt: "Haddii 2x + 6 = 14, x waa?",
    options: ["2", "3", "4", "5"],
    correctIndex: 2,
    explanation: "2x = 14 - 6 = 8, markaa x = 4.",
    chosenIndex: 1,
    ...overrides,
  };
}

test("saves missed questions with a one-day first review", () => {
  const storage = createMemoryStorage();
  const now = Date.now();
  const items = saveMissedQuestions(storage, [missed()], now);
  assert.equal(items.length, 1);
  assert.equal(items[0].dueAt, now + DAY);
  assert.equal(items[0].intervalStep, 0);
  assert.equal(items[0].mastered, false);
  assert.equal(readRevisionItems(storage).length, 1);
});

test("deduplicates the same question and resets its interval on a new miss", () => {
  const storage = createMemoryStorage();
  const t0 = Date.now();
  saveMissedQuestions(storage, [missed()], t0);
  recordRevisionAttempt(storage, "school:math:math_q1", true, t0 + DAY);
  const items = saveMissedQuestions(storage, [missed({ chosenIndex: 0 })], t0 + 2 * DAY);
  assert.equal(items.length, 1);
  assert.equal(items[0].intervalStep, 0);
  assert.equal(items[0].dueAt, t0 + 3 * DAY);
  assert.equal(items[0].firstMissedAt, t0);
  assert.equal(items[0].lastMissedAt, t0 + 2 * DAY);
});

test("correct answers advance intervals 1, 3, 7, 14, 30 days then master", () => {
  const storage = createMemoryStorage();
  const t0 = Date.now();
  saveMissedQuestions(storage, [missed()], t0);
  let now = t0;
  const expectedSteps = [1, 2, 3, 4];
  const expectedIntervals = [3, 7, 14, 30];
  for (let i = 0; i < 4; i++) {
    now = readRevisionItems(storage)[0].dueAt;
    const items = recordRevisionAttempt(storage, "school:math:math_q1", true, now);
    assert.equal(items[0].intervalStep, expectedSteps[i]);
    assert.equal(items[0].dueAt, now + expectedIntervals[i] * DAY);
    assert.equal(items[0].everCorrect, true);
  }
  // At the longest interval the item becomes mastered.
  now = readRevisionItems(storage)[0].dueAt;
  const mastered = recordRevisionAttempt(storage, "school:math:math_q1", true, now);
  assert.equal(mastered[0].mastered, true);
  assert.equal(getDueRevisionItems(mastered, now + 999 * DAY).length, 0);
});

test("wrong answer resets interval and clears mastery", () => {
  const storage = createMemoryStorage();
  const t0 = Date.now();
  saveMissedQuestions(storage, [missed()], t0);
  let items = recordRevisionAttempt(storage, "school:math:math_q1", true, t0 + DAY);
  items = recordRevisionAttempt(storage, "school:math:math_q1", true, items[0].dueAt);
  assert.equal(items[0].intervalStep, 2);
  const attemptAt = items[0].dueAt;
  items = recordRevisionAttempt(storage, "school:math:math_q1", false, attemptAt);
  assert.equal(items[0].intervalStep, 0);
  assert.equal(items[0].mastered, false);
  assert.equal(items[0].dueAt, attemptAt + DAY);
});

test("due query only returns unmastered items whose time has come", () => {
  const storage = createMemoryStorage();
  const t0 = Date.now();
  saveMissedQuestions(
    storage,
    [
      missed(),
      missed({ questionId: "math_q2", topic: "Geometry" }),
    ],
    t0
  );
  assert.equal(getDueRevisionItems(readRevisionItems(storage), t0).length, 0);
  assert.equal(getDueRevisionItems(readRevisionItems(storage), t0 + DAY).length, 2);
});

test("summary groups by subject and topic and removes items", () => {
  const storage = createMemoryStorage();
  const t0 = Date.now();
  saveMissedQuestions(
    storage,
    [
      missed(),
      missed({ questionId: "math_q2", topic: "Geometry" }),
      missed({ subjectId: "bio", subjectName: "Bayoolaji", questionId: "bio_q1", topic: "Unugyada" }),
    ],
    t0
  );
  const summary = summarizeRevision(readRevisionItems(storage), t0 + 2 * DAY);
  assert.equal(summary.total, 3);
  assert.equal(summary.dueNow, 3);
  assert.equal(summary.mastered, 0);
  assert.equal(summary.bySubject.find((s) => s.subjectId === "math")?.total, 2);
  assert.equal(summary.byTopic.find((t) => t.topic === "Algebra")?.total, 1);

  const remaining = removeRevisionItem(storage, "school:math:math_q1");
  assert.equal(remaining.length, 2);
});

test("corrupt storage reads as empty", () => {
  const storage = createMemoryStorage();
  storage.setItem("hiraal_revision_v1", "{not json");
  assert.deepEqual(readRevisionItems(storage), []);
  storage.setItem("hiraal_revision_v1", JSON.stringify([{ id: "bad" }]));
  assert.deepEqual(readRevisionItems(storage), []);
});
