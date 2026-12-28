import { useEffect, useMemo, useState } from "react";
import {
  CHECKLIST_90,
  CORE_QUESTION_IDS,
  FACULTIES,
  QUESTIONS,
  ROADMAPS,
  TIE_QUESTION_IDS,
  type Faculty,
  type FacultyId,
  type Question,
} from "./guide/data";
import { loadState, resetState, saveState, type Persisted } from "./guide/storage";
import { needsTieBreak, normalizeMatches, type Match } from "./guide/scoring";

const PHASES = [
  { n: 0, label: "Bilow" },
  { n: 1, label: "Kulliyadood" },
  { n: 2, label: "Su'aalaha" },
  { n: 3, label: "Natiijo" },
  { n: 4, label: "Pro" },
];

export default function App() {
  const [s, setS] = useState<Persisted>(() => loadState());
  const [reviewOpen, setReviewOpen] = useState(false);
  const [proModal, setProModal] = useState(false);

  useEffect(() => {
    saveState(s);
  }, [s]);

  const patch = (p: Partial<Persisted>) => setS((prev) => ({ ...prev, ...p }));

  const matches = useMemo(() => normalizeMatches(s.answers), [s.answers]);
  const top = matches[0];
  const tie = needsTieBreak(matches, s.answers);

  const coreDone = CORE_QUESTION_IDS.every((id) => s.answers[id] != null && s.answers[id] >= 0);
  const quizIds = tie || TIE_QUESTION_IDS.some((id) => s.answers[id] != null)
    ? [...CORE_QUESTION_IDS, ...TIE_QUESTION_IDS]
    : CORE_QUESTION_IDS;
  const currentQ: Question | undefined = QUESTIONS.find((q) => q.id === quizIds[s.qIndex]);

  const goPhase = (phase: number) => {
    patch({ phase });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#060B1E] text-slate-100 pb-24">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060B1E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <button onClick={() => goPhase(0)} className="text-left">
            <p className="font-head text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
              Hagaha Kulliyadda
            </p>
            <p className="text-xs text-slate-400">Hel kulliyadda kugu habboon</p>
          </button>
          <button
            onClick={() => {
              if (confirm("Ma rabtaa inaad dib u bilowdo dhammaan?")) {
                setS(resetState());
                setReviewOpen(false);
              }
            }}
            className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-slate-300"
          >
            Reset Quiz
          </button>
        </div>
        <Stepper phase={s.phase} onJump={goPhase} />
      </header>

      <main className="mx-auto max-w-lg px-4 py-6">
        {s.phase === 0 && <Landing onStart={() => goPhase(1)} onQuiz={() => goPhase(2)} />}
        {s.phase === 1 && (
          <FacultyHub
            filter={s.facultyFilter}
            onFilter={(facultyFilter) => patch({ facultyFilter })}
            onQuiz={() => goPhase(2)}
          />
        )}
        {s.phase === 2 && currentQ && (
          <QuizEngine
            q={currentQ}
            index={s.qIndex}
            total={quizIds.length}
            value={s.answers[currentQ.id]}
            onBack={() => {
              if (s.qIndex === 0) goPhase(1);
              else patch({ qIndex: s.qIndex - 1 });
            }}
            onAnswer={(v) => {
              const answers = { ...s.answers, [currentQ.id]: v };
              const next = s.qIndex + 1;
              if (next >= quizIds.length) {
                const m = normalizeMatches(answers);
                if (needsTieBreak(m, answers)) {
                  patch({ answers, qIndex: CORE_QUESTION_IDS.length });
                  return;
                }
                patch({ answers, phase: 3 });
                window.scrollTo({ top: 0 });
              } else {
                patch({ answers, qIndex: next });
              }
            }}
          />
        )}
        {s.phase === 2 && !currentQ && coreDone && (
          <div className="space-y-4">
            <p>Su'aalaha waa la dhammeeyay.</p>
            <button className="btn-gold" onClick={() => goPhase(3)}>
              Arag natiijada
            </button>
          </div>
        )}
        {s.phase === 3 && top && (
          <ResultScreen
            matches={matches}
            onReview={() => setReviewOpen(true)}
            onPro={() => {
              if (s.pro) goPhase(4);
              else setProModal(true);
            }}
            onRetake={() => patch({ phase: 2, qIndex: 0 })}
          />
        )}
        {s.phase === 4 && (
          <ProHub
            top={top}
            unlocked={s.pro}
            demo={s.demoUnlock}
            checklist={s.checklist}
            onCheck={(k, v) => patch({ checklist: { ...s.checklist, [k]: v } })}
            onUnlock={() => setProModal(true)}
            onDemo={(demoUnlock) => patch({ demoUnlock, pro: demoUnlock || s.pro })}
          />
        )}
      </main>

      {reviewOpen && (
        <ReviewDrawer answers={s.answers} onClose={() => setReviewOpen(false)} />
      )}
      {proModal && (
        <ProModal
          onClose={() => setProModal(false)}
          onUnlock={() => {
            patch({ pro: true, phase: 4 });
            setProModal(false);
          }}
        />
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-[#0B1224]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <div className="mx-auto grid max-w-lg grid-cols-5 text-[10px]">
          {[
            [0, "Guriga"],
            [1, "14 Kulliyad"],
            [2, "Imtixaan"],
            [3, "Natiijo"],
            [4, "Pro"],
          ].map(([ph, lab]) => (
            <button
              key={ph}
              onClick={() => goPhase(Number(ph))}
              className={`py-3 ${s.phase === ph ? "text-amber-400" : "text-slate-400"}`}
            >
              {lab as string}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function Stepper({ phase, onJump }: { phase: number; onJump: (n: number) => void }) {
  return (
    <div className="mx-auto flex max-w-lg gap-1 px-4 pb-3">
      {PHASES.map((p) => (
        <button
          key={p.n}
          onClick={() => onJump(p.n)}
          className="flex-1"
        >
          <div
            className={`h-1.5 rounded-full ${p.n <= phase ? "bg-amber-400" : "bg-white/10"}`}
          />
          <span className="mt-1 block text-[9px] text-slate-500">{p.label}</span>
        </button>
      ))}
    </div>
  );
}

function Landing({ onStart, onQuiz }: { onStart: () => void; onQuiz: () => void }) {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-amber-400/20 bg-[#0F172A] p-6 shadow-[0_0_40px_rgba(245,158,11,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
          Hagaha ardayga
        </p>
        <h1 className="font-head mt-2 text-3xl font-extrabold leading-tight text-white">
          Hagaha Kulliyadda
        </h1>
        <p className="mt-2 text-base text-slate-300">Hel kulliyadda kugu habboon — 14 waddo, Af-Soomaali, iyo natiijo cad.</p>
        <button onClick={onQuiz} className="btn-gold mt-6 w-full">
          Bilow
        </button>
        <button onClick={onStart} className="mt-3 w-full rounded-2xl border border-white/15 py-3 text-sm text-slate-200">
          Sahamin 14-ka kulliyadood
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          "Af-Soomaali Bilaash",
          "14 Kulliyadood",
          "Khariidadaha AI & Injineernimada",
          "Pro: $0.10 Hal Mar",
        ].map((b) => (
          <div key={b} className="rounded-2xl border border-white/10 bg-[#0F172A] px-3 py-3 text-center text-xs font-medium text-amber-200/90">
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}

function FacultyHub({
  filter,
  onFilter,
  onQuiz,
}: {
  filter: string;
  onFilter: (v: string) => void;
  onQuiz: () => void;
}) {
  const q = filter.trim().toLowerCase();
  const list = FACULTIES.filter(
    (f) =>
      !q ||
      f.nameSo.toLowerCase().includes(q) ||
      f.tagEn.toLowerCase().includes(q) ||
      f.short.toLowerCase().includes(q)
  );
  return (
    <section className="space-y-4">
      <h2 className="font-head text-xl font-bold">14 Kulliyadood</h2>
      <input
        value={filter}
        onChange={(e) => onFilter(e.target.value)}
        placeholder="Raadi kulliyad…"
        className="w-full rounded-2xl border border-white/10 bg-[#0F172A] px-4 py-3 text-sm outline-none ring-amber-400/40 focus:ring-2"
      />
      <div className="grid gap-3">
        {list.map((f) => (
          <FacultyCard key={f.id} f={f} />
        ))}
      </div>
      <button onClick={onQuiz} className="btn-gold w-full">
        Bilow su'aalaha
      </button>
    </section>
  );
}

function FacultyCard({ f }: { f: Faculty }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#0F172A] p-4">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{f.icon}</span>
        <div>
          <h3 className="font-semibold text-white">{f.nameSo}</h3>
          <p className="text-[11px] text-amber-400/90">{f.tagEn}</p>
          <p className="mt-1 text-sm text-slate-300">{f.short}</p>
          <p className="mt-2 text-xs text-slate-400">
            <span className="text-slate-500">Maadooyin:</span> {f.subjects.join(" · ")}
          </p>
          <p className="text-xs text-slate-400">
            <span className="text-slate-500">Shaqo:</span> {f.careers.join(" · ")}
          </p>
        </div>
      </div>
    </article>
  );
}

function QuizEngine({
  q,
  index,
  total,
  value,
  onBack,
  onAnswer,
}: {
  q: Question;
  index: number;
  total: number;
  value?: number;
  onBack: () => void;
  onAnswer: (v: number) => void;
}) {
  const stageName =
    q.stage === "A" ? "Wajiga A — Xiisaha" : q.stage === "B" ? "Wajiga B — Xoogagga" : "Wajiga C — Xaqiiqda";
  return (
    <section className="space-y-5">
      <div>
        <div className="mb-2 flex justify-between text-[11px] text-slate-400">
          <span>{stageName}</span>
          <span>
            {index + 1} / {total}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-amber-400 transition-all"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
      </div>
      <h2 className="font-head text-xl font-bold leading-snug">{q.prompt}</h2>
      {q.hint && <p className="text-xs text-slate-400">{q.hint}</p>}
      {q.type === "likert" && (
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => onAnswer(n)}
              className={`h-14 rounded-2xl border text-lg font-bold ${
                value === n ? "border-amber-400 bg-amber-400 text-[#060B1E]" : "border-white/15 bg-[#0F172A]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
      {(q.type === "scenario" || q.type === "tradeoff") &&
        q.options?.map((o, i) => (
          <button
            key={i}
            onClick={() => onAnswer(i)}
            className={`w-full rounded-2xl border px-4 py-4 text-left text-sm ${
              value === i ? "border-amber-400 bg-amber-400/15" : "border-white/10 bg-[#0F172A]"
            }`}
          >
            {q.type === "scenario" && (
              <span className="mb-1 block text-[10px] uppercase tracking-wider text-amber-400/80">
                Maxaad samayn lahayd
              </span>
            )}
            {o.label}
          </button>
        ))}
      <button onClick={onBack} className="w-full py-3 text-sm text-slate-400">
        ← Dib
      </button>
    </section>
  );
}

function Gauge({ percent }: { percent: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const off = c * (1 - percent / 100);
  return (
    <div className="relative mx-auto h-36 w-36">
      <svg viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#1e293b" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="10"
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-head text-3xl font-extrabold text-white">{percent}%</span>
        <span className="text-[10px] text-slate-400">Isku-habboon</span>
      </div>
    </div>
  );
}

function ResultScreen({
  matches,
  onReview,
  onPro,
  onRetake,
}: {
  matches: Match[];
  onReview: () => void;
  onPro: () => void;
  onRetake: () => void;
}) {
  const top3 = matches.slice(0, 3);
  const f0 = FACULTIES.find((x) => x.id === matches[0].id)!;
  const close = matches[0].percent - matches[1].percent <= 3;
  return (
    <section className="space-y-5">
      <h2 className="font-head text-center text-xl font-bold">Kulliyadda kugu habboon</h2>
      <Gauge percent={matches[0].percent} />
      <p className="text-center text-lg font-semibold">
        {f0.icon} {f0.nameSo}
      </p>
      <p className="text-center text-xs text-amber-400">{f0.tagEn}</p>
      {close && (
        <p className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-center text-xs text-amber-100">
          Labada ugu sarreeya way isku dhow yihiin — hubi Wajiga C / su'aalaha kala-saar.
        </p>
      )}
      <h3 className="font-head font-bold">3-da ugu sarreysa</h3>
      {top3.map((m, i) => {
        const f = FACULTIES.find((x) => x.id === m.id)!;
        return (
          <article key={m.id} className="rounded-2xl border border-white/10 bg-[#0F172A] p-4">
            <div className="flex justify-between">
              <p className="font-semibold">
                #{i + 1} {f.nameSo}
              </p>
              <span className="text-amber-400">{m.percent}%</span>
            </div>
            <p className="mt-2 text-xs font-medium text-slate-400">Maxay ugu habboon tahay</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-slate-300">
              {m.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs font-medium text-slate-400">Khakhsiga xirfadaha</p>
            <ul className="list-disc pl-4 text-sm text-slate-300">
              {m.gaps.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </article>
        );
      })}
      <button onClick={onReview} className="w-full rounded-2xl border border-white/15 py-3 text-sm">
        Dib u eeg jawaabaha
      </button>
      <button onClick={onPro} className="btn-gold w-full">
        Fur Pro Student Hub — $0.10
      </button>
      <button onClick={onRetake} className="w-full py-2 text-xs text-slate-500">
        Dib u qaado su'aalaha
      </button>
    </section>
  );
}

function ReviewDrawer({ answers, onClose }: { answers: Record<string, number>; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 bg-black/60" onClick={onClose}>
      <div
        className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-[#0F172A] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-head mb-3 text-lg font-bold">Dib u eeg jawaabaha</h3>
        {QUESTIONS.filter((q) => answers[q.id] != null).map((q) => (
          <div key={q.id} className="mb-3 border-b border-white/10 pb-3 text-sm">
            <p className="text-slate-300">{q.prompt}</p>
            <p className="mt-1 text-amber-400">
              {q.type === "likert"
                ? `Qiime: ${answers[q.id]} / 5`
                : q.options?.[answers[q.id]]?.label ?? "—"}
            </p>
          </div>
        ))}
        <button onClick={onClose} className="btn-gold mt-2 w-full">
          Xir
        </button>
      </div>
    </div>
  );
}

function ProModal({ onClose, onUnlock }: { onClose: () => void; onUnlock: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-4 sm:items-center">
      <div className="w-full max-w-md rounded-3xl border border-amber-400/30 bg-[#0F172A] p-6">
        <h3 className="font-head text-xl font-bold">Pro: $0.10 Hal Mar</h3>
        <p className="mt-2 text-sm text-slate-300">
          Fur khariidadda waxbarasho ee AI, liiska 90-ka maalmood, iyo is-hubinta aasaasiga — hal mar, qiimo yar.
        </p>
        <button onClick={onUnlock} className="btn-gold mt-5 w-full">
          Fur hadda ($0.10)
        </button>
        <button onClick={onClose} className="mt-3 w-full py-2 text-sm text-slate-400">
          Maya, dambe
        </button>
      </div>
    </div>
  );
}

function ProHub({
  top,
  unlocked,
  demo,
  checklist,
  onCheck,
  onUnlock,
  onDemo,
}: {
  top?: Match;
  unlocked: boolean;
  demo: boolean;
  checklist: Record<string, boolean>;
  onCheck: (k: string, v: boolean) => void;
  onUnlock: () => void;
  onDemo: (v: boolean) => void;
}) {
  const open = unlocked || demo;
  const id = (top?.id ?? "soft") as FacultyId;
  const road = ROADMAPS[id];
  const list = CHECKLIST_90[id];
  const f = FACULTIES.find((x) => x.id === id)!;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-head text-xl font-bold">Pro Student Hub</h2>
        <label className="flex items-center gap-2 text-[11px] text-slate-400">
          Demo Unlock
          <input type="checkbox" checked={demo} onChange={(e) => onDemo(e.target.checked)} />
        </label>
      </div>
      {!open && (
        <div className="rounded-2xl border border-amber-400/20 bg-[#0F172A] p-5">
          <p className="text-sm text-slate-300">Nuxurka Pro waa xiran. Qiimaha: $0.10 hal mar.</p>
          <button onClick={onUnlock} className="btn-gold mt-4 w-full">
            Fur Pro
          </button>
          <p className="mt-3 line-clamp-3 text-xs text-slate-500 blur-[0.4px]">
            Khariidadda {f.nameSo}: {road.weeks[0]} …
          </p>
        </div>
      )}
      {open && (
        <>
          <article className="rounded-2xl border border-amber-400/25 bg-[#0F172A] p-4">
            <h3 className="font-semibold text-amber-300">Khariidadda waxbarasho (AI · {f.tagEn})</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-200">
              {road.weeks.map((w) => (
                <li key={w}>• {w}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-400">Mowduucyo bilow: {road.topics.join(" · ")}</p>
            <p className="mt-2 rounded-xl bg-black/30 p-3 text-sm italic text-amber-100/90">
              Is-hubin: {road.prompt}
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-[#0F172A] p-4">
            <h3 className="font-semibold">Liiska 90-ka maalmood</h3>
            <ul className="mt-3 space-y-2">
              {list.map((item, i) => {
                const k = `${id}-${i}`;
                return (
                  <li key={k}>
                    <label className="flex gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={!!checklist[k]}
                        onChange={(e) => onCheck(k, e.target.checked)}
                        className="mt-1 accent-amber-400"
                      />
                      <span className={checklist[k] ? "text-slate-500 line-through" : ""}>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </article>
        </>
      )}
    </section>
  );
}
