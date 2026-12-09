"use client";
import Image from "next/image";
import { BookOpen, Lightbulb, Sparkles } from "lucide-react";
import { BaseModal } from "../ui/BaseModal";
import { AssistanceModalProps } from "@/app/types";

export function AssistanceModal({ isOpen, onClose }: AssistanceModalProps) {
  return (
    <BaseModal isOpen={isOpen} title="" onClose={onClose} maxWidth="max-w-4xl">
      <div className="flex flex-col text-left">
        <div className="-mt-7 border-b border-white/10 pb-4 text-center">
          <h2 className="text-base font-semibold text-neutral-100">
            Acerca del mejorador de prompts
          </h2>
        </div>

        <div className="mt-5 flex max-h-[70vh] flex-col gap-6 overflow-y-auto custom-scroll pr-1 text-left">
          <section className="flex gap-4">
            <Sparkles className="shrink-0 text-orange-400" size={24} />

            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-neutral-200">
                ¿Qué es un mejorador de prompts?
              </h3>

              <p className="text-sm leading-6 text-neutral-400">
                Un mejorador de prompts es una herramienta diseñada para
                transformar una idea inicial en una instrucción más clara,
                precisa y estructurada, facilitando la comunicación con la
                inteligencia artificial.
                <br />
                A partir de lo que quieres lograr, te ayuda a desarrollar tus
                ideas, incorporar detalles relevantes y definir mejor el
                objetivo de tu solicitud. De esta manera, la IA recibe
                instrucciones más completas y comprende mejor lo que necesitas.
                <br />
                No necesitas ser un experto en inteligencia artificial ni
                conocer técnicas complejas para crear buenos prompts. Basta con
                tener una idea; el mejorador te acompaña en el proceso de
                convertirla en una instrucción mejor elaborada, lista para
                utilizar.
                <br />
              </p>
            </div>
          </section>

          <section className="flex gap-4">
            <BookOpen className="shrink-0 text-orange-400" size={24} />

            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium text-neutral-200">
                ¿Cómo funciona?
              </h3>

              <p className="text-sm leading-6 text-neutral-400">
                Escribe tu idea inicial, agrega el contexto necesario y define
                qué resultado esperas obtener. Refine AI utiliza esa información
                para ayudarte a desarrollar tus ideas y convertirlas en un
                prompt más completo, claro y preciso.
              </p>
              <ol className="mt-1 flex flex-col gap-1.5 text-sm text-neutral-400">
                <li>
                  1. Comienza con una idea: escribe brevemente lo que quieres
                  lograr, aunque todavía no tengas todos los detalles. .
                </li>
                <li>
                  2. Define los detalles: agrega contexto y responde algunas
                  preguntas que ayudarán a darle dirección y profundidad a tu
                  solicitud.
                </li>
                <li>
                  3. Obtén tu prompt optimizado: revisa el resultado, realiza
                  los ajustes que necesites y copia el prompt para utilizarlo en
                  la inteligencia artificial de tu preferencia. .
                </li>
              </ol>

              <Image
                src="/flow.png"
                alt="Refine AI!"
                width={1000}
                height={250}
                className="mt-4"
              />
            </div>
          </section>

          <section className="flex gap-4">
            <Lightbulb className="shrink-0 text-orange-400" size={24} />

            <div className="flex w-full flex-col gap-3">
              <h3 className="text-sm font-medium text-neutral-200">
                Buenas prácticas al redactar
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-1">
                <p className="text-xs leading-5 text-neutral-400">
                  Un buen prompt comienza con una idea clara y una intención
                  definida. Antes de escribir, piensa qué necesitas, qué quieres
                  conseguir y qué tipo de respuesta esperas recibir. No es
                  necesario utilizar palabras técnicas ni construir
                  instrucciones complejas; lo importante es comunicar tu
                  objetivo de manera sencilla y directa.
                  <br />
                  Describe el contexto que pueda ayudar a comprender mejor tu
                  solicitud, incluye los detalles relevantes y evita las
                  indicaciones demasiado generales o ambiguas. Si tienes
                  preferencias sobre el formato, el tono, la extensión o el
                  nivel de profundidad de la respuesta, también puedes
                  especificarlas.
                  <br />
                  Recuerda que no necesitas tener todo resuelto desde el
                  principio. Puedes comenzar con una idea básica, desarrollarla
                  poco a poco y ajustar las instrucciones hasta conseguir un
                  prompt que represente realmente lo que buscas.
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-neutral-900/70 p-3.5 text-xs">
                <p className="font-medium text-neutral-300">Ejemplo rápido</p>
                <p className="mt-1.5 text-neutral-400">
                  <span className="text-neutral-300">Idea inicial:</span>{" "}
                  &ldquo;Hazme una rutina de ejercicios.&rdquo;
                </p>

                <p className="mt-1 text-neutral-400">
                  <span className="text-neutral-300">
                    Prompt Mejorado inicial:
                  </span>{" "}
                  <span className="text-orange-400">
                    Quiero que diseñes una rutina de ejercicios para
                    principiantes que pueda realizar en casa, sin utilizar
                    equipamiento. Mi objetivo es mejorar mi condición física y
                    aumentar mi resistencia. Dispongo de 30 minutos al día,
                    cinco días a la semana. Organiza la rutina por días, incluye
                    ejercicios, duración, descansos y recomendaciones para
                    comenzar de forma progresiva.&rdquo;
                  </span>
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </BaseModal>
  );
}
