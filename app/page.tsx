"use client";
import Header from "./components/ui/Header";
import { usePrompt } from "./context/PromptContext";
import PromptBuilder from "./components/prompts/PromptBuilder";
import { AIQuestions } from "./components/prompts/AIQuestions";
import { PromptResponse } from "./components/prompts/PromptResponse";
import { useAuth } from "./hooks/useAuth";
import { Dock } from "./components/ui/Dock";

export default function AppContainer() {
  const { currentView } = usePrompt();
  const { user } = useAuth();
  if (!user) {
    return null;
  }
  return (<>
    <div className="group fixed left-0 top-1/2 z-50 -translate-y-1/2">
        <Dock />
      </div>
    <div className="flex justify-center h-full flex-1 bg-neutral-900 text-neutral-200 font-mono">
      <div className="bg-neutral-800 rounded-2xl border border-white/20 w-[1820px] my-4">
        <Header />
        {currentView === "builder" && <PromptBuilder />}
        {currentView === "question" && <AIQuestions />}
        {currentView === "response" && <PromptResponse />}
      </div>
    </div></>
  );
}
