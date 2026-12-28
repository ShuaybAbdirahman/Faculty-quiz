import React, { Suspense, useEffect, useState } from "react";
import { saveLastQuizSummary } from "./lib/lastQuizResult";
import { AppProvider, useApp } from "./context/AppContext";
import { HomeScreen } from "./screens/HomeScreen";
import { BottomNavBar, type MainNavTab } from "./components/BottomNavBar";
import type { QuizOutcome } from "./screens/QuizScreen";

// Secondary screens are lazy-loaded so the initial landing bundle stays fast.
const WelcomeScreen = React.lazy(() =>
  import("./screens/WelcomeScreen").then((m) => ({ default: m.WelcomeScreen }))
);
const FounderIntroScreen = React.lazy(() =>
  import("./screens/FounderIntroScreen").then((m) => ({ default: m.FounderIntroScreen }))
);
const QuizScreen = React.lazy(() =>
  import("./screens/QuizScreen").then((m) => ({ default: m.QuizScreen }))
);
const ResultScreen = React.lazy(() =>
  import("./screens/ResultScreen").then((m) => ({ default: m.ResultScreen }))
);
const CompareScreen = React.lazy(() =>
  import("./screens/CompareScreen").then((m) => ({ default: m.CompareScreen }))
);
const SettingsScreen = React.lazy(() =>
  import("./screens/SettingsScreen").then((m) => ({ default: m.SettingsScreen }))
);
const ReviewsScreen = React.lazy(() =>
  import("./screens/ReviewsScreen").then((m) => ({ default: m.ReviewsScreen }))
);

type Route =
  | { name: "home" }
  | { name: "faculty_home" }
  | { name: "founder"; after: "quiz" | "back" }
  | { name: "quiz" }
  | { name: "result"; outcome: QuizOutcome }
  | { name: "compare"; outcome?: QuizOutcome; initialAId?: string }
  | { name: "settings" }
  | { name: "reviews" };

function initialStack(): Route[] {
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    if (params.get("autostart") === "1") {
      return [{ name: "home" }, { name: "quiz" }];
    }
  }
  return [{ name: "home" }];
}

function AppShell() {
  const { darkMode, animationsOn, founderIntroSeen } = useApp();
  const [stack, setStack] = useState<Route[]>(initialStack);

  const current = stack[stack.length - 1];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [current]);

  const push = (r: Route) => setStack((s) => [...s, r]);
  const pop = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const replace = (r: Route) => setStack((s) => [...s.slice(0, -1), r]);
  const resetToHome = () => setStack([{ name: "home" }]);

  const handleStartQuiz = () => {
    if (founderIntroSeen) push({ name: "quiz" });
    else push({ name: "founder", after: "quiz" });
  };

  const handleSelectMainTab = (tab: MainNavTab) => {
    switch (tab) {
      case "home":
        setStack([{ name: "home" }]);
        break;
      case "faculty_home":
        setStack([{ name: "home" }, { name: "faculty_home" }]);
        break;
      case "quiz":
        handleStartQuiz();
        break;
      case "settings":
        setStack([{ name: "home" }, { name: "settings" }]);
        break;
    }
  };

  const mainNavTab: MainNavTab | null =
    current.name === "home" ||
    current.name === "faculty_home" ||
    current.name === "settings"
      ? current.name
      : null;

  let screen: React.ReactNode = null;
  switch (current.name) {
    case "home":
      screen = (
        <HomeScreen
          onStartQuiz={handleStartQuiz}
          onExploreFaculties={() => push({ name: "faculty_home" })}
          onOpenCompare={(facultyId) => push({ name: "compare", initialAId: facultyId })}
          onOpenSettings={() => push({ name: "settings" })}
          onOpenReviews={() => push({ name: "reviews" })}
        />
      );
      break;
    case "faculty_home":
      screen = (
        <WelcomeScreen
          onBackHome={resetToHome}
          onStart={handleStartQuiz}
          onOpenCompare={(facultyId) => push({ name: "compare", initialAId: facultyId })}
        />
      );
      break;
    case "founder":
      screen = (
        <FounderIntroScreen
          onContinue={() => {
            if (current.after === "quiz") replace({ name: "quiz" });
            else pop();
          }}
        />
      );
      break;
    case "quiz":
      screen = (
        <QuizScreen
          onBackHome={pop}
          onComplete={(outcome) => {
            saveLastQuizSummary(outcome);
            replace({ name: "result", outcome });
          }}
        />
      );
      break;
    case "result":
      screen = (
        <ResultScreen
          matches={current.outcome.matches}
          answered={current.outcome.answered}
          planLen={current.outcome.planLen}
          profile={current.outcome.profile}
          onCompare={() => push({ name: "compare", outcome: current.outcome })}
          onRestart={resetToHome}
        />
      );
      break;
    case "compare":
      screen = (
        <CompareScreen
          matches={current.outcome?.matches ?? []}
          initialAId={current.initialAId}
          onBack={pop}
        />
      );
      break;
    case "settings":
      screen = (
        <SettingsScreen
          onBack={pop}
          onOpenFounderIntro={() => push({ name: "founder", after: "back" })}
          onOpenReviews={() => push({ name: "reviews" })}
          onLangChanged={resetToHome}
        />
      );
      break;
    case "reviews":
      screen = <ReviewsScreen onBack={pop} />;
      break;
  }

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-200 ${!animationsOn ? "no-anim" : ""} ${
        darkMode ? "bg-[#050C1F] text-[#EEF3FF]" : "bg-[#F4F7FC] text-[#081A33]"
      }`}
    >
      <Suspense
        fallback={
          <div className="min-h-screen flex flex-col items-center justify-center px-6" aria-label="Loading">
            <div className="w-full max-w-md space-y-3 animate-pulse">
              <div className="h-4 w-40 rounded-full bg-current opacity-15 mx-auto" />
              <div className="h-8 w-72 max-w-full rounded-2xl bg-current opacity-15 mx-auto" />
              <div className="h-40 w-full rounded-3xl bg-current opacity-10" />
              <div className="h-12 w-full rounded-2xl bg-current opacity-15" />
            </div>
          </div>
        }
      >
        {screen}
      </Suspense>
      {mainNavTab && <BottomNavBar activeTab={mainNavTab} onSelect={handleSelectMainTab} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
