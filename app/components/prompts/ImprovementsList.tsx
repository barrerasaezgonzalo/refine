"use client";
import { BatteryPlus, CircleCheck } from "lucide-react";
import { ImprovementsListProps } from "@/app/types";

export function ImprovementsList({ improvements }: ImprovementsListProps) {
  if (!improvements.length) return null;

  return (
    <div className="mt-4 mb-4 flex flex-col justify-between gap-3 text-left">
      <label className="mb-2 flex items-center gap-2 pl-1">
        <BatteryPlus size={20} />
        Mejoras aplicadas al prompt
      </label>

      {improvements.map((improvement, index) => (
        <p
          key={index}
          className="flex items-center gap-2 pl-1 text-xs text-neutral-400"
        >
          <CircleCheck size={14} className="shrink-0" />
          {improvement}
        </p>
      ))}
    </div>
  );
}
