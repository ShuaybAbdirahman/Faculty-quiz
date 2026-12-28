import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  Compass,
  GraduationCap,
  Heart,
  Lock,
  Moon,
  Scale,
  SkipForward,
  Sun,
} from "lucide-react";
import { items, sections } from "../data/quizData";
import { useApp } from "../context/AppContext";
import {
  buildPlan,
  computeMatches,
  interestProfile,
  ratingFor,
  screeningIdx,
  type FacultyMatch,
} from "../lib/scoring";

const SECTION_ICONS = [Compass, Heart, GraduationCap, Brain, Scale];

export interface QuizOutcome {
  matches: FacultyMatch[];
  answered: number;
  planLen: number;
  profile: string[];
  ratings: number[];
}

export function QuizScreen({
  onBackHome,
  onComplete,
}: {
  onBackHome: () => void;
  onComplete: (outcome: QuizOutcome) => void;
}) {
  const { lang, rtl, darkMode, setDarkMode, tr, trf, tx, txl } = useApp();
  const [pos, setPos] = useState(0);
  const [busy, setBusy] = useState(false);
  const [plan, setPlan] = useState<number[]>(() => screeningIdx().slice(0, 3));
  const [sel, setSel] = useState<number[]>(() => Array(items.length).fill(-1));
  const [ratings, setRatings] = useState<number[]>(() => Array(items.length).fill(-1));

  const idx = plan[pos];
  const it = items[idx];
  const secIdx = it.s;
  const sec = sections[secIdx];
  const opts = txl(it.type === "l" ? sec.sc : it.o);
  const adapt = plan.length > 3;
  const total = adapt ? plan.length : 28;
  const progressPct = Math.min(100, Math.round(((pos + 1) / total) * 100));
  const remaining = Math.max(0, total - (pos + 1));

  const SectionIcon = SECTION_ICONS[secIdx] ?? Compass;

  const handleAnswer = (choice: number) => {
    if (busy) return;
    const nextSel = [...sel];
    const nextR = [...ratings];
    nextSel[idx] = choice;
    nextR[idx] = ratingFor(it, choice);

    let nextPlan = plan;
    if (it.type === "sc" && pos >= 2) {
      nextPlan = buildPlan(nextR);
    }

    setSel(nextSel);
    setRatings(nextR);
    setPlan(nextPlan);
    setBusy(true);

    window.setTimeout(() => {
      if (pos < nextPlan.length - 1) {
        setPos((p) => p + 1);
        setBusy(false);
      } else {
        const inPlan = new Set(nextPlan);
        const masked = nextR.map((v, i) => (inPlan.has(i) ? v : -1));
        const answered = masked.filter((x) => x > 0).length;
        onComplete({
          matches: computeMatches(masked, lang),
          answered,
          planLen: nextPlan.length,
          profile: interestProfile(masked, lang),
          ratings: masked,
        });
      }
    }, 180);
  };

  const handleBack = () => {
    if (busy) return;
    if (pos > 0) setPos((p) => p - 1);
    else onBackHome();
  };

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key.toUpperCase();
      const numIdx = ["1", "2", "3", "4", "5"].indexOf(k);
      const alphaIdx = ["A", "B", "C", "D", "E"].indexOf(k);
      const pick = numIdx >= 0 ? numIdx : alphaIdx;
      if (pick >= 0 && pick < opts.length) {
        e.preventDefault();
        handleAnswer(pick);
      } else if (e.key === "Backspace" && pos > 0) {
        e.preventDefault();
        handleBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const sectionMeta = useMemo(() => {
    return sections.map((s, i) => {
      const count = plan.filter((itemIdx) => items[itemIdx].s === i).length;
      const isActive = i === secIdx;
      const isDone = i < secIdx;
      return {
        index: i,
        name: tx(s.n),
        Icon: SECTION_ICONS[i] ?? Compass,
        count,
        isActive,
        isDone,
      };
    });
  }, [plan, secIdx, tx]);

  const statusText =
    adapt && remaining > 0 && remaining <= 2
      ? trf("{n} su’aalood uun baa kuu haray!", { n: remaining })
      : adapt && pos + 1 === Math.ceil(total / 2)
        ? tr("Kala bar waad dhaaftay, natiijadaadu way soo dhowdahay.")
        : tr("Natiijadaadu waa ay qarsoontahay ilaa dhamaadka");

  return (
    <div
      className={`min-h-screen flex flex-col ${
        darkMode ? "bg-[#050C1F] text-[#EEF3FF]" : "bg-[#F4F7FC] text-[#0B1739]"
      }`}
    >
      {/* Clean Static Header with Razor-Thin Progress Rail */}
      <header
        className={`sticky top-0 z-20 border-b ${
          darkMode
            ? "bg-[#071029] border-white/10"
            : "bg-white border-slate-200"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label={tr("Dib u noqo")}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                darkMode
                  ? "border-white/12 bg-white/[0.03] hover:bg-white/[0.08] text-slate-200"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
              }`}
            >
              {rtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            </button>
            <span className="font-head font-bold text-[15px] sm:text-base tracking-tight truncate">
              {tr("Hagaha Kulliyadda")}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 tabular-nums">
              <span
                className={`text-xs sm:text-[13px] font-semibold ${
                  darkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {trf("Su’aal {a} / {b}", { a: pos + 1, b: total })}
              </span>
              <span
                className={`text-xs font-extrabold ${
                  darkMode ? "text-[#F5C542]" : "text-[#9A6E00]"
                }`}
              >
                {progressPct}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={tr(darkMode ? "Iftiin" : "Mugdi")}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                darkMode
                  ? "border-white/12 bg-white/[0.03] hover:bg-white/[0.08]"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100"
              }`}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#F5C542]" />
              ) : (
                <Moon className="w-4 h-4 text-[#0B1B46]" />
              )}
            </button>
          </div>
        </div>

        {/* Continuous Flat Progress Rail */}
        <div className={`h-[3px] w-full ${darkMode ? "bg-white/10" : "bg-slate-200"}`}>
          <div
            className={`h-full transition-[width] duration-200 ${
              darkMode ? "bg-[#F5C542]" : "bg-[#0B1B46]"
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Static Assessment Workspace */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8">
        {/* Compact Mobile Section Strip */}
        <div className="lg:hidden mb-4 flex items-center gap-1.5" aria-label="Qaybaha imtixaanka">
          {sectionMeta.map((s) => (
            <div
              key={s.index}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s.isDone
                  ? "bg-emerald-500"
                  : s.isActive
                    ? darkMode
                      ? "bg-[#F5C542]"
                      : "bg-[#0B1B46]"
                    : darkMode
                      ? "bg-white/12"
                      : "bg-slate-200"
              }`}
            />
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Static Section Rail */}
          <aside className="hidden lg:block lg:col-span-3 space-y-4">
            <div
              className={`rounded-xl border p-4 ${
                darkMode
                  ? "bg-[#0B1530] border-white/10"
                  : "bg-white border-slate-200"
              }`}
            >
              <div
                className={`text-[11px] font-bold uppercase tracking-wider mb-3 ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Qaybaha
              </div>
              <ol className="space-y-1.5">
                {sectionMeta.map((s) => {
                  const Icon = s.Icon;
                  return (
                    <li
                      key={s.index}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs border transition-colors ${
                        s.isActive
                          ? darkMode
                            ? "bg-[#F5C542]/12 border-[#F5C542]/35 text-[#F5C542] font-bold"
                            : "bg-[#0B1B46]/[0.06] border-[#0B1B46]/20 text-[#0B1B46] font-bold"
                          : s.isDone
                            ? darkMode
                              ? "border-transparent text-emerald-400 font-semibold"
                              : "border-transparent text-emerald-700 font-semibold"
                            : darkMode
                              ? "border-transparent text-slate-400"
                              : "border-transparent text-slate-500"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                          s.isDone
                            ? darkMode
                              ? "bg-emerald-500/18 text-emerald-400"
                              : "bg-emerald-100 text-emerald-700"
                            : s.isActive
                              ? darkMode
                                ? "bg-[#F5C542] text-[#071029]"
                                : "bg-[#0B1B46] text-[#F5C542]"
                              : darkMode
                                ? "bg-white/8 text-slate-400"
                                : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {s.isDone ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Icon className="w-3 h-3" />
                        )}
                      </span>
                      <span className="truncate">{s.name}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div
              className={`rounded-xl border p-4 space-y-2.5 text-xs ${
                darkMode
                  ? "bg-[#0B1530] border-white/10 text-slate-400"
                  : "bg-white border-slate-200 text-slate-600"
              }`}
            >
              <div className="flex items-start gap-2 leading-relaxed">
                <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#D9A126] dark:text-[#F5C542]" />
                <span>{statusText}</span>
              </div>
              <div
                className={`pt-2.5 border-t text-[11px] flex items-center justify-between ${
                  darkMode ? "border-white/8 text-slate-500" : "border-slate-100 text-slate-500"
                }`}
              >
                <span>Dooro</span>
                <span className="font-mono font-semibold">1-5 / A-E</span>
              </div>
            </div>
          </aside>

          {/* Right Main Static Question Sheet */}
          <section
            className={`lg:col-span-9 rounded-2xl border overflow-hidden ${
              darkMode
                ? "bg-[#0B1530] border-white/10"
                : "bg-white border-slate-200"
            }`}
          >
            {/* Question Header */}
            <div
              className={`px-5 sm:px-8 pt-6 pb-5 border-b ${
                darkMode ? "border-white/8" : "border-slate-100"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                    darkMode ? "text-[#F5C542]" : "text-[#9A6E00]"
                  }`}
                >
                  <SectionIcon className="w-4 h-4 shrink-0" />
                  <span>{tx(sec.n)}</span>
                </div>
                <span
                  className={`text-xs font-mono font-semibold tabular-nums ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {String(secIdx + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
                </span>
              </div>

              <h1 className="mt-3 font-head font-bold text-[20px] sm:text-[24px] leading-[1.35] tracking-tight">
                {tx(it.t)}
              </h1>

              <p
                className={`mt-2 text-xs sm:text-[13px] leading-relaxed ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {tx(sec.h)}
              </p>
            </div>

            {/* Static Clean Answer Rows */}
            <div className="p-4 sm:p-6 space-y-2">
              {opts.map((optText, j) => {
                const selected = sel[idx] === j;
                const letter = it.type === "l" ? String(j + 1) : "ABCDE"[j];
                return (
                  <button
                    key={`${idx}-${j}`}
                    type="button"
                    disabled={busy}
                    onClick={() => handleAnswer(j)}
                    className={`w-full text-start px-4 py-3.5 rounded-xl flex items-center gap-3.5 border cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] disabled:cursor-default ${
                      selected
                        ? darkMode
                          ? "bg-[#152957] border-[#F5C542] text-white"
                          : "bg-[#FFF7DC] border-[#C9961A] text-[#0B1739]"
                        : darkMode
                          ? "bg-white/[0.025] border-white/10 text-slate-100 hover:bg-white/[0.06] hover:border-white/22"
                          : "bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                        selected
                          ? darkMode
                            ? "bg-[#F5C542] text-[#071029]"
                            : "bg-[#0B1B46] text-[#F5C542]"
                          : darkMode
                            ? "bg-white/10 text-slate-200"
                            : "bg-white border border-slate-200 text-slate-600"
                      }`}
                    >
                      {selected ? <Check className="w-3.5 h-3.5" /> : letter}
                    </span>
                    <span className="flex-1 text-[14.5px] sm:text-[15.5px] leading-snug font-medium">
                      {optText}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Fixed-Height Static Navigation Footer */}
            <div
              className={`px-5 sm:px-8 py-4 border-t flex items-center justify-between gap-3 ${
                darkMode
                  ? "border-white/8 bg-white/[0.015]"
                  : "border-slate-100 bg-slate-50/60"
              }`}
            >
              <button
                type="button"
                disabled={pos === 0 || busy}
                onClick={handleBack}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-default ${
                  darkMode
                    ? "text-slate-300 hover:bg-white/8"
                    : "text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                {rtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{tr("Su’aashii hore")}</span>
              </button>

              <span
                className={`hidden sm:inline text-xs font-medium tabular-nums ${
                  darkMode ? "text-slate-500" : "text-slate-400"
                }`}
              >
                {pos + 1} / {total}
              </span>

              <button
                type="button"
                disabled={busy}
                onClick={() => handleAnswer(-1)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border cursor-pointer transition-colors disabled:opacity-50 ${
                  darkMode
                    ? "text-[#F5C542] border-[#F5C542]/28 hover:bg-[#F5C542]/10"
                    : "text-[#0B1B46] border-[#0B1B46]/20 hover:bg-[#0B1B46]/6"
                }`}
              >
                <SkipForward className="w-4 h-4" />
                <span>{tr("Ma hubo, ka bood")}</span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
