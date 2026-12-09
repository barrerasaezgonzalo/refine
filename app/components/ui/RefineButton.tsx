import { usePrompt } from "@/app/context/PromptContext";
import type { RefineButtonProps } from "@/app/types";

export function RefineButton({
  disabled = false,
  label = "Refinar Prompt",
  onClick,
  variant = "primary",
  prompt = "",
}: RefineButtonProps) {
  const { setCurrentView, setOriginalPrompt, guidedQuestions } = usePrompt();
  const variants = {
    primary: "bg-orange-400 text-white hover:bg-orange-500",
    secondary:
      "bg-transparent border border-white/20 text-neutral-300 hover:bg-white/5 hover:border-white/40",
  };
  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    setOriginalPrompt(prompt);
    setCurrentView(guidedQuestions ? "question" : "response");
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      disabled={disabled}
      className={`w-full mt-4 rounded px-4 py-4 text-xl cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant]}`}
    >
      {label}
    </button>
  );
}
