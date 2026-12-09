import { PencilSparkles } from "lucide-react";
import { RefineButton } from "../ui/RefineButton";
import { usePrompt } from "@/app/context/PromptContext";
import { Footer } from "../ui/Footer";
import PromptPreview from "./PromptPreview";
import { OriginalPrompt } from "./OriginalPrompt";
import { Toast } from "../ui/Toast";
import { ImprovementsList } from "./ImprovementsList";

export function AIQuestions() {
  const {
    setCurrentView,
    originalPrompt,
    questions,
    setQuestions,
    refinedPrompt,
    improvements,
    refinePrompt,
    loading,
    error,
    setError,
  } = usePrompt();

  return (
    <div className="mx-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
      <div className="flex flex-col gap-4">
        <OriginalPrompt value={originalPrompt} />
        <div className="flex flex-col text-left justify-between">
          <label className="pl-1 mb-4 text-sm">
            Afinemos tu prompt (opcional),
            <span className="text-neutral-400 text-sm pl-1 ">
              Puedes responder o continuar sin respuestas.
            </span>
          </label>
          <div className="space-y-4 flex flex-col">
            {questions.map((item) => (
              <div key={item.id} className="flex flex-col gap-1">
                <label className="text-sm text-neutral-400">
                  {item.question}
                </label>

                <input
                  type="text"
                  value={item.answer}
                  onChange={(e) =>
                    setQuestions((prev) =>
                      prev.map((question) =>
                        question.id === item.id
                          ? { ...question, answer: e.target.value }
                          : question,
                      ),
                    )
                  }
                  placeholder={item.example}
                  className="w-full bg-neutral-950 text-neutral-300 text-xs placeholder:text-neutral-500 rounded border border-white/20 outline-none p-2"
                />
              </div>
            ))}
            <Footer />
            <div className="flex items-center gap-4 mt-4">
              <RefineButton
                disabled={loading}
                label={loading ? "Procesando..." : "Refinar Prompt"}
                onClick={() => refinePrompt("refine")}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <PromptPreview
          preview={refinedPrompt}
          title="Tu prompt refinado"
          readOnly={true}
          icon={PencilSparkles}
        />
        <ImprovementsList improvements={improvements} />
        <div className="-mt-3 flex">
          <RefineButton
            variant="secondary"
            label="Comenzar de nuevo"
            onClick={() => setCurrentView("builder")}
          />
        </div>
      </div>
      <Toast onClose={() => setError("")} message={error} variant="error" />
    </div>
  );
}
