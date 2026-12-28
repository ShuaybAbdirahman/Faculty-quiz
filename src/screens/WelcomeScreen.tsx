import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Briefcase,
  GitBranch,
  Play,
  Search,
  X,
} from "lucide-react";
import {
  clusterFaculties,
  clusterNames,
  clusterOrder,
  faculties,
  type Faculty,
} from "../data/quizData";
import { useApp } from "../context/AppContext";
import { argbToHex, darkenHex, plainFacultyName } from "../lib/i18n";
import { FacultyIcon } from "../components/ModernUI";

export function WelcomeScreen({
  onBackHome,
  onStart,
  onOpenCompare,
}: {
  onBackHome: () => void;
  onStart: () => void;
  onOpenCompare: (facultyId?: string) => void;
}) {
  const { darkMode, rtl, tr, tx, txl } = useApp();
  const [query, setQuery] = useState("");
  const [cluster, setCluster] = useState<string>("all");
  const [peekFaculty, setPeekFaculty] = useState<Faculty | null>(null);

  const filtered = useMemo(() => {
    const allowedIds =
      cluster === "all" ? null : new Set(clusterFaculties[cluster] ?? []);
    const q = query.trim().toLowerCase();
    return faculties.filter((f) => {
      if (allowedIds && !allowedIds.has(f.id)) return false;
      if (!q) return true;
      const haystack = [
        tx(f.name),
        f.en,
        f.short,
        ...f.depts,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [cluster, query, tx]);

  return (
    <div
      className={`min-h-screen flex flex-col pb-24 sm:pb-28 ${
        darkMode ? "bg-[#050C1F] text-white" : "bg-[#F4F7FC] text-[#0B1739]"
      }`}
    >
      {/* Clean Dedicated Phase Header */}
      <header
        className={`border-b sticky top-0 z-20 sm:backdrop-blur-md ${
          darkMode
            ? "bg-[#071029]/92 border-white/10"
            : "bg-white/92 border-slate-200"
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Ku noqo Hoyga"
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border cursor-pointer transition-colors shrink-0 ${
                darkMode
                  ? "bg-white/5 hover:bg-white/10 border-white/12 text-white"
                  : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-900"
              }`}
            >
              {rtl ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
            </button>
            <h1 className="font-head font-extrabold text-lg sm:text-xl tracking-tight truncate">
              14 Kulliyadood
            </h1>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="min-h-[40px] px-4 rounded-xl bg-[#F5C542] hover:bg-[#FFD86B] text-[#071029] font-head font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 fill-[#071029]" />
            <span>Bilow Quiz</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Search + Category Filter Controls */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className={`w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                darkMode ? "text-slate-400" : "text-slate-500"
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Raadi kulliyad ama waax (tusaale: Engineering, Medicine, Law)..."
              aria-label="Raadi kulliyad"
              className={`w-full min-h-[46px] ps-10 pe-4 rounded-xl border text-sm outline-none transition-colors ${
                darkMode
                  ? "bg-[#0D1A3D] border-white/12 text-white placeholder:text-slate-400 focus:border-[#F5C542]"
                  : "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#162B6E]"
              }`}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setCluster("all")}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                cluster === "all"
                  ? darkMode
                    ? "bg-[#F5C542] text-[#071029]"
                    : "bg-[#0B1739] text-white"
                  : darkMode
                    ? "bg-white/6 hover:bg-white/12 text-slate-200"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              Dhammaan ({faculties.length})
            </button>
            {clusterOrder.map((key) => {
              const active = cluster === key;
              const shortLabel = clusterNames[key]?.split(",")[0] ?? key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCluster(key)}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? darkMode
                        ? "bg-[#F5C542] text-[#071029]"
                        : "bg-[#0B1739] text-white"
                      : darkMode
                        ? "bg-white/6 hover:bg-white/12 text-slate-200"
                        : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Faculties Grid */}
        {filtered.length === 0 ? (
          <div
            className={`rounded-2xl p-10 text-center border ${
              darkMode ? "bg-[#0D1A3D] border-white/10 text-slate-300" : "bg-white border-slate-200 text-slate-600"
            }`}
          >
            <p className="text-sm font-semibold">
              Ma jirto kulliyad u dhiganta raadintaada.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCluster("all");
              }}
              className="mt-3 text-xs font-bold text-[#D9A126] dark:text-[#F5C542] hover:underline cursor-pointer"
            >
              Muuji dhammaan 14 kulliyadood
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filtered.map((f) => {
              const hex = argbToHex(f.color);
              const dark = darkenHex(hex, 0.42);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPeekFaculty(f)}
                  className={`group text-start rounded-2xl p-4 border flex items-center gap-3.5 cursor-pointer transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.985] ${
                    darkMode
                      ? "bg-[#0D1A3D] border-white/10 hover:border-[#F5C542]/45"
                      : "bg-white border-slate-200 hover:border-[#162B6E]/40 shadow-xs"
                  }`}
                >
                  <span
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${hex} 0%, ${dark} 100%)`,
                    }}
                  >
                    <FacultyIcon faculty={f} size={24} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-head font-bold text-sm leading-snug line-clamp-1">
                      {plainFacultyName(tx(f.name))}
                    </h2>
                    <p
                      className={`text-xs truncate mt-0.5 ${
                        darkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      {f.en} · {f.depts.length} waaxood
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* Faculty Detail Modal */}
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

              {txl(peekFaculty.tips).length > 0 && (
                <div
                  className={`rounded-xl p-3.5 border text-xs leading-relaxed ${
                    darkMode
                      ? "bg-[#F5C542]/10 border-[#F5C542]/28 text-[#FFE599]"
                      : "bg-amber-50 border-amber-200 text-amber-950"
                  }`}
                >
                  <strong className="block mb-1">{tr("Talooyin")}:</strong>
                  <span>{txl(peekFaculty.tips)[0]}</span>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPeekFaculty(null);
                    onStart();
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
