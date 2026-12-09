"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Tooltip } from "./TooltipIcon";
import { AssistanceModal } from "../modals/AssistanceModal";
import { HistorialModal } from "../modals/HistorialModal";
import { usePrompt } from "@/app/context/PromptContext";

export default function Header() {
  const [showAssistanceModal, setShowAssistanceModal] = useState(false);
  const [showHistorialModal, setShowHistorialModal] = useState(false);
  const {
    history,
    loadHistory,
    setImprovements,
    setCurrentView,
    setOriginalPrompt,
    setRefinedPrompt,
  } = usePrompt();

  return (
    <header className="px-4 pt-2">
      <div className="flex items-start justify-between">
        <Link href="/" onClick={() => setCurrentView("builder")}>
          <Image
            src="/logo.png"
            alt="Refine AI!"
            width={250}
            height={250}
            className="p-2"
            preload={true}
          />
        </Link>

        <h1 className="text-2xl font-semibold tracking-wider leading-relaxed">
          Convierte una idea en un{" "}
          <span className="text-orange-400">prompt refinado.</span>
        </h1>
      </div>

      <div className="flex items-center pb-2 text-xs">
        <div className="flex flex-row items-start ml-1 gap-3 pt-2">
          <Tooltip text="¿Asistencia? tenemos una guía especial para ti">
            <button
              className="pl-1 outline-none text-orange-400 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setShowAssistanceModal(true)}
            >
              Asistencia
            </button>
          </Tooltip>

          <Tooltip text="¿Quieres revisar lo que puedes lograr?">
            <button
              onClick={() => {
                setShowHistorialModal(true);
                loadHistory();
              }}
              className="pl-1 outline-none text-orange-400 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Historial
            </button>
          </Tooltip>
        </div>

        <p className="text-neutral-300 ml-auto text-xs">
          <span className="text-orange-400">Gratis</span>, sin registros ni
          costos ocultos.
        </p>
      </div>

      <AssistanceModal
        isOpen={showAssistanceModal}
        onClose={() => setShowAssistanceModal(false)}
      />

      <HistorialModal
        isOpen={showHistorialModal}
        onClose={() => setShowHistorialModal(false)}
        history={history}
        onLoad={(item) => {
          setImprovements([]);
          setOriginalPrompt(item.idea);
          setRefinedPrompt(item.improved);
          setCurrentView("response");
          setShowHistorialModal(false);
        }}
      />
    </header>
  );
}
