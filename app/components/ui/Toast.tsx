import { ToastProps } from "@/app/types";
import { CheckCircle2, CircleX, X } from "lucide-react";

export function Toast({
  message,
  variant = "success",
  icon,
  onClose,
}: ToastProps) {
  if (!message) return null;

  const isError = variant === "error";
  const DefaultIcon = isError ? CircleX : CheckCircle2;
  const Icon = icon ?? DefaultIcon;

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`fixed top-20 left-1/2 -translate-x-1/2 flex max-w-205 items-cen ter gap-3 rounded-lg border-2  px-4 py-3 text-sm text-neutral-200 shadow-xl ${
        isError
          ? "border-[#EF4444] bg-[#2A1717]"
          : "border-white/10 bg-neutral-900"
      }`}
    >
      <Icon
        size={19}
        className={
          isError ? "shrink-0 text-red-400" : "shrink-0 text-emerald-400"
        }
      />

      <span className="flex-1 text-neutral-200">{message}</span>

      <button
        onClick={onClose}
        type="button"
        aria-label="Cerrar notificación"
        className="cursor-pointer text-neutral-200 transition hover:text-neutral-200"
      >
        <X size={19} />
      </button>
    </div>
  );
}
