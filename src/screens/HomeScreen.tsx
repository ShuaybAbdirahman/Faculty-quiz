import React, { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  Compass,
  GitBranch,
  Globe,
  GraduationCap,
  MessageSquareText,
  Moon,
  Play,
  RotateCcw,
  Settings,
  Sun,
  X,
} from "lucide-react";
import { faculties, type Faculty, type Lang } from "../data/quizData";
import { useApp } from "../context/AppContext";
import { argbToHex, darkenHex, langNames, plainFacultyName } from "../lib/i18n";
import { readLastQuizSummary } from "../lib/lastQuizResult";
import { FacultyIcon, ProgressRing } from "../components/ModernUI";

const PREVIEW_IDS = ["cs", "med", "eng", "law", "econ", "edu"];

export function HomeScreen({
  onStartQuiz,
  onExploreFaculties,
  onOpenCompare,
  onOpenSettings,
  onOpenReviews,
}: {
  onStartQuiz: () => void;
  onExploreFaculties: () => void;
  onOpenCompare: (facultyId?: string) => void;
  onOpenSettings: () => void;
  onOpenReviews: () => void;
}) {
  const {
    lang,
    setLang,
    darkMode,
    setDarkMode,
    tr,
    tx,
    txl,
  } = useApp();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [peekFaculty, setPeekFaculty] = useState<Faculty | null>(null);

  const savedSummary = useMemo(() => readLastQuizSummary(), []);

  const previewFaculties = useMemo(() => {
    const list = PREVIEW_IDS.map((id) => faculties.find((f) => f.id === id)).filter(
      (f): f is Faculty => Boolean(f)
    );
    return list.length === 6 ? list : faculties.slice(0, 6);
  }, []);

  const savedResult = useMemo(() => {
    if (!savedSummary || savedSummary.matches.length === 0) return null;
    const items = savedSummary.matches
      .slice(0, 3)
      .map((m) => {
        const fac = faculties.find((f) => f.id === m.id);
        return fac ? { fac, percent: m.percent } : null;
      })
      .filter((x): x is { fac: Faculty; percent: number } => Boolean(x));
    return items.length > 0 ? { topPercent: items[0].percent, items } : null;
  }, [savedSummary]);

  const handleSelectLang = (code: Lang) => {
    setLangMenuOpen(false);
    setLang(code);
  };

  return (
    <div
      className={`min-h-screen flex flex-col pb-24 sm:pb-28 ${
        darkMode ? "text-white" : "text-[#0B1739]"
      }`}
      style={
        darkMode
          ? {
              background:
                "radial-gradient(ellipse 80% 55% at 50% 0%, #162B6E 0%, #0A1536 48%, #050C1F 100%)",
            }
          : {
              background:
                "linear-gradient(180deg, #EEF3FC 0%, #F6F8FD 65%, #FFFFFF 100%)",
            }
      }
    >
      {/* Clean 3-Zone Top Bar */}
      <header
        className={`border-b ${
          darkMode ? "border-white/10" : "border-slate-200/90"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <GraduationCap
              className={`w-6 h-6 shrink-0 ${
                darkMode ? "text-[#F5C542]" : "text-[#162B6E]"
              }`}
            />
            <span className="font-head font-extrabold text-[17px] sm:text-[18px] tracking-tight">
              Hagaha Kulliyadda
            </span>
          </div>

          <nav
            aria-label="Qaybaha"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={onExploreFaculties}
              className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                darkMode
                  ? "text-white/75 hover:text-[#F5C542]"
                  : "text-slate-600 hover:text-[#0B1739]"
              }`}
            >
              14 Kulliyadood
            </button>
            <button
              type="button"
              onClick={() => onOpenCompare()}
              className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                darkMode
                  ? "text-white/75 hover:text-[#F5C542]"
                  : "text-slate-600 hover:text-[#0B1739]"
              }`}
            >
              Isbarbardhig
            </button>
            <button
              type="button"
              onClick={onOpenReviews}
              className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                darkMode
                  ? "text-white/75 hover:text-[#F5C542]"
                  : "text-slate-600 hover:text-[#0B1739]"
              }`}
            >
              Fikirrada
            </button>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label={tr("Luqadda")}
                aria-expanded={langMenuOpen}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  darkMode
                    ? "bg-white/6 hover:bg-white/12 border-white/12 text-white"
                    : "bg-white hover:bg-slate-50 border-slate-200 text-slate-800"
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-[#D9A126] dark:text-[#F5C542] shrink-0" />
                <span className="uppercase">{lang}</span>
              </button>
              {langMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setLangMenuOpen(false)}
                  />
                  <div
                    className={`absolute end-0 mt-1.5 z-30 w-44 rounded-xl py-1.5 shadow-xl border ${
                      darkMode
                        ? "bg-[#0B1739] border-white/15 text-white"
                        : "bg-white border-slate-200 text-slate-900"
                    }`}
                  >
                    {(Object.keys(langNames) as Lang[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleSelectLang(code)}
                        className={`w-full text-start px-3 py-2 text-sm font-semibold cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                          code === lang
                            ? darkMode
                              ? "bg-[#F5C542]/15 text-[#F5C542]"
                              : "bg-amber-50 text-amber-800"
                            : darkMode
                              ? "hover:bg-white/8"
                              : "hover:bg-slate-50"
                        }`}
                      >
                        <span>{langNames[code]}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={tr(darkMode ? "Iftiin" : "Mugdi")}
              className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border cursor-pointer transition-colors ${
                darkMode
                  ? "bg-white/6 hover:bg-white/12 border-white/12 text-white"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={tr("Dejinta")}
              className={`min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border cursor-pointer transition-colors ${
                darkMode
                  ? "bg-white/6 hover:bg-white/12 border-white/12 text-white"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Screen Hero (Fits cleanly with NO long scroll) */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 gap-8 sm:gap-10">
        <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Clean Editorial Headline + Dominant Gold CTA */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-start">
            <h1
              className="font-head font-extrabold text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.06] tracking-tight"
              style={{ textWrap: "balance" }}
            >
              {tr("Hagaha Kulliyadda")}
              <span
                className={`block mt-1.5 text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold ${
                  darkMode ? "text-[#F5C542]" : "text-[#B45309]"
                }`}
              >
                Hel Kulliyadda Kugu Habboon
              </span>
            </h1>

            <p
              className={`text-[15px] sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Kaga jawaab 25 ilaa 30 su’aalood oo gaagaaban si aad si daacad ah ugu ogaato 3-da kulliyadood ee kugu habboon.
            </p>

            <div
              className={`flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium ${
                darkMode ? "text-slate-400" : "text-slate-500"
              }`}
            >
              <span>8 daqiiqo</span>
              <span aria-hidden="true">·</span>
              <span>14 kulliyadood</span>
              <span aria-hidden="true">·</span>
              <span>Af-Soomaali bilaash</span>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[52px] px-7 rounded-xl bg-[#F5C542] hover:bg-[#FFD86B] active:scale-[0.985] text-[#071029] font-head font-extrabold text-[15px] inline-flex items-center justify-center gap-2.5 shadow-[0_10px_28px_rgba(245,197,66,0.28)] cursor-pointer transition-all whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-[#071029]" />
                <span>{savedResult ? "Dib u qaado Quiz" : "Bilow Imtixaanka"}</span>
              </button>

              <button
                type="button"
                onClick={onExploreFaculties}
                className={`min-h-[52px] px-5 rounded-xl border font-head font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
                  darkMode
                    ? "border-white/15 bg-white/5 hover:bg-white/10 text-white"
                    : "border-slate-300 bg-white hover:bg-slate-50 text-slate-900"
                }`}
              >
                <Compass className="w-4 h-4 text-[#D9A126] dark:text-[#F5C542]" />
                <span>14 Kulliyadood</span>
              </button>
            </div>
          </div>

          {/* Right: Real Live Card (Either student's real latest result OR interactive 6-faculty deck) */}
          <div className="lg:col-span-6">
            {savedResult ? (
              <div
                className={`rounded-2xl p-5 sm:p-6 border ${
                  darkMode
                    ? "bg-[#0D1A3D]/90 border-white/12"
                    : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-current/10">
                  <div>
                    <h2 className="font-head font-bold text-base">
                      Natiijadaadii Ugu Dambeysay
                    </h2>
                    <p
                      className={`text-xs mt-0.5 ${
                        darkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Ku keydsan qalabkaaga keliya
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onStartQuiz}
                    className={`min-h-[36px] px-3 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      darkMode
                        ? "border-white/15 hover:bg-white/8 text-[#F5C542]"
                        : "border-slate-200 hover:bg-slate-50 text-[#162B6E]"
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Cusub</span>
                  </button>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row items-center gap-5">
                  <ProgressRing
                    percent={savedResult.topPercent}
                    color="#F5C542"
                    track={darkMode ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)"}
                    size={112}
                    stroke={9}
                    gradientId="home-saved-ring"
                  >
                    <div className="text-center">
                      <div className="font-head font-extrabold text-2xl leading-none tabular-nums">
                        {savedResult.topPercent}%
                      </div>
                      <div className="text-[11px] opacity-65 mt-0.5">Top #1</div>
                    </div>
                  </ProgressRing>

                  <div className="flex-1 w-full space-y-3">
                    {savedResult.items.map((item, idx) => (
                      <button
                        key={item.fac.id}
                        type="button"
                        onClick={() => setPeekFaculty(item.fac)}
                        className="w-full text-start space-y-1 group cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-semibold truncate group-hover:text-[#D9A126] dark:group-hover:text-[#F5C542] transition-colors">
                            {idx + 1}. {plainFacultyName(tx(item.fac.name))}
                          </span>
                          <span className="font-bold tabular-nums shrink-0 text-[#D9A126] dark:text-[#F5C542]">
                            {item.percent}%
                          </span>
                        </div>
                        <div
                          className={`h-2 rounded-full overflow-hidden ${
                            darkMode ? "bg-white/10" : "bg-slate-200"
                          }`}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.percent}%`,
                              background:
                                idx === 0
                                  ? "#F5C542"
                                  : idx === 1
                                    ? "#3B82F6"
                                    : "#10B981",
                            }}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`rounded-2xl p-5 border ${
                  darkMode
                    ? "bg-[#0D1A3D]/85 border-white/12"
                    : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="font-head font-bold text-sm sm:text-base">
                    Kulliyadaha ugu caansan
                  </h2>
                  <button
                    type="button"
                    onClick={onExploreFaculties}
                    className={`text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:underline ${
                      darkMode ? "text-[#F5C542]" : "text-[#162B6E]"
                    }`}
                  >
                    <span>Dhammaan 14</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {previewFaculties.map((f) => {
                    const hex = argbToHex(f.color);
                    const dark = darkenHex(hex, 0.35);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setPeekFaculty(f)}
                        className={`group rounded-xl p-3 border text-start flex flex-col items-start gap-2.5 cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${
                          darkMode
                            ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/10"
                            : "bg-slate-50 hover:bg-slate-100 border-slate-200/80"
                        }`}
                      >
                        <span
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${hex} 0%, ${dark} 100%)`,
                          }}
                        >
                          <FacultyIcon faculty={f} size={19} />
                        </span>
                        <div className="min-w-0 w-full">
                          <div className="font-head font-bold text-[12.5px] leading-snug line-clamp-2">
                            {plainFacultyName(tx(f.name))}
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 tabular-nums ${
                              darkMode ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            {f.depts.length} waaxood
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Clean 4-Card Phase Launcher Strip */}
        <section
          aria-label="Qaybaha app-ka"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <button
            type="button"
            onClick={onStartQuiz}
            className={`lift rounded-xl p-4 border text-start flex flex-col gap-2 cursor-pointer ${
              darkMode
                ? "bg-[#0D1A3D]/80 border-white/10 hover:border-[#F5C542]/45"
                : "bg-white border-slate-200 hover:border-amber-400 shadow-xs"
            }`}
          >
            <Globe className="w-5 h-5 text-[#D9A126] dark:text-[#F5C542]" />
            <div>
              <div className="font-head font-bold text-sm leading-snug">
                Af-Soomaali Bilaash
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Bilow imtixaanka
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onExploreFaculties}
            className={`lift rounded-xl p-4 border text-start flex flex-col gap-2 cursor-pointer ${
              darkMode
                ? "bg-[#0D1A3D]/80 border-white/10 hover:border-[#F5C542]/45"
                : "bg-white border-slate-200 hover:border-amber-400 shadow-xs"
            }`}
          >
            <GraduationCap className="w-5 h-5 text-[#D9A126] dark:text-[#F5C542]" />
            <div>
              <div className="font-head font-bold text-sm leading-snug">
                14 Kulliyadood
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Raadi oo sahami
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenCompare()}
            className={`lift rounded-xl p-4 border text-start flex flex-col gap-2 cursor-pointer ${
              darkMode
                ? "bg-[#0D1A3D]/80 border-white/10 hover:border-[#F5C542]/45"
                : "bg-white border-slate-200 hover:border-amber-400 shadow-xs"
            }`}
          >
            <ArrowLeftRight className="w-5 h-5 text-[#D9A126] dark:text-[#F5C542]" />
            <div>
              <div className="font-head font-bold text-sm leading-snug">
                Isbarbardhig
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Barbardhig kulliyadaha
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenReviews}
            className={`lift rounded-xl p-4 border text-start flex flex-col gap-2 cursor-pointer ${
              darkMode
                ? "bg-[#0D1A3D]/80 border-white/10 hover:border-[#F5C542]/45"
                : "bg-white border-slate-200 hover:border-amber-400 shadow-xs"
            }`}
          >
            <MessageSquareText className="w-5 h-5 text-[#D9A126] dark:text-[#F5C542]" />
            <div>
              <div className="font-head font-bold text-sm leading-snug">
                Fikirrada Ardayda
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Akhri khibradaha
              </div>
            </div>
          </button>
        </section>
      </main>

      {/* Faculty Quick-Peek Modal */}
      {peekFaculty && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setPeekFaculty(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl border animate-rise ${
              darkMode
                ? "bg-[#0D1A3D] border-white/15 text-white"
                : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div
              className="p-5 text-white flex items-center justify-between gap-3"
              style={{
                background: `linear-gradient(135deg, ${argbToHex(peekFaculty.color)} 0%, ${darkenHex(argbToHex(peekFaculty.color), 0.45)} 100%)`,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                  <FacultyIcon faculty={peekFaculty} size={24} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-head font-extrabold text-lg leading-snug line-clamp-2">
                    {plainFacultyName(tx(peekFaculty.name))}
                  </h3>
                  <p className="text-xs text-white/80 truncate">{peekFaculty.en}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPeekFaculty(null)}
                aria-label="Xir"
                className="p-2 rounded-xl bg-black/25 hover:bg-black/40 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm leading-relaxed opacity-85">{tx(peekFaculty.desc)}</p>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#D9A126] dark:text-[#F5C542] mb-1.5">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>{tr("Waaxaha")}</span>
                </div>
                <p className="text-xs sm:text-sm opacity-90">{peekFaculty.depts.join(" · ")}</p>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#D9A126] dark:text-[#F5C542] mb-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{tr("Shaqooyinka laga helo")}</span>
                </div>
                <p className="text-xs sm:text-sm opacity-85">{txl(peekFaculty.jobs).join(" · ")}</p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPeekFaculty(null);
                    onStartQuiz();
                  }}
                  className="flex-1 min-h-[44px] rounded-xl bg-[#F5C542] hover:bg-[#FFD86B] text-[#071029] font-head font-extrabold text-sm cursor-pointer transition-colors"
                >
                  Bilow Imtixaanka
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const fid = peekFaculty.id;
                    setPeekFaculty(null);
                    onOpenCompare(fid);
                  }}
                  className={`min-h-[44px] px-4 rounded-xl border font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    darkMode
                      ? "border-white/15 bg-white/8 hover:bg-white/14 text-white"
                      : "border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-900"
                  }`}
                >
                  <ArrowLeftRight className="w-4 h-4 text-[#D9A126] dark:text-[#F5C542]" />
                  <span>Isbarbardhig</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
