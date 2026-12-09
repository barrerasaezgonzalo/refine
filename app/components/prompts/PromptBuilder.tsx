"use client";

import { useState } from "react";
import { INITIAL_FORM } from "@/app/types";
import { usePrompt } from "@/app/context/PromptContext";
import { ConfirmModal } from "../ui/ConfirmModal";
import { RefineButton } from "../ui/RefineButton";
import PromptPreview from "./PromptPreview";
import PromptFields from "./PromptFields";
import { Footer } from "../ui/Footer";
import { GuidedQuestions } from "./GuidedQuestions";
import { Bot } from "lucide-react";
import { Toast } from "../ui/Toast";

export default function PromptBuilder() {
  const {
    form,
    setForm,
    guidedQuestions,
    setGuidedQuestions,
    handleRefine,
    loading,
    error,
    updateField,
    progress,
    progressMessage,
    preview,
    setError,
  } = usePrompt();

  const [showCleanModal, setShowCleanModal] = useState(false);
  const handleClean = () => {
    setForm(INITIAL_FORM);
    setGuidedQuestions(false);
    setShowCleanModal(false);
  };

  return (
    <div className="mx-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
      <PromptFields
        idea={form.idea}
        role={form.role}
        context={form.context}
        objective={form.objective}
        format={form.format}
        restrictions={form.restrictions}
        onChange={updateField}
        onClean={() => setShowCleanModal(true)}
        canClean={Object.values(form).some((value) => value.trim() !== "")}
        progress={progress}
        message={progressMessage}
      />
      <div className="flex flex-col gap-4">
        <PromptPreview
          preview={preview}
          placeholder="Aquí aparecerá la vista previa de tu prompt mejorado..."
          icon={Bot}
        />
        <GuidedQuestions
          guidedQuestions={guidedQuestions}
          setGuidedQuestions={setGuidedQuestions}
        />
        <Footer />
        <div className="-mt-3 flex">
          <RefineButton
            disabled={!form.idea.trim() || loading}
            label={loading ? "Procesando..." : "Refinar Prompt"}
            onClick={handleRefine}
          />
        </div>
      </div>
      <ConfirmModal
        isOpen={showCleanModal}
        title="¿Limpiar formulario?"
        description="Se borrarán todos los campos y perderás el contenido ingresado."
        confirmText="Sí, limpiar"
        cancelText="Cancelar"
        onConfirm={handleClean}
        onClose={() => setShowCleanModal(false)}
      />
      {error && (
        <Toast message={error} variant="error" onClose={() => setError("")} />
      )}
    </div>
  );
}
