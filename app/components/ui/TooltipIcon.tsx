import { TooltipProps } from "@/app/types";

export function Tooltip({ children, text }: TooltipProps) {
  return (
    <div className="group relative inline-flex">
      {children}

      <div className="pointer-events-none absolute top-full left-1/2 z-50 mt-2 w-max max-w-65 -translate-x-1/2 whitespace-normal wrap-break-word rounded-sm border border-white/20 bg-black/90 px-3 py-3 text-xs text-neutral-200 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 -translate-y-1">
        {text}

        <span className="absolute left-  bottom-full -translate-x-1/2 border-x-8 border-b-8 border-x-transparent border-b-black/90" />
      </div>
    </div>
  );
}
