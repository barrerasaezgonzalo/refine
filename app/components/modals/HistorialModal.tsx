"use client";

import { HistorialModalProps } from "@/app/types";
import { BaseModal } from "../ui/BaseModal";
import { BookOpen, Upload, Clock, History } from "lucide-react";

export function HistorialModal({
  isOpen,
  onClose,
  history,
  onLoad,
}: HistorialModalProps) {
  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("es-CL", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  return (
    <BaseModal isOpen={isOpen} title="" onClose={onClose} maxWidth="max-w-4xl">
      <div className="flex flex-col text-left">
        <div className="-mt-7 border-b border-white/10 pb-4 text-center">
          <h2 className="text-base font-semibold text-neutral-100">
            Historial de Refine AI
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Tus ideas y sus versiones optimizadas
          </p>
        </div>

        <div className="mt-5 flex max-h-[70vh] flex-col gap-5 overflow-y-auto custom-scroll pr-1">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <History size={30} className="text-neutral-600" />

              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-neutral-300">
                  Todavía no tienes historial
                </p>
                <p className="text-xs text-neutral-500">
                  Tus prompts mejorados aparecerán aquí.
                </p>
              </div>
            </div>
          ) : (
            history.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-3 border-b border-white/10 pb-5 last:border-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen size={15} className="text-orange-400" />
                    <span className="text-sm font-medium text-neutral-200">
                      {item.idea || "Idea sin título"}
                    </span>
                  </div>

                  <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <Clock size={12} />
                    {formatDate(item.createdAt)}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-2 rounded-lg border border-white/10 bg-neutral-900/50 p-3">
                    <span className="text-[11px] font-semibold tracking-wide text-neutral-500">
                      ANTES
                    </span>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-neutral-400">
                      {item.idea}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 rounded-lg border border-white/10 bg-neutral-900/50 p-3">
                    <span className="text-[11px] font-semibold tracking-wide text-neutral-500">
                      DESPUÉS
                    </span>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-neutral-300">
                      {item.improved}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onLoad(item)}
                    className="flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs text-orange-400 transition hover:bg-orange-400/10 cursor-pointer"
                  >
                    <Upload size={13} />
                    Cargar
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </BaseModal>
  );
}
