"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

import { FormFields, HistoryItem, INITIAL_FORM } from "@/app/types";
import { supabase } from "@/app/lib/supabaseClient";

export type HomeView = "builder" | "question" | "response";
export type Operation = "generate_questions" | "refine";

export interface AIQuestion {
  id: string;
  question: string;
  example: string;
  answer: string;
}

interface PromptContextType {
  currentView: HomeView;
  setCurrentView: (view: HomeView) => void;

  form: FormFields;
  setForm: Dispatch<SetStateAction<FormFields>>;

  guidedQuestions: boolean;
  setGuidedQuestions: Dispatch<SetStateAction<boolean>>;

  questions: AIQuestion[];
  setQuestions: Dispatch<SetStateAction<AIQuestion[]>>;

  originalPrompt: string;
  setOriginalPrompt: (prompt: string) => void;

  refinedPrompt: string;
  setRefinedPrompt: (prompt: string) => void;

  improvements: string[];
  setImprovements: Dispatch<SetStateAction<string[]>>;

  refinePrompt: (operation: Operation) => Promise<void>;
  loading: boolean;
  error: string;

  handleRefine: () => Promise<void>;
  preview: string;
  updateField: (field: keyof FormFields, value: string) => void;
  progress: number;
  progressMessage: string;
  setError: Dispatch<SetStateAction<string>>;
  history: HistoryItem[];
  loadHistory: () => Promise<void>;
}

const PromptContext = createContext<PromptContextType | undefined>(undefined);

export function PromptProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<HomeView>("builder");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [form, setForm] = useState<FormFields>(INITIAL_FORM);
  const [guidedQuestions, setGuidedQuestions] = useState(false);
  const [questions, setQuestions] = useState<AIQuestion[]>([]);

  const [originalPrompt, setOriginalPrompt] = useState("");
  const [refinedPrompt, setRefinedPrompt] = useState("");
  const [improvements, setImprovements] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const preview = [
    form.idea.trim(),
    form.role.trim() && `Rol: ${form.role.trim()}`,
    form.context.trim() && `Contexto: ${form.context.trim()}`,
    form.objective.trim() && `Objetivo: ${form.objective.trim()}`,
    form.format.trim() && `Formato y tono: ${form.format.trim()}`,
    form.restrictions.trim() && `Restricciones: ${form.restrictions.trim()}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const updateField = (field: keyof FormFields, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const progress =
    (form.idea.trim() ? 40 : 0) +
    (form.role.trim() ? 10 : 0) +
    (form.context.trim() ? 15 : 0) +
    (form.objective.trim() ? 15 : 0) +
    (form.format.trim() ? 10 : 0) +
    (form.restrictions.trim() ? 10 : 0);

  const progressMessage =
    progress === 0
      ? "Comienza escribiendo tu idea inicial."
      : progress < 40
        ? "Dale forma a tu idea."
        : progress < 70
          ? "¡Buen comienzo! Puedes agregar más contexto."
          : progress < 100
            ? "Tu prompt está tomando forma."
            : "¡Tienes un prompt con buen contexto!";

  const refinePrompt = async (operation: Operation) => {
    if (/\[[^\]]*\]/.test(form.idea)) {
      setError("Debes completar todos los campos entre corchetes [ ].");
      return;
    }

    setLoading(true);
    setError("");

    if (operation === "refine") {
      setImprovements([]);
    }

    try {
      const response = await fetch("/api/refine", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          operation,
          form,
          ...(operation === "refine" && {
            questions: questions.map(({ id, question, answer }) => ({
              id,
              question,
              answer,
            })),
          }),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "No se pudo procesar el prompt.");
      }

      const result = data.result || "";

      setRefinedPrompt(result);

      setImprovements(
        Array.isArray(data.improvements) ? data.improvements : [],
      );

      if (operation === "refine") {
        try {
          const {
            data: { user },
            error: authError,
          } = await supabase.auth.getUser();

          if (authError) throw authError;
          if (!user) throw new Error("Usuario no autenticado.");

          const { error: saveError } = await supabase
            .from("prompt_history")
            .insert({
              user_id: user.id,
              idea: preview,
              improved: result,
            });

          if (saveError) throw saveError;
        } catch (saveError) {
          console.error("Error guardando historial:", saveError);
        }

        setCurrentView("response");
      } else {
        setQuestions(
          Array.isArray(data.questions)
            ? data.questions.map(
                (item: { id: string; question: string; example: string }) => ({
                  ...item,
                  answer: "",
                }),
              )
            : [],
        );

        setCurrentView("question");
      }
    } catch {
      setError("No se pudo mejorar el prompt. Inténtalo nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = async () => {
    setOriginalPrompt(preview);

    await refinePrompt(guidedQuestions ? "generate_questions" : "refine");
  };

  const loadHistory = async () => {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setHistory([]);
      return;
    }

    const { data, error } = await supabase
      .from("prompt_history")
      .select("id, idea, improved, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      console.error("Error cargando historial:", error);
      return;
    }

    setHistory(
      (data ?? []).map((item) => ({
        id: item.id,
        idea: item.idea,
        improved: item.improved,
        createdAt: item.created_at,
      })),
    );
  };

  return (
    <PromptContext.Provider
      value={{
        currentView,
        setCurrentView,
        form,
        setForm,
        guidedQuestions,
        setGuidedQuestions,
        questions,
        setQuestions,
        originalPrompt,
        setOriginalPrompt,
        refinedPrompt,
        setRefinedPrompt,
        improvements,
        setImprovements,
        refinePrompt,
        loading,
        error,
        handleRefine,
        preview,
        updateField,
        progress,
        progressMessage,
        setError,
        history,
        loadHistory,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
}

export function usePrompt() {
  const context = useContext(PromptContext);

  if (!context) {
    throw new Error("usePrompt debe utilizarse dentro de PromptProvider");
  }

  return context;
}
