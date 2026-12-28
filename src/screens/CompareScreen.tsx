import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  HelpCircle,
  Moon,
  Scale,
  Sparkles,
  Sun,
} from "lucide-react";
import { faculties, type Faculty } from "../data/quizData";
import { useApp } from "../context/AppContext";
import { argbToHex } from "../lib/i18n";
import type { FacultyMatch } from "../lib/scoring";
import { buildComparisonMatrix, type DecisionPriorityWeights } from "../lib/careerFitInsights";
import { FacultyBanner, Footer } from "../components/ModernUI";

const PRIORITY_PRESETS: {
  id: string;
  label: string;
  weights: DecisionPriorityWeights;
}[] = [
  { id: "balanced", label: "Isku Dheellitiran", weights: { interest: 1, aptitude: 1, conditions: 1 } },
  { id: "interest", label: "Xiisaha Muhiim", weights: { interest: 3, aptitude: 1, conditions: 1 } },
  { id: "aptitude", label: "Kartida & Awoodda", weights: { interest: 1, aptitude: 3, conditions: 1 } },
  { id: "market", label: "Suuqa & Xaaladaha", weights: { interest: 1, aptitude: 1, conditions: 3 } },
];

export function CompareScreen({
  matches,
  initialAId,
  onBack,
}: {
  matches: FacultyMatch[];
  initialAId?: string;
  onBack: () => void;
}) {
  const { tr, trf, tx, txl, rtl, darkMode, setDarkMode } = useApp();
  const defaultA = initialAId ?? matches[0]?.f.id ?? faculties[0].id;
  const fallbackB = faculties.find((f) => f.id !== defaultA)?.id ?? faculties[1].id;
  const [aId, setAId] = useState(defaultA);
  const [bId, setBId] = useState(
    matches[1]?.f.id && matches[1].f.id !== defaultA ? matches[1].f.id : fallbackB
  );
  const [priorityId, setPriorityId] = useState<string>("balanced");

  const getF = (id: string): Faculty => faculties.find((f) => f.id === id) ?? faculties[0];
  const getM = (id: string): FacultyMatch | undefined => matches.find((m) => m.f.id === id);

  const fa = getF(aId);
  const fb = getF(bId);
  const ma = getM(aId);
  const mb = getM(bId);

  const activePreset = PRIORITY_PRESETS.find((p) => p.id === priorityId) ?? PRIORITY_PRESETS[0];
  const matrix = useMemo(
    () => buildComparisonMatrix(fa, fb, ma, mb, activePreset.weights),
    [fa, fb, ma, mb, activePreset.weights]
  );

  const Pair = ({
    title,
    winner,
    render,
  }: {
    title?: string;
    winner?: "a" | "b" | "tie";
    render: (f: Faculty, m?: FacultyMatch, side?: "a" | "b") => React.ReactNode;
  }) => (
    <div className={title ? "mt-5" : ""}>
      {title && <h3 className="text-center font-head font-extrabold text-sm mb-2">{tr(title)}</h3>}
      <div className="grid grid-cols-2 gap-3 items-start">
        <div
          className={`min-w-0 rounded-2xl p-2.5 transition-colors ${
            winner === "a"
              ? darkMode
                ? "bg-emerald-500/12 border border-emerald-400/35"
                : "bg-emerald-50 border border-emerald-300"
              : ""
          }`}
        >
          {render(fa, ma, "a")}
        </div>
        <div
          className={`min-w-0 rounded-2xl p-2.5 transition-colors ${
            winner === "b"
              ? darkMode
                ? "bg-emerald-500/12 border border-emerald-400/35"
                : "bg-emerald-50 border border-emerald-300"
              : ""
          }`}
        >
          {render(fb, mb, "b")}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-4 py-3 flex items-center justify-between border-b border-black/5 dark:border-white/10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label={tr("Dib u noqo")}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            {rtl ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
          </button>
          <h1 className="font-head font-bold text-[19px]">{tr("Isbarbardhig")}</h1>
        </div>
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span>{tr(darkMode ? "Iftiin" : "Mugdi")}</span>
        </button>
      </header>

      <main className="max-w-4xl w-full mx-auto px-4 pt-5 pb-10 flex-1 space-y-5">
        {/* Interactive Priority Weight Selector (100% Free) */}
        <section
          className={`rounded-2xl p-4 border space-y-3 ${
            darkMode ? "bg-[#0B1530] border-white/12" : "bg-white border-slate-200 shadow-xs"
          }`}
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#B78300] dark:text-[#F5C542]" />
              <span className="font-head font-extrabold text-sm">
                Miisaanka Go'aankaaga (Maxaa kuu muhiimsan?)
              </span>
            </div>
            <span className="text-xs opacity-65">Dhibcuhu si toos ah ayay isu beddelaan</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRIORITY_PRESETS.map((preset) => {
              const active = preset.id === priorityId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPriorityId(preset.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? darkMode
                        ? "bg-[#F5C542] text-[#071029] border-[#F5C542]"
                        : "bg-[#0B1B46] text-[#F5C542] border-[#0B1B46]"
                      : darkMode
                        ? "bg-white/[0.04] border-white/15 text-white/85 hover:bg-white/[0.1]"
                        : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Free Side-by-Side Faculty Comparison */}
        <div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { val: aId, set: setAId, label: "Kulliyadda A" },
              { val: bId, set: setBId, label: "Kulliyadda B" },
            ].map((sel, i) => (
              <select
                key={i}
                aria-label={sel.label}
                value={sel.val}
                onChange={(e) => sel.set(e.target.value)}
                className={`w-full rounded-xl px-3 py-2.5 text-sm font-semibold border outline-none ${
                  darkMode
                    ? "bg-[#151D33] border-white/15 text-white"
                    : "bg-white border-slate-300 text-slate-900"
                }`}
              >
                {faculties.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.short}
                  </option>
                ))}
              </select>
            ))}
          </div>

          <div className="mt-3.5">
            <Pair
              render={(f) => (
                <div className="rounded-[16px] overflow-hidden">
                  <FacultyBanner faculty={f} height={100} label />
                </div>
              )}
            />
            <Pair
              title="Ku habboonaanta"
              winner={matrix.recommended}
              render={(f, m, side) => {
                const score = side === "a" ? matrix.scoreA : matrix.scoreB;
                const isWin = matrix.recommended === side;
                return (
                  <div className="flex items-center gap-2">
                    <p
                      className="font-head font-extrabold text-[24px] tabular-nums"
                      style={{ color: argbToHex(f.color) }}
                    >
                      {m?.inPool ? `${score}%` : "-"}
                    </p>
                    {isWin && m?.inPool && (
                      <Crown className="w-4 h-4 text-[#FFC93C] shrink-0" />
                    )}
                  </div>
                );
              }}
            />
            <Pair
              title="Xiisaha · Kartida · Qiimaha"
              winner={matrix.interestWinner}
              render={(_, m) => (
                <p className="text-xs opacity-80 tabular-nums font-semibold">
                  {m?.inPool ? `${m.interest}% · ${m.aptitude}% · ${m.conditions}%` : "-"}
                </p>
              )}
            />
            <Pair
              title="Magaca"
              render={(f) => <p className="text-sm font-semibold leading-snug">{tx(f.name)}</p>}
            />
            <Pair
              title="Sharaxaad"
              render={(f) => <p className="text-xs leading-relaxed opacity-85">{tx(f.desc)}</p>}
            />
            <Pair
              title="Waaxaha"
              render={(f) => (
                <p className="text-xs leading-relaxed opacity-85">
                  {trf("{n} waax: {list}", { n: f.depts.length, list: f.depts.join(", ") })}
                </p>
              )}
            />
            <Pair
              title="Shaqooyinka"
              render={(f) => (
                <p className="text-xs leading-relaxed opacity-85">{txl(f.jobs).join(" · ")}</p>
              )}
            />
            <Pair
              title="Talooyinka"
              render={(f) => (
                <ul className="space-y-1 text-xs leading-relaxed opacity-85">
                  {txl(f.tips).slice(0, 2).map((tip, idx) => (
                    <li key={idx}>• {tip}</li>
                  ))}
                </ul>
              )}
            />
          </div>
        </div>

        {/* Decision Verdict & Hybrid Combo Matrix (100% Free) */}
        <section
          className={`rounded-2xl p-5 border space-y-4 ${
            darkMode
              ? "bg-[#0B1530] border-[#F5C542]/30 text-white"
              : "bg-amber-50/60 border-amber-200 text-slate-900"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B78300] dark:text-[#F5C542]">
              <Sparkles className="w-4 h-4" />
              <span>Xukunka Go'aanka HIRAAL</span>
            </div>
            <h3 className="font-head font-extrabold text-lg leading-snug">
              {matrix.verdictTitle}
            </h3>
            <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
              {matrix.verdictBody}
            </p>
          </div>

          <div
            className={`rounded-2xl p-4 border space-y-1.5 ${
              darkMode ? "bg-white/[0.04] border-white/12" : "bg-white border-slate-200"
            }`}
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#B78300] dark:text-[#F5C542]">
              Isku-darka Labada Kulliyadood (Skill Synergy)
            </div>
            <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
              {matrix.hybridComboNote}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider opacity-75">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>3 Su'aalood oo Go'aan-qaadasho ah</span>
            </div>
            <ol className="space-y-1.5">
              {matrix.decisionQuestions.map((q, idx) => (
                <li key={idx} className="text-xs sm:text-[13px] opacity-90 flex items-start gap-2 leading-relaxed">
                  <span className="font-head font-extrabold text-[#B78300] dark:text-[#F5C542] shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
