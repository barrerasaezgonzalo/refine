"use client";

import { PromptPreviewProps } from "@/app/types";
import { PromptActions } from "./PromptActions";
import { PencilSparkles } from "lucide-react";

export default function PromptPreview({
  preview,
  title = "Prompt preview",
  icon: Icon = PencilSparkles,
}: PromptPreviewProps) {
  return (
    <div className="flex flex-col text-left">
      <div className="flex justify-between items-center pr-2 gap-4 text-sm">
        <div className="flex w-full items-center mb-1">
          <label className="pl-1 flex items-center gap-2">
            <Icon size={18} />
            {title}
          </label>
        </div>
        <PromptActions prompt={preview} />
      </div>
      <div className="w-full text-xs bg-black text-neutral-400 placeholder:text-neutral-400 rounded border border-orange-400/50 outline-none p-4 custom-scroll mt-1 whitespace-pre-wrap wrap-break-word h-[50vh]  cursor-not-allowed ">
        {preview}
      </div>
    </div>
  );
}
