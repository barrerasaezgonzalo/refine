import { CheckSquare, Square } from "lucide-react";
import type { GuidedQuestionsProps } from "@/app/types";

export function GuidedQuestions({
  guidedQuestions,
  setGuidedQuestions,
}: GuidedQuestionsProps) {
  return (
    <div>
      <label className="flex items-start  gap-2 cursor-pointer">
        <button
          type="button"
          onClick={() => setGuidedQuestions((prev) => !prev)}
          className="flex items-center justify-center cursor-pointer pt-1"
          aria-label="Activar o desactivar preguntas guiadas"
          aria-pressed={guidedQuestions}
        >
          {guidedQuestions ? (
            <CheckSquare size={18} className="text-orange-400" />
          ) : (
            <Square size={18} className="text-neutral-500" />
          )}
        </button>

        <div className="flex flex-col gap-2 items-start">
          <span className="text-sm font-medium text-neutral-500 text-left">
            Quiero responder preguntas de la IA, se me hará algunas preguntas
            para comprender mejor mi idea y construir un prompt más preciso.
          </span>
        </div>
      </label>
    </div>
  );
}
