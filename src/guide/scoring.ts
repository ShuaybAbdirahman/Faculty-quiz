import {
  CORE_QUESTION_IDS,
  FACULTIES,
  QUESTIONS,
  TIE_QUESTION_IDS,
  type FacultyId,
} from "./data";

export interface Match {
  id: FacultyId;
  percent: number;
  reasons: string[];
  gaps: string[];
}

export function computeScores(answers: Record<string, number>): Record<FacultyId, number> {
  const raw: Record<string, number> = {};
  for (const f of FACULTIES) raw[f.id] = 0;

  for (const q of QUESTIONS) {
    const a = answers[q.id];
    if (a == null || a < 0) continue;
    if (q.type === "likert" && q.likertLow && q.likertHigh) {
      const t = (Math.min(5, Math.max(1, a)) - 1) / 4;
      const ids = new Set([...Object.keys(q.likertLow), ...Object.keys(q.likertHigh)]) as Set<FacultyId>;
      for (const id of ids) {
        const lo = q.likertLow[id] ?? 0;
        const hi = q.likertHigh[id] ?? 0;
        raw[id] += lo + (hi - lo) * t;
      }
    } else if (q.options && q.options[a]) {
      const w = q.options[a].weights;
      for (const [id, v] of Object.entries(w)) raw[id] += v ?? 0;
    }
  }
  return raw as Record<FacultyId, number>;
}

export function normalizeMatches(answers: Record<string, number>): Match[] {
  const raw = computeScores(answers);
  const max = Math.max(...Object.values(raw), 0.0001);
  const min = Math.min(...Object.values(raw));
  const span = Math.max(max - min, 0.0001);

  const matches: Match[] = FACULTIES.map((f) => {
    const norm = ((raw[f.id] - min) / span) * 100;
    const percent = Math.round(Math.max(8, Math.min(99, norm)));
    return {
      id: f.id,
      percent,
      reasons: reasonsFor(f.id, answers),
      gaps: gapsFor(f.id),
    };
  }).sort((a, b) => b.percent - a.percent || a.id.localeCompare(b.id));

  return matches;
}

export function needsTieBreak(matches: Match[], answers: Record<string, number>): boolean {
  if (matches.length < 2) return false;
  const answeredTie = TIE_QUESTION_IDS.every((id) => answers[id] != null && answers[id] >= 0);
  if (answeredTie) return false;
  return Math.abs(matches[0].percent - matches[1].percent) <= 3;
}

export function coreProgress(answers: Record<string, number>) {
  const n = CORE_QUESTION_IDS.filter((id) => answers[id] != null && answers[id] >= 0).length;
  return { n, total: CORE_QUESTION_IDS.length };
}

function reasonsFor(id: FacultyId, answers: Record<string, number>): string[] {
  const f = FACULTIES.find((x) => x.id === id)!;
  const out = [
    `Waxay ku habboon tahay qofka jecel: ${f.short}`,
    `Maadooyinka muhiimka ah: ${f.subjects.slice(0, 3).join(", ")}`,
    `Wadooyin shaqo: ${f.careers.slice(0, 2).join(", ")}`,
  ];
  if (answers.a2 === 0 && ["elec", "civil", "mech", "agri"].includes(id))
    out.push("Waxaad dooratay deegaan laboratoori / goob dhismo.");
  if (answers.b2 != null && answers.b2 >= 4 && (id === "soft" || id === "it"))
    out.push("Xooggaaga codaynta ayaa ku riixaya tignoolajiyadda.");
  if (answers.b3 != null && answers.b3 >= 4 && ["med", "nurs", "pharm"].includes(id))
    out.push("Bayoolojiga iyo daryeelka ayaa kuu muuqda xoog.");
  return out.slice(0, 4);
}

function gapsFor(id: FacultyId): string[] {
  const f = FACULTIES.find((x) => x.id === id)!;
  return [
    `Xooji: ${f.skills[0] ?? "aasaaska"}`,
    `Diyaarso muddada: ${f.duration}`,
    `Tababar maaddo: ${f.subjects[0]}`,
  ];
}
