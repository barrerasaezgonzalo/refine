"use client";

import { Info } from "lucide-react";
import { ConfirmModalProps } from "../../types";
import { BaseModal } from "./BaseModal";
export function ConfirmModal({
  isOpen,
  title,
  description,
  confirmText = "Aceptar",
  cancelText = "Cancelar",
  onConfirm,
  onClose,
  showCancel = true,
}: ConfirmModalProps) {
  return (
    <BaseModal
      isOpen={isOpen}
      title={title}
      onClose={onClose}
      footer={
        <div className="flex justify-end gap-4">
          {showCancel && (
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-base font-medium text-neutral-400 transition hover:border-white/50 hover:text-neutral-300"
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            onClick={onConfirm}
            className={`cursor-pointer rounded-lg border px-4 py-2 text-base font-medium text-neutral-200 transition hover:text-neutral-100 border-orange-500 bg-orange-400 hover:bg-orange-500 uppercase`}
          >
            {confirmText}
          </button>
        </div>
      }
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-orange-400`}
        >
          <Info size={30} />
        </div>

        <p className="text-sm leading-6 text-neutral-400">{description}</p>
      </div>
    </BaseModal>
  );
}
