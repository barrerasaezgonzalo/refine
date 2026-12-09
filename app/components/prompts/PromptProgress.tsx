import { PromptProgressProps } from "@/app/types";

export default function PromptProgress({
  progress,
  message,
}: PromptProgressProps) {
  return (
    <div className="mt-2 mb-4 flex flex-col border px-2 py-1 rounded-lg  border-orange-400/50">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-3 mt-1">
            <span className="text-2xl font-semibold text-orange-400 tabular-nums">
              {progress}%
            </span>
            <span className="text-sm text-neutral-400">
              Nivel de definición del prompt, {message}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-2 w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-orange-400 rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${Math.min(100, Math.max(0, progress))}%`,
          }}
        />
      </div>

      <p className="text-sm text-neutral-400 pb-2"></p>
    </div>
  );
}
