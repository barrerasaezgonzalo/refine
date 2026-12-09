"use client";
import { BaseModalProps } from "@/app/types";
import { X } from "lucide-react";

export function BaseModal({
  isOpen,
  title,
  onClose,
  children,
  footer,
  maxWidth = "max-w-md",
}: BaseModalProps) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="base-modal-title"
        onClick={(event) => event.stopPropagation()}
        className={`w-full ${maxWidth} overflow-hidden rounded border border-white/10 bg-neutral-900 shadow-2xl`}
      >
        <div className="flex items-center justify-between px-5 pt-5">
          <h2 id="base-modal-title" className="text-base text-neutral-200">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-800 text-neutral-400 transition hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5">{children}</div>

        {footer && (
          <div className="border-t border-white/10 px-5 py-4">{footer}</div>
        )}
      </div>
    </div>
  );
}
