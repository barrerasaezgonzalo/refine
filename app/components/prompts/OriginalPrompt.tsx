import { Terminal } from "lucide-react";
import { Tooltip } from "../ui/TooltipIcon";
import type { OriginalPromptProps } from "@/app/types";

export function OriginalPrompt({ value }: OriginalPromptProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex text-center justify-between">
        <Tooltip text="Esta era tu idea original">
          <label className="pl-1 flex items-center gap-2 text-xs">
            <Terminal size={18} />
            Tu prompt original
          </label>
        </Tooltip>
      </div>

      <textarea
        readOnly
        value={value}
        rows={10}
        className="w-full text-xs bg-neutral-900 text-neutral-300 rounded outline-none p-4 custom-scroll"
      />
    </div>
  );
}
