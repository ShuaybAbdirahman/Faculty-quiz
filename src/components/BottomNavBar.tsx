import React from "react";
import { Compass, Home, Play, Settings } from "lucide-react";
import { useApp } from "../context/AppContext";

export type MainNavTab = "home" | "faculty_home" | "quiz" | "settings";

interface NavItem {
  id: MainNavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Hoyga", icon: Home },
  { id: "faculty_home", label: "Kulliyadaha", icon: Compass },
  { id: "quiz", label: "Quiz", icon: Play },
  { id: "settings", label: "Dejinta", icon: Settings },
];

export function BottomNavBar({
  activeTab,
  onSelect,
}: {
  activeTab: MainNavTab;
  onSelect: (tab: MainNavTab) => void;
}) {
  const { darkMode, tr } = useApp();

  return (
    <nav
      aria-label="Hagaha Waaweyn"
      className="fixed bottom-0 inset-x-0 sm:bottom-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[min(460px,92vw)] z-40 pointer-events-none"
    >
      <div
        className={`pointer-events-auto grid grid-cols-4 gap-1 px-2 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] sm:py-2 sm:rounded-2xl sm:backdrop-blur-md border-t sm:border transition-colors ${
          darkMode
            ? "bg-[#071029]/[0.96] sm:bg-[#0B1739]/92 border-[#F5C542]/20 shadow-[0_-4px_20px_rgba(0,0,0,0.45)] sm:shadow-[0_16px_38px_rgba(0,0,0,0.5)]"
            : "bg-white/[0.97] sm:bg-white/95 border-slate-200/90 shadow-[0_-4px_14px_rgba(15,23,42,0.08)] sm:shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isQuiz = item.id === "quiz";
          const displayLabel =
            item.id === "faculty_home"
              ? tr("Kulliyadaha")
              : item.id === "settings"
                ? tr("Dejinta")
                : item.id === "home"
                  ? "Hoyga"
                  : "Quiz";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative min-h-[46px] sm:min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-1 px-1 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] ${
                isActive
                  ? darkMode
                    ? "bg-[#F5C542] text-[#071029]"
                    : "bg-[#0B1B46] text-[#F5C542]"
                  : isQuiz
                    ? darkMode
                      ? "bg-[#F5C542]/12 text-[#F5C542] border border-[#F5C542]/30 hover:bg-[#F5C542]/20"
                      : "bg-[#FFF7DC] text-[#8A6100] border border-[#E5B832]/40 hover:bg-[#FCEFB8]"
                    : darkMode
                      ? "text-slate-300 hover:bg-white/8 hover:text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon className={`w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 ${isActive || isQuiz ? "" : "opacity-85"}`} />
              <span
                className={`text-[11px] leading-none tracking-tight whitespace-nowrap truncate max-w-full ${
                  isActive || isQuiz ? "font-extrabold" : "font-semibold"
                }`}
              >
                {displayLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
