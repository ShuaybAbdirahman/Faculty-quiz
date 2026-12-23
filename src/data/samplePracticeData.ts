import type { PredictQuestion } from "./schoolForm4Data";
import { samplePracticeScience, SAMPLE_PRACTICE_NOTE } from "./samplePracticeScience";
import { samplePracticeLanguages } from "./samplePracticeLanguages";
import { samplePracticeSocial } from "./samplePracticeSocial";
import { samplePracticeJus } from "./samplePracticeJus";

export { SAMPLE_PRACTICE_NOTE };

/** Free sample-practice questions keyed by subject id (school + JUS). */
export const SAMPLE_PRACTICE_BY_SUBJECT: Record<string, PredictQuestion[]> = {
  ...samplePracticeScience,
  ...samplePracticeLanguages,
  ...samplePracticeSocial,
  ...samplePracticeJus,
};

export function getSamplePractice(subjectId: string): PredictQuestion[] {
  return SAMPLE_PRACTICE_BY_SUBJECT[subjectId] ?? [];
}
