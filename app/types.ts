import { LucideIcon } from "lucide-react";
import { Dispatch, ReactNode, SetStateAction } from "react";

export type ConfirmModalProps = {
  isOpen: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onClose: () => void;
  showCancel?: boolean;
};
export type TooltipProps = {
  children: React.ReactNode;
  text: string;
};

export type FormFields = {
  idea: string;
  role: string;
  context: string;
  objective: string;
  format: string;
  restrictions: string;
};

export const INITIAL_FORM: FormFields = {
  idea: "",
  role: "",
  context: "",
  objective: "",
  format: "",
  restrictions: "",
};

export type PromptFieldsProps = {
  progress: number;
  message: string;
  idea: string;
  role: string;
  context: string;
  objective: string;
  format: string;
  restrictions: string;
  onChange: (
    field:
      "idea" | "role" | "context" | "objective" | "format" | "restrictions",
    value: string,
  ) => void;
  onClean: () => void;
  canClean: boolean;
};

export interface PromptPreviewProps {
  preview: string;
  title?: string;
  readOnly?: boolean;
  rows?: number;
  placeholder?: string;
  icon?: LucideIcon;
}

export type PromptProgressProps = {
  progress: number;
  message: string;
};

export type BaseModalProps = {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: string;
};

export type AssistanceModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type Operation = "generate_questions" | "refine";

export interface PromptRequest {
  operation: Operation;
  form: FormFields;
  questions?: {
    id: string;
    question: string;
    answer: string;
  }[];
}

export interface GuidedQuestionsProps {
  guidedQuestions: boolean;
  setGuidedQuestions: Dispatch<SetStateAction<boolean>>;
}

export interface OriginalPromptProps {
  value: string;
}

export interface PromptActionsProps {
  prompt: string;
}

export interface RefineButtonProps {
  disabled?: boolean;
  label?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  prompt?: string;
}

export interface PromptTemplate {
  id: string;
  titulo: string;
  instruccionPrincipal: string;
}

export type HistoryItem = {
  id: string;
  createdAt: string;
  idea: string;
  improved: string;
};

export type HistorialModalProps = {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onLoad: (item: HistoryItem) => void;
};

type ToastVariant = "success" | "error";

export type ToastProps = {
  message: string;
  variant?: ToastVariant;
  icon?: LucideIcon;
  onClose: () => void;
};

export interface ImprovementsListProps {
  improvements: string[];
}
