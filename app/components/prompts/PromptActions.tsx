"use client";

import { Tooltip } from "../ui/TooltipIcon";
import type { PromptActionsProps } from "@/app/types";
import { usePromptActions } from "@/app/hooks/usePromptActions";

export function PromptActions({ prompt }: PromptActionsProps) {
  const { copied, handleCopy, handleDownload, handleChatGPT } =
    usePromptActions(prompt);

  return (
    <div className="flex items-center justify-end gap-4 mt-1 flex-nowrap whitespace-nowrap text-orange-400 text-xs">
      <Tooltip text="Descargar prompt">
        <button
          type="button"
          onClick={handleDownload}
          disabled={!prompt.trim()}
          className="cursor-pointer disabled:opacity-40"
        >
          Descargar
        </button>
      </Tooltip>

      <Tooltip text={copied ? "¡Prompt copiado!" : "Copiar prompt"}>
        <button
          type="button"
          onClick={handleCopy}
          disabled={!prompt.trim()}
          className={`cursor-pointer transition-colors disabled:opacity-40 ${
            copied ? "text-neutral-300" : "text-orange-400"
          }`}
        >
          Copiar
        </button>
      </Tooltip>

      <Tooltip text="Abrir ChatGPT">
        <button
          type="button"
          onClick={handleChatGPT}
          disabled={!prompt.trim()}
          className="cursor-pointer disabled:opacity-40"
        >
          A ChatGPT
        </button>
      </Tooltip>
    </div>
  );
}
