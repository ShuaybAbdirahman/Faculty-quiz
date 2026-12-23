import React, { useMemo } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  Flame,
  GraduationCap,
  History,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { computeStudyStats, pickNextAction, type NextAction } from "../lib/studyStats";
import { formatDurationClock } from "../lib/predictRanking";
import { form4Subjects } from "../data/schoolForm4Data";
import { bridgeSubjects } from "../data/bridgingPrepData";
import type { BridgingSectionTab } from "./BridgingPrepScreen";

function Card({
  darkMode,
  children,
  className = "",
}: {
  darkMode: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-3xl p-5 border ${
        darkMode ? "bg-[#121A30] border-white/10" : "bg-white border-slate-200 shadow-xs"
      } ${className}`}
    >
      {children}
    </section>
  );
}

function Heading({ icon, label }: { icon: React.ReactNode; label: string }) {
  const { tr } = useApp();
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="w-[26px] h-[26px] rounded-[8px] bg-[#4189DD]/15 text-[#4189DD] dark:text-[#7CB7FF] flex items-center justify-center shrink-0">
        {icon}
      </span>
      <h2 className="font-head font-bold text-sm sm:text-base">{tr(label)}</h2>
    </div>
  );
}

export function DashboardScreen({
  onBack,
  onOpenSchool,
  onOpenBridging,
  onOpenRevision,
  onOpenFacultyGuide,
}: {
  onBack: () => void;
  onOpenSchool: (subjectId?: string) => void;
  onOpenBridging: (section?: BridgingSectionTab) => void;
  onOpenRevision: () => void;
  onOpenFacultyGuide: () => void;
}) {
  const { darkMode, tr, trf, userName, rtl } = useApp();
  const stats = useMemo(() => computeStudyStats(localStorage), []);
  const nextAction = useMemo(() => pickNextAction(stats), [stats]);

  const schoolIds = useMemo(() => new Set(form4Subjects.map((s) => s.id)), []);
  const jusIds = useMemo(() => new Set(bridgeSubjects.map((s) => s.id)), []);

  const openSubject = (subjectId: string) => {
    if (jusIds.has(subjectId)) onOpenBridging("exams");
    else if (schoolIds.has(subjectId)) onOpenSchool(subjectId);
  };

  const handleNextAction = (action: NextAction) => {
    switch (action.kind) {
      case "revision":
        onOpenRevision();
        break;
      case "weak_subject":
        openSubject(action.subjectId);
        break;
      case "first_exam":
        onOpenSchool();
        break;
      case "faculty_quiz":
        onOpenFacultyGuide();
        break;
    }
  };

  const nextActionText = (action: NextAction): string => {
    switch (action.kind) {
      case "revision":
        return trf("Dib u eeg {n} su'aalood oo maanta loo qorsheeyay", { n: action.dueCount });
      case "weak_subject":
        return trf("Ku cel {name} - celceliskaagu waa {pct}%", {
          name: action.subjectName,
          pct: action.averagePct,
        });
      case "first_exam":
        return tr("Bilow imtixaankaaga koowaad ee bilaashka ah");
      case "faculty_quiz":
        return tr("Qaado qiimaynta kulliyadda (RIASEC, bilaash)");
    }
  };

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? tr("Subax wanaagsan") : hour < 18 ? tr("Galab wanaagsan") : tr("Habeen wanaagsan");
  const firstName = userName.trim().split(/\s+/)[0];

  return (
    <div className="min-h-screen flex flex-col pb-28">
      <header
        className={`border-b sticky top-0 z-20 backdrop-blur-md ${
          darkMode ? "border-white/10 bg-[#0B1226]/90" : "border-slate-200 bg-white/90"
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label={tr("Ku noqo")}
            className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition-colors"
          >
            {rtl ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
          </button>
          <h1 className="font-head font-extrabold text-[20px] leading-tight">{tr("Horumarkaaga")}</h1>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-5 space-y-4">
        {/* Greeting + streak */}
        <div
          className="rounded-3xl p-5 sm:p-6 text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, #0A2E66 0%, #175BB8 55%, #2B7AE4 100%)" }}
        >
          <p className="text-sm text-white/85">
            {greeting}
            {firstName ? `, ${firstName}` : ""}
          </p>
          <h2 className="font-head font-extrabold text-xl sm:text-2xl mt-1 text-balance">
            {stats.hasActivity
              ? trf("Waxaad dhammaystirtay {n} imtixaan", { n: stats.totalExams })
              : tr("Ku soo dhaow HIRAAL - horumarkaagu halkan ayaa ka muuqan doona")}
          </h2>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/12 border border-white/20 text-xs font-bold">
              <Flame className="w-4 h-4 text-[#FFD86B]" />
              {trf("Xiriirka: {n} maalmood", { n: stats.streakDays })}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/12 border border-white/20 text-xs font-bold">
              <Clock className="w-4 h-4 text-[#93C5FD]" />
              {tr("Waqtiga la bartay")}: {formatDurationClock(stats.totalTimeSec)}
            </span>
            {stats.trendDeltaPct !== null && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/12 border border-white/20 text-xs font-bold">
                <BarChart3 className="w-4 h-4 text-emerald-300" />
                {stats.trendDeltaPct >= 0 ? "+" : ""}
                {stats.trendDeltaPct}% {tr("trend")}
              </span>
            )}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: tr("Imtixaan dhammaystiran"), value: String(stats.totalExams), icon: <Trophy className="w-4 h-4" /> },
            { label: tr("Celceliska"), value: `${stats.overallAveragePct}%`, icon: <BarChart3 className="w-4 h-4" /> },
            { label: tr("Dhibcaha ugu sarreeya"), value: `${stats.bestScorePct}%`, icon: <Sparkles className="w-4 h-4" /> },
            { label: tr("Dib-u-eegis la sugo"), value: String(stats.revision.dueNow), icon: <RefreshCw className="w-4 h-4" /> },
          ].map((s) => (
            <div
              key={s.label}
              className={`rounded-2xl p-4 border ${
                darkMode ? "bg-[#121A30] border-white/10" : "bg-white border-slate-200 shadow-xs"
              }`}
            >
              <span className="text-[#4189DD] dark:text-[#7CB7FF]">{s.icon}</span>
              <div className="font-head font-black text-xl sm:text-2xl mt-1 tabular-nums">{s.value}</div>
              <div className="text-[11px] font-semibold opacity-70 mt-0.5 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Recommended next activity */}
        <div
          className="rounded-3xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            background: "linear-gradient(135deg, rgba(255,201,60,0.14) 0%, rgba(23,91,184,0.16) 100%)",
            borderColor: "rgba(255,201,60,0.45)",
          }}
        >
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#FFC93C]/25 border border-[#FFC93C]/50 text-[#FFD86B] flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5" />
            </span>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#B8860B] dark:text-[#FFD86B]">
                {tr("Tallaabadaada xiga")}
              </div>
              <p className="font-head font-bold text-sm sm:text-base mt-0.5">{nextActionText(nextAction)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleNextAction(nextAction)}
            className="shrink-0 min-h-[44px] px-5 rounded-xl bg-[#FFC93C] hover:bg-[#FFD55A] text-[#0A1936] font-head font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <span>{tr("Bilow")}</span>
            {rtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Revision due banner */}
        {stats.revision.dueNow > 0 && (
          <button
            type="button"
            onClick={onOpenRevision}
            className="w-full text-start rounded-3xl p-5 border border-amber-400/45 bg-amber-500/10 hover:bg-amber-500/15 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="font-head font-bold text-sm sm:text-base">
                  {trf("{n} su'aal oo dib-u-eegis ah ayaa maanta diyaar ah", { n: stats.revision.dueNow })}
                </p>
              </div>
              {rtl ? <ArrowLeft className="w-4 h-4 shrink-0" /> : <ArrowRight className="w-4 h-4 shrink-0" />}
            </div>
            <p className="text-xs opacity-75 mt-1">
              {tr("Dib-u-eegista waqtiga saxda ah waxay kuu caawinaysaa inaad xasuusanayso su'aalaha khaladaa.")}
            </p>
          </button>
        )}

        {/* Subject performance */}
        <Card darkMode={darkMode}>
          <Heading icon={<BookOpen className="w-4 h-4" />} label="Waxqabadka Maaddooyinka" />
          {stats.subjectPerformance.length === 0 ? (
            <p className="text-sm opacity-75">
              {tr("Weli ma jirto natiijo. Ku bilow tijaabada bilaashka ah ee maado kasta si aad u hesho halkan falanqayn.")}
            </p>
          ) : (
            <div className="space-y-4">
              {stats.subjectPerformance.map((s) => (
                <button
                  key={s.subjectId}
                  type="button"
                  onClick={() => openSubject(s.subjectId)}
                  className="w-full text-start space-y-1.5 group"
                >
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-bold leading-snug">{s.subjectName}</span>
                    <span className="text-xs font-bold tabular-nums opacity-80 shrink-0">
                      {trf("{avg}% · {n} imtixaan", { avg: s.averagePct, n: s.attempts })}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        s.averagePct >= 70 ? "bg-emerald-500" : s.averagePct >= 50 ? "bg-amber-500" : "bg-rose-500"
                      }`}
                      style={{ width: `${Math.min(100, Math.max(0, s.averagePct))}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </Card>

        {/* Weak topics */}
        {stats.revision.byTopic.length > 0 && (
          <Card darkMode={darkMode}>
            <Heading icon={<Target className="w-4 h-4" />} label="Mawduucyada Daciifka ah" />
            <div className="flex flex-wrap gap-2">
              {stats.revision.byTopic.slice(0, 6).map((t) => (
                <span
                  key={t.topic}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-400/30"
                >
                  {t.topic} · {t.total}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenRevision}
              className="mt-4 text-xs font-extrabold text-[#4189DD] dark:text-[#7CB7FF] hover:underline cursor-pointer"
            >
              {tr("Dib u eeg mawduucyadan Smart Revision")}
            </button>
          </Card>
        )}

        {/* Recent results */}
        <Card darkMode={darkMode}>
          <Heading icon={<History className="w-4 h-4" />} label="Natiijooyinka Ugu Dambeeyay" />
          {stats.recentResults.length === 0 ? (
            <p className="text-sm opacity-75">{tr("Weli natiijo lama diiwaan geliyo. Bilow tijaabada bilaashka ah maanta.")}</p>
          ) : (
            <ul className="divide-y divide-black/5 dark:divide-white/10">
              {stats.recentResults.map((r) => (
                <li key={r.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <div className="font-bold leading-snug">{r.subjectName}</div>
                    <div className="text-xs opacity-65 tabular-nums">
                      {r.correctCount}/{r.totalQuestions} · {formatDurationClock(r.elapsedSec)} ·{" "}
                      {new Date(r.submittedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span
                    className={`font-head font-black tabular-nums ${
                      r.scorePct >= 70 ? "text-emerald-500" : r.scorePct >= 50 ? "text-amber-500" : "text-rose-500"
                    }`}
                  >
                    {r.scorePct}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Faculty guidance entry */}
        <button
          type="button"
          onClick={onOpenFacultyGuide}
          className="w-full text-start rounded-3xl p-5 border border-indigo-400/40 bg-indigo-500/10 hover:bg-indigo-500/15 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <GraduationCap className="w-5 h-5 text-indigo-500 shrink-0" />
            <p className="font-head font-bold text-sm sm:text-base">
              {tr("Waa maxay kulliyadda kugu habboon? Qaado qiimaynta RIASEC ee bilaashka ah.")}
            </p>
          </div>
        </button>
      </main>
    </div>
  );
}
