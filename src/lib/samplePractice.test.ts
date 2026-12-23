import test from "node:test";
import assert from "node:assert/strict";
import { SAMPLE_PRACTICE_BY_SUBJECT } from "../data/samplePracticeData";
import { form4Subjects } from "../data/schoolForm4Data";
import { bridgeSubjects } from "../data/bridgingPrepData";

test("every Form 4 and JUS subject has exactly 5 free sample questions", () => {
  const expectedIds = [
    ...form4Subjects.map((s) => s.id),
    ...bridgeSubjects.map((s) => s.id),
  ];
  assert.equal(expectedIds.length, 17);
  for (const id of expectedIds) {
    const questions = SAMPLE_PRACTICE_BY_SUBJECT[id];
    assert.ok(questions, `Missing sample practice for ${id}`);
    assert.equal(questions.length, 5, `Expected 5 sample questions for ${id}`);
  }
  assert.deepEqual(Object.keys(SAMPLE_PRACTICE_BY_SUBJECT).sort(), expectedIds.sort());
});

test("sample questions are well-formed and do not touch the locked exam banks", () => {
  const seenIds = new Set<string>();
  for (const [subjectId, questions] of Object.entries(SAMPLE_PRACTICE_BY_SUBJECT)) {
    for (const q of questions) {
      assert.ok(q.id.startsWith(subjectId), `Question id ${q.id} should be prefixed with ${subjectId}`);
      assert.ok(!seenIds.has(q.id), `Duplicate question id ${q.id}`);
      seenIds.add(q.id);
      assert.ok(q.topic.trim().length > 2, `Missing topic for ${q.id}`);
      assert.ok(q.prompt.trim().length > 10, `Prompt too short for ${q.id}`);
      assert.equal(q.options.length, 4, `Expected 4 options for ${q.id}`);
      assert.equal(new Set(q.options).size, 4, `Duplicate options for ${q.id}`);
      assert.ok(q.options.every((o) => o.trim().length > 0), `Empty option for ${q.id}`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Bad correctIndex for ${q.id}`);
      assert.ok(q.explanation.trim().length > 10, `Missing explanation for ${q.id}`);
      assert.ok(!q.prompt.includes("—") && !q.prompt.includes("–"), `Dash found in ${q.id}`);
    }
  }
  // The locked Predict banks intentionally stay empty until real papers arrive.
  for (const subject of form4Subjects) assert.equal(subject.predictQuestions.length, 0);
  for (const subject of bridgeSubjects) assert.equal(subject.predictQuestions.length, 0);
});
