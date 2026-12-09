"use client";

import { useState } from "react";
import type { PromptActionsProps } from "@/app/types";

export function usePromptActions(prompt: PromptActionsProps["prompt"]) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!prompt.trim()) return;

    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("No se pudo copiar:", error);
    }
  };

  const handleDownload = () => {
    if (!prompt.trim()) return;

    const blob = new Blob([prompt], {
      type: "text/markdown;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "prompt-refinado.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleChatGPT = () => {
    if (!prompt.trim()) return;

    window.open(
      "https://chatgpt.com/?q=" + encodeURIComponent(prompt),
      "_blank",
      "noopener,noreferrer",
    );

    handleCopy();
  };

  return {
    copied,
    handleCopy,
    handleDownload,
    handleChatGPT,
  };
}
