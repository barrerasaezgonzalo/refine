"use client";

import { PROMPT_TEMPLATES, ROLE_OPTIONS } from "@/app/contants";
import { PromptFieldsProps } from "@/app/types";
import { Tooltip } from "../ui/TooltipIcon";
import PromptProgress from "./PromptProgress";
import {
  Flag,
  SquareOff,
  SquareText,
  Summary,
  Terminal,
  User,
} from "lucide-react";
export default function PromptFields({
  progress,
  message,
  idea,
  role,
  context,
  objective,
  format,
  restrictions,
  onChange,
  onClean,
  canClean,
}: PromptFieldsProps) {
  return (
    <div className="flex flex-col gap-2 text-sm text-left">
      <div className="flex text-center justify-between">
        <Tooltip text="Describe tu idea o necesidad inicial. Cuéntale a la IA qué necesitas, qué quieres resolver o qué deseas crear. No necesitas tenerlo todo claro, puedes comenzar con una descripción sencilla.">
          <label className="pl-1 flex items-center gap-2">
            <Terminal size={18} className="" /> Tu necesidad principal{" "}
            <span className="text-orange-400">*</span>
          </label>
        </Tooltip>
        <Tooltip text="Limpiar campos ingresados">
          <button
            disabled={!canClean}
            className="pl-1 text-orange-400 text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed "
            onClick={onClean}
          >
            Limpiar campos
          </button>
        </Tooltip>
      </div>

      <select
        value={idea}
        onChange={(e) => onChange("idea", e.target.value)}
        className=" w-full bg-neutral-700 text-neutral-400  text-sm  rounded border border-white/20 outline-none p-2 cursor-pointer custom-scroll"
      >
        <option value="">
          {" "}
          ¿Necesitas una base? Explora nuestras plantillas.
        </option>
        {PROMPT_TEMPLATES.map((template) => (
          <option key={template.id} value={template.instruccionPrincipal}>
            {template.titulo}
          </option>
        ))}
      </select>
      {idea && (
        <p className="text-sm text-orange-400/50">
          Para poder utilizar las plantillas necesitas llenar con tu información
          los valores dentro de los corchetes [ ].
        </p>
      )}
      <div className="relative">
        <textarea
          maxLength={1000}
          value={idea}
          onChange={(e) => onChange("idea", e.target.value)}
          placeholder="Describe qué necesitas. Sé específico: qué, para qué, con qué características."
          rows={6}
          className="text-neutral-400 w-full text-xs bg-neutral-950 rounded border border-orange-400/50 outline-none p-4 custom-scroll placeholder:text-neutral-400"
        />
        <span className="absolute bottom-3 right-4 text-xs text-neutral-400">
          {idea.length}/1000
        </span>
      </div>
      <Tooltip text="Define el rol o perfil que debe adoptar la IA para responder. Puedes seleccionar uno de la lista o escribir uno propio.">
        <label className="bg-neutral-800 text-neutral-400 flex items-center gap-2 ">
          <User size={18} className="" /> Rol (Opcional)
        </label>
      </Tooltip>

      <input
        list="role-options"
        value={role}
        onChange={(e) => onChange("role", e.target.value)}
        placeholder="Selecciona o escribe un rol para la IA. (Ej: Desarrollador senior, diseñador UX/UI...)"
        className="w-full bg-neutral-950 text-neutral-400 placeholder:text-neutral-500 text-xs rounded border border-white/20 outline-none p-2"
      />

      <datalist id="role-options">
        {ROLE_OPTIONS.map((role) => (
          <option key={role} value={role} />
        ))}
      </datalist>
      <Tooltip text="(Agrega información relevante para que la IA comprenda mejor tu situación: para quién es, en qué contexto se utilizará o qué circunstancias debe tener en cuenta)">
        <label className="bg-neutral-800 text-neutral-400  flex items-center gap-2">
          <SquareText size={18} className="" /> Contexto (Opcional)
        </label>
      </Tooltip>
      <input
        placeholder="Ej. Para un equipo de 5 personas. "
        type="text"
        value={context}
        onChange={(e) => onChange("context", e.target.value)}
        className="w-full text-xs bg-neutral-950 text-neutral-400 placeholder:text-neutral-500 rounded border border-white/20 outline-none p-2"
      />
      <Tooltip text="Define qué resultado quieres obtener. Explica qué esperas lograr con la ayuda de la IA y cuál sería el resultado ideal.">
        <label className="bg-neutral-800 text-neutral-400  flex items-center gap-2">
          <Flag size={18} className="" /> Objetivo (Opcional)
        </label>
      </Tooltip>
      <input
        placeholder="Ej. Ahorrar tiempo y evitar errores."
        type="text"
        value={objective}
        onChange={(e) => onChange("objective", e.target.value)}
        className="w-full bg-neutral-950 text-neutral-400 placeholder:text-neutral-500 rounded border text-xs border-white/20 outline-none p-2"
      />
      <Tooltip text="Indica cómo quieres recibir la respuesta y qué tono debe utilizar la IA. Por ejemplo: una lista paso a paso, una tabla, un texto breve o un tono formal, cercano o técnico.">
        <label className="bg-neutral-800 text-neutral-400  flex items-center gap-2">
          <Summary size={18} className="" /> Formato de salida y tono (Opcional)
        </label>
      </Tooltip>

      <input
        placeholder="Ej. Lista paso a paso, tono cercano."
        type="text"
        value={format}
        onChange={(e) => onChange("format", e.target.value)}
        className="w-full bg-neutral-950 text-neutral-400 placeholder:text-neutral-500 rounded border text-xs border-white/20 outline-none p-2"
      />
      <Tooltip text="Especifica qué condiciones, límites o aspectos debe evitar la IA al elaborar su respuesta. Por ejemplo: presupuesto, herramientas que no debe utilizar, temas que debe excluir o requisitos obligatorios.">
        <label className="bg-neutral-800  text-neutral-400  flex items-center gap-2">
          <SquareOff size={18} className="" /> Restricciones (Opcional)
        </label>
      </Tooltip>
      <input
        placeholder="Ej. Sin herramientas pagadas ni tecnicismos."
        type="text"
        value={restrictions}
        onChange={(e) => onChange("restrictions", e.target.value)}
        className="w-full bg-neutral-950  text-xs text-neutral-400 placeholder:text-neutral-500 rounded border border-white/20 outline-none p-2"
      />

      <PromptProgress progress={progress} message={message} />
    </div>
  );
}
