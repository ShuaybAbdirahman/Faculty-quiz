import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import type { PredictQuestion } from "../data/schoolForm4Data";
import { SAMPLE_PRACTICE_NOTE } from "../data/samplePracticeData";
import { saveMissedQuestions, type RevisionScope } from "../lib/revision";

export interface SamplePracticeResult {
  correctCount: number;
  totalQuestions: number;
  scorePct: number;
  elapsedSec: number;
  studentName: string;
}

/**
 * Free sample practice: one question at a time with immediate feedback and
 * explanations. Incorrect answers are saved to Smart Revision, and results
 * are recorded locally so the Dashboard can show real progress.
 */
export function SamplePracticeRunner({
  scope,
  subjectId,
  subjectName,
  questions,
  durationMin = 10,
  defaultStudentName = "",
  onCompleted,
}: {
  scope: RevisionScope;
  subjectId: string;
  subjectName: string;
  questions: PredictQuestion[];
  durationMin?: number;
  defaultStudentName?: string;
  onCompleted?: (res: SamplePracticeResult) => void;
}) {
  const [activeQuestions, setActiveQuestions] = useState<PredictQuestion[]>(questions);
  const [phase, setPhase] = useState<"intro" | "active" | "done">("intro");
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(durationMin * 60);
  const [studentName, setStudentName] = useState(defaultStudentName);
  const recordedOnceRef = useRef(false);

  useEffect(() => {
    setActiveQuestions(questions);
    setPhase("intro");
    setIdx(0);
    setChosen(null);
    setAnswers({});
    setSecondsLeft(durationMin * 60);
    recordedOnceRef.current = false;
  }, [questions, durationMin]);

  useEffect(() => {
    if (defaultStudentName && !studentName) setStudentName(defaultStudentName);
  }, [defaultStudentName, studentName]);

  useEffect(() => {
    if (phase !== "active") return;
    if (secondsLeft <= 0) {
      setPhase("done");
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft]);

  useEffect(() => {
    if (phase !== "done" || recordedOnceRef.current || activeQuestions.length === 0) return;
    recordedOnceRef.current = true;
    const correctCount = activeQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    const scorePct = Math.round((correctCount / activeQuestions.length) * 100);
    const elapsedSec = Math.max(1, durationMin * 60 - secondsLeft);
    const missed = activeQuestions
      .filter((q) => answers[q.id] !== q.correctIndex)
      .map((q) => ({
        scope,
        subjectId,
        subjectName,
        questionId: q.id,
        topic: q.topic,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        chosenIndex: answers[q.id],
      }));
    if (missed.length > 0) saveMissedQuestions(localStorage, missed);
    onCompleted?.({
      correctCount,
      totalQuestions: activeQuestions.length,
      scorePct,
      elapsedSec,
      studentName: studentName.trim() || "Arday",
    });
  }, [phase, activeQuestions, answers, durationMin, secondsLeft, onCompleted, scope, subjectId, subjectName, studentName]);

  if (activeQuestions.length === 0) {
    return (
      <div dir="ltr" className="rounded-3xl p-6 border border-white/20 bg-white/[0.07] text-white text-center">
        <p className="text-sm text-white/80">{SAMPLE_PRACTICE_NOTE}</p>
      </div>
    );
  }

  const start = (retryOnly: boolean) => {
    const next = retryOnly
      ? activeQuestions.filter((q) => answers[q.id] !== q.correctIndex)
      : activeQuestions;
    if (next.length === 0) return;
    setActiveQuestions(next);
    setAnswers({});
    setIdx(0);
    setChosen(null);
    setSecondsLeft(durationMin * 60);
    recordedOnceRef.current = false;
    setPhase("active");
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeText = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  if (phase === "intro") {
    return (
      <div dir="ltr" className="rounded-3xl p-5 sm:p-6 border border-emerald-400/35 bg-gradient-to-br from-[#0A2B5E] via-[#072047] to-[#051531] text-white space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300">
            <Sparkles className="w-4 h-4" />
            <span>Tijaabo Bilaash ah</span>
          </span>
          <span className="text-xs font-bold text-[#FFD86B] tabular-nums">
            {activeQuestions.length} Su'aalood · {durationMin} Daqiiqo
          </span>
        </div>
        <h3 className="font-head font-extrabold text-xl sm:text-2xl text-white">{subjectName}</h3>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{SAMPLE_PRACTICE_NOTE}</p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-white/85">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <span>Jawaab kasta ka dib waxaad aragtaa saxnimada iyo sharaxaad kooban.</span>
          </li>
          <li className="flex items-start gap-2">
            <Flame className="w-4 h-4 text-[#FFD86B] shrink-0 mt-0.5" />
            <span>Su'aalahaad khaladaa waxaa lagu keydiya dib-u-eegista caqliga leh (Smart Revision).</span>
          </li>
        </ul>
        <div className="max-w-sm space-y-1.5">
          <label htmlFor="sample-student-name" className="text-xs font-bold text-white/80">
            Magacaaga (Ranking-ga)
          </label>
          <input
            id="sample-student-name"
            type="text"
            value={studentName}
            maxLength={36}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Geli magacaaga (tusaale: Axmed)"
            className="w-full rounded-xl px-3.5 py-2.5 text-sm bg-[#041430] border border-white/20 outline-none focus:border-[#FFC93C] placeholder:text-white/35"
          />
        </div>
        <button
          type="button"
          onClick={() => start(false)}
          className="w-full sm:w-auto px-7 h-12 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-head font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Bilow Tijaabada Bilaashka</span>
        </button>
      </div>
    );
  }

  if (phase === "done") {
    const correctCount = activeQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = activeQuestions.length > 0 ? Math.round((correctCount / activeQuestions.length) * 100) : 0;
    const missedCount = activeQuestions.length - correctCount;
    const elapsedSec = Math.max(1, durationMin * 60 - secondsLeft);
    return (
      <div dir="ltr" className="space-y-5">
        <div className="rounded-3xl p-6 border border-emerald-400/45 bg-gradient-to-br from-[#0B336B] to-[#061A3A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FFD86B]">
              <Trophy className="w-4 h-4" />
              <span>Natiijada Tijaabada Bilaashka</span>
            </div>
            <h3 className="font-head font-extrabold text-2xl text-white">{subjectName}</h3>
            <p className="text-sm text-white/80 tabular-nums">
              Waxaad saxday <strong>{correctCount}</strong> / <strong>{activeQuestions.length}</strong> ·
              Waqtiga: <strong>{Math.floor(elapsedSec / 60)}m {String(elapsedSec % 60).padStart(2, "0")}s</strong>
            </p>
            {missedCount > 0 && (
              <p className="text-xs font-bold text-amber-300">
                {missedCount} su'aal ayaa lagu keydiyay Smart Revision - dib u eeg maanta.
              </p>
            )}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="px-5 py-3 rounded-2xl bg-white/10 border border-white/15 text-center">
              <div className="font-head font-black text-3xl text-[#FFD86B] tabular-nums">{pct}%</div>
              <div className="text-[11px] text-white/65">Dhibcaha</div>
            </div>
            <button
              type="button"
              onClick={() => start(false)}
              className="h-12 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-head font-extrabold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ku Celi</span>
            </button>
          </div>
        </div>
        {missedCount > 0 && (
          <button
            type="button"
            onClick={() => start(true)}
            className="w-full h-[50px] rounded-2xl bg-[#FFC93C] hover:bg-[#FFD55A] text-[#051531] font-head font-extrabold text-[15px] flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Dib u Eeg {missedCount} Su'aalood oo Khaladan</span>
          </button>
        )}
      </div>
    );
  }

  const currentQ = activeQuestions[idx];
  const answered = chosen !== null;
  const isRight = answered && chosen === currentQ.correctIndex;
  const letters = ["A", "B", "C", "D"];

  const pick = (oi: number) => {
    if (answered) return;
    setChosen(oi);
    setAnswers((prev) => ({ ...prev, [currentQ.id]: oi }));
  };

  const next = () => {
    if (idx < activeQuestions.length - 1) {
      setIdx((i) => i + 1);
      setChosen(null);
    } else {
      setPhase("done");
    }
  };

  return (
    <div dir="ltr" className="rounded-3xl p-5 sm:p-6 border border-white/15 bg-[#072047]/90 text-white space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap pb-3 border-b border-white/10">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">{currentQ.topic}</div>
          <div className="text-xs text-white/75 tabular-nums">
            Su'aal {idx + 1} / {activeQuestions.length}
          </div>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold tabular-nums ${
            secondsLeft < 60
              ? "bg-rose-500/20 border-rose-400/40 text-rose-200"
              : "bg-white/8 border-white/15 text-[#93C5FD]"
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>{timeText}</span>
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-emerald-400 transition-all duration-300"
          style={{ width: `${Math.round(((idx + 1) / activeQuestions.length) * 100)}%` }}
        />
      </div>

      <h3 className="font-head font-extrabold text-lg sm:text-xl text-white leading-snug">{currentQ.prompt}</h3>

      <div className="space-y-2.5">
        {currentQ.options.map((opt, oi) => {
          const isSel = chosen === oi;
          const showCorrect = answered && oi === currentQ.correctIndex;
          const showWrong = answered && isSel && oi !== currentQ.correctIndex;
          return (
            <button
              key={oi}
              type="button"
              disabled={answered}
              onClick={() => pick(oi)}
              className={`w-full text-start p-3.5 rounded-2xl border flex items-center gap-3 transition-colors ${
                showCorrect
                  ? "bg-emerald-500/25 text-white border-emerald-400/60 font-bold"
                  : showWrong
                    ? "bg-rose-500/20 text-white border-rose-400/50"
                    : isSel
                      ? "bg-emerald-500 text-white border-emerald-300 font-bold"
                      : "bg-white/[0.05] hover:bg-white/[0.11] text-white border-white/15 cursor-pointer"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                  showCorrect
                    ? "bg-emerald-400 text-[#051531]"
                    : showWrong
                      ? "bg-rose-400 text-white"
                      : isSel
                        ? "bg-white text-[#0A2B5E]"
                        : "bg-white/12 text-[#93C5FD]"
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
            isRight ? "bg-emerald-500/10 border-emerald-400/35" : "bg-rose-500/10 border-rose-400/35"
          }`}
        >
          <p className={`text-sm font-bold ${isRight ? "text-emerald-300" : "text-rose-200"}`}>
            {isRight ? "Sax! Way fiican tahay." : `Khalad. Jawaabta saxda ah waa: ${currentQ.options[currentQ.correctIndex]}`}
          </p>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            <strong className="text-[#FFD86B]">Sharaxaad: </strong>
            {currentQ.explanation}
          </p>
        </div>
      )}

      <div className="pt-1 flex items-center justify-end gap-3">
        {answered && (
          <button
            type="button"
            onClick={next}
            className="px-6 py-2.5 rounded-xl bg-[#FFC93C] hover:bg-[#FFD55A] text-[#051531] font-head font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{idx < activeQuestions.length - 1 ? "Su'aal Xiga" : "Dhammaystir"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
