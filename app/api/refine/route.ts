import { NextResponse } from "next/server";
import { PromptRequest } from "@/app/types";

const SYSTEM_PROMPT = `
Eres un experto en ingeniería de prompts.

Reglas:
- Responde siempre en español.
- Conserva la intención original del usuario.
- No cambies el objetivo que quiere conseguir.
- No agregues requisitos innecesarios.
- No respondas al prompt: debes mejorarlo.
- No menciones que eres una IA.
- Devuelve únicamente JSON válido.

OPERACIÓN: generate_questions

Devuelve:
{
  "questions": [
    {
      "id": "question-1",
      "question": "Pregunta breve y concreta",
      "example": "Ejemplo de respuesta"
    }
  ],
  "result": "Prompt completo, mejorado y listo para usar",
  "improvements": [
    "Mejora realizada 1",
    "Mejora realizada 2",
    "Mejora realizada 3"
  ]
}

Reglas:
- Genera como máximo 3 preguntas.
- Pregunta únicamente información que pueda mejorar el prompt.
- No repitas información que ya proporcionó el usuario.
- Las preguntas deben poder responderse brevemente.
- Si no necesitas más información, devuelve un array vacío.
- El campo result siempre debe contener el prompt refinado, aunque no haya preguntas.
- improvements debe explicar brevemente los cambios realizados.

OPERACIÓN: refine

Devuelve:
{
  "result": "Prompt mejorado",
  "improvements": [
    "Mejora aplicada 1",
    "Mejora aplicada 2"
  ]
}

Reglas para el refinamiento:
- Utiliza toda la información proporcionada.
- Incorpora las respuestas adicionales cuando existan.
- Mantén un resultado claro, preciso y listo para utilizar.
- No inventes información.
`;

export async function POST(request: Request) {
  try {
    const body: PromptRequest = await request.json();
    const { operation, form, questions = [] } = body;

    if (!form?.idea?.trim()) {
      return NextResponse.json(
        { error: "Escribe una idea para continuar." },
        { status: 400 },
      );
    }

    if (!["generate_questions", "refine"].includes(operation)) {
      return NextResponse.json(
        { error: "Operación inválida." },
        { status: 400 },
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "No se pudo procesar la solicitud." },
        { status: 500 },
      );
    }

    const userContent = `
OPERACIÓN: ${operation}

IDEA ORIGINAL:
${form.idea}

ROL:
${form.role || "No especificado"}

CONTEXTO:
${form.context || "No especificado"}

OBJETIVO:
${form.objective || "No especificado"}

FORMATO Y TONO:
${form.format || "No especificado"}

RESTRICCIONES:
${form.restrictions || "No especificadas"}

PREGUNTAS Y RESPUESTAS:
${
  questions.length
    ? questions
        .map(
          (item) =>
            `Pregunta: ${item.question}\nRespuesta: ${item.answer || "Sin responder"}`,
        )
        .join("\n\n")
    : "No hay preguntas adicionales."
}
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.4,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT,
            },
            {
              role: "user",
              content: userContent,
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "No se pudo procesar la solicitud con Groq." },
        { status: 500 },
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "No se recibió una respuesta válida." },
        { status: 500 },
      );
    }

    const result = JSON.parse(content);

    if (operation === "generate_questions") {
      return NextResponse.json({
        questions: Array.isArray(result.questions)
          ? result.questions.slice(0, 3)
          : [],
        result: result.result || "",
        improvements: Array.isArray(result.improvements)
          ? result.improvements
          : [],
      });
    }

    if (!result.result) {
      return NextResponse.json(
        { error: "No se pudo generar el prompt refinado." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      result: result.result,
      improvements: Array.isArray(result.improvements)
        ? result.improvements
        : [],
    });
  } catch (error) {
    console.error("Error en API refine:", error);

    return NextResponse.json(
      { error: "Ocurrió un error al procesar el prompt." },
      { status: 500 },
    );
  }
}
