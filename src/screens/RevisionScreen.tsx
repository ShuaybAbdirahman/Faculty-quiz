import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  getDueRevisionItems,
  readRevisionItems,
  recordRevisionAttempt,
  removeRevisionItem,
  revisionDueLabel,
  summarizeRevision,
  type RevisionItem,
} from "../lib/revision";

export function RevisionScreen({ onBack }: { onBack: () => void }) {
  const { darkMode, tr, trf, rtl } = useApp();
  const [items, setItems] = useState<RevisionItem[]>(() => readRevisionItems(localStorage));
  const [session, setSession] = useState<RevisionItem[] | null>(null);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [sessionResults, setSessionResults] = useState<boolean[]>([]);

  const summary = useMemo(() => summarizeRevision(items), [items]);
  const dueItems = useMemo(() => getDueRevisionItems(items), [items]);

  const startSession = (queue: RevisionItem[]) => {
    if (queue.length === 0) return;
    setSession(queue);
    setSessionIdx(0);
    setChosen(null);
    setSessionResults([]);
  };

  const finishSession = () => {
    setSession(null);
    setSessionIdx(0);
    setChosen(null);
    setSessionResults([]);
  };

  const pick = (oi: number) => {
    if (!session || chosen !== null) return;
    const current = session[sessionIdx];
    const correct = oi === current.correctIndex;
    setChosen(oi);
    setSessionResults((prev) => [...prev, correct]);
    setItems(recordRevisionAttempt(localStorage, current.id, correct));
  };

  const next = () => {
    if (!session) return;
    if (sessionIdx < session.length - 1) {
      setSessionIdx((i) => i + 1);
      setChosen(null);
    } else {
      finishSession();
    }
  };

  const handleRemove = (id: string) => {
    setItems(removeRevisionItem(localStorage, id));
  };

  const cardCls = `rounded-3xl p-5 border ${
    darkMode ? "bg-[#121A30] border-white/10" : "bg-white border-slate-200 shadow-xs"
  }`;

  if (session) {
    const current = session[sessionIdx];
    const answered = chosen !== null;
    const isRight = answered && chosen === current.correctIndex;
    const letters = ["A", "B", "C", "D"];
    return (
      <div className="min-h-screen flex flex-col pb-28">
        <header
          className={`border-b sticky top-0 z-20 backdrop-blur-md ${
            darkMode ? "border-white/10 bg-[#0B1226]/90" : "border-slate-200 bg-white/90"
          }`}
        >
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={finishSession}
              aria-label={tr("Ku noqo")}
              className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition-colors"
            >
              {rtl ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-head font-extrabold text-[20px] leading-tight">{tr("Dib-u-eegista")}</h1>
            <span className="ms-auto text-xs font-bold tabular-nums opacity-70">
              {sessionIdx + 1} / {session.length}
            </span>
          </div>
        </header>

        <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 pt-5">
          <div className={cardCls + " space-y-5"}>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#4189DD] dark:text-[#7CB7FF]">
                {current.subjectName} · {current.topic}
              </div>
              <h2 className="font-head font-extrabold text-lg sm:text-xl leading-snug mt-1">{current.prompt}</h2>
            </div>

            <div className="space-y-2.5">
              {current.options.map((opt, oi) => {
                const isSel = chosen === oi;
                const showCorrect = answered && oi === current.correctIndex;
                const showWrong = answered && isSel && oi !== current.correctIndex;
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={answered}
                    onClick={() => pick(oi)}
                    className={`w-full text-start p-3.5 rounded-2xl border flex items-center gap-3 transition-colors ${
                      showCorrect
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/50 font-bold"
                        : showWrong
                          ? "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-400/50"
                          : isSel
                            ? "bg-[#4189DD] text-white border-[#4189DD] font-bold"
                            : "bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] border-black/10 dark:border-white/10 cursor-pointer"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                        showCorrect
                          ? "bg-emerald-500 text-white"
                          : showWrong
                            ? "bg-rose-500 text-white"
                            : isSel
                              ? "bg-white text-[#0A2B5E]"
                              : "bg-black/5 dark:bg-white/10"
                      }`}
                    >
                      {showCorrect ? <CheckCircle2 className="w-4 h-4" /> : showWrong ? <XCircle className="w-4 h-4" /> : letters[oi]}
                    </span>
                    <span className="text-sm leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                className={`rounded-2xl p-4 border space-y-1.5 animate-rise ${
                  isRight
                    ? "bg-emerald-500/10 border-emerald-400/35"
                    : "bg-rose-500/10 border-rose-400/35"
                }`}
              >
                <p className={`text-sm font-bold ${isRight ? "text-emerald-600 dark:text-emerald-300" : "text-rose-600 dark:text-rose-300"}`}>
                  {isRight
                    ? tr("Sax! Dib-u-eegista soo socota waa meel fog.")
                    : trf("Khalad. Jawaabta saxda ah waa: {answer}", { answer: current.options[current.correctIndex] })}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                  <strong>{tr("Sharaxaad")}: </strong>
                  {current.explanation}
                </p>
              </div>
            )}

            {answered && (
              <button
                type="button"
                onClick={next}
                className="w-full h-[50px] rounded-2xl bg-[#4189DD] hover:bg-[#2F75CC] text-white font-head font-extrabold text-[15px] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>{sessionIdx < session.length - 1 ? tr("Su'aal Xiga") : tr("Dhammaystir")}</span>
                {rtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  const sessionCorrect = sessionResults.filter(Boolean).length;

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
          <h1 className="font-head font-extrabold text-[20px] leading-tight">
            {tr("Dib-u-eegista Caqliga leh")}
          </h1>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-5 space-y-4">
        <p className="text-sm opacity-75 leading-relaxed">
          {tr(
            "Halkan waxaa ku jira su'aalaha aad khaldantahay. Dib-u-eegista si joogto ah (1, 3, 7, 14, 30 maalmood) waxay kuu caawinaysaa inaad xasuusanayso."
          )}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: tr("Wadarta"), value: String(summary.total) },
            { label: tr("Maanta loo qorsheeyay"), value: String(summary.dueNow) },
            { label: tr("Waa la xasuustay"), value: String(summary.mastered) },
            { label: tr("Waa la barayaa"), value: String(summary.inProgress) },
          ].map((s) => (
            <div key={s.label} className={`${cardCls} p-4`}>
              <div className="font-head font-black text-xl sm:text-2xl tabular-nums">{s.value}</div>
              <div className="text-[11px] font-semibold opacity-70 mt-0.5 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>

        {sessionResults.length > 0 && (
          <div className="rounded-2xl p-4 border border-emerald-400/40 bg-emerald-500/10 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-emerald-500 shrink-0" />
            <p className="text-sm font-bold">
              {trf("Dib-u-eegistii ugu dambeysay: {a} sax / {b} su'aalood", {
                a: sessionCorrect,
                b: sessionResults.length,
              })}
            </p>
          </div>
        )}

        {items.length === 0 ? (
          <div className={`${cardCls} text-center py-10 space-y-3`}>
            <RotateCcw className="w-10 h-10 mx-auto text-[#4189DD]" />
            <h2 className="font-head font-extrabold text-lg">{tr("Wali su'aal dib-u-eegis ah ma jirto")}</h2>
            <p className="text-sm opacity-75 max-w-md mx-auto">
              {tr(
                "Marka aad khaldato su'aal imtixaan ama tijaabo bilaash ah, halkan ayay ku soo gudbaysaa si aad dib u eegto waqtiga saxda ah."
              )}
            </p>
          </div>
        ) : (
          <>
            {dueItems.length > 0 ? (
              <button
                type="button"
                onClick={() => startSession(dueItems)}
                className="w-full h-[54px] rounded-2xl bg-[#FFC93C] hover:bg-[#FFD55A] text-[#0A1936] font-head font-extrabold text-[15px] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4 fill-[#0A1936]" />
                <span>{trf("Bilow Dib-u-eegista ({n} su'aalood)", { n: dueItems.length })}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => startSession(items.filter((i) => !i.mastered))}
                className="w-full h-[54px] rounded-2xl bg-[#4189DD] hover:bg-[#2F75CC] text-white font-head font-extrabold text-[15px] flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{tr("Dib u eeg dhammaan su'aalaha aan la xasuusan")}</span>
              </button>
            )}

            <div className="space-y-2.5">
              {items.map((item) => (
                <article key={item.id} className={`${cardCls} p-4 flex items-start justify-between gap-3`}>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4189DD] dark:text-[#7CB7FF]">
                        {item.subjectName} · {item.topic}
                      </span>
                      {item.mastered && (
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-400/40">
                          {tr("Waa la xasuustay")}
                        </span>
                      )}
                    </div>
                    <h3 className="font-head font-bold text-sm mt-1 leading-snug">{item.prompt}</h3>
                    <p className="text-xs opacity-65 mt-1.5 flex flex-wrap items-center gap-1.5">
                      <CalendarClock className="w-3.5 h-3.5" />
                      <span>
                        {item.mastered
                          ? tr("Waa la xasuustay")
                          : trf("Dib-u-eegista: {when}", { when: revisionDueLabel(item.dueAt) })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{trf("Dib-u-eegiis: {n}", { n: item.reviewCount })}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label={tr("Ka saar liiska")}
                    className="p-2 rounded-xl hover:bg-rose-500/10 text-rose-500 cursor-pointer shrink-0 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
