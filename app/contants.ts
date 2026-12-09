import { PromptTemplate } from "./types";

export const ROLE_OPTIONS: string[] = [
  "Administrador",
  "Contador",
  "Auditor",
  "Analista Financiero",
  "Gerente de Proyecto",
  "Consultor de Negocios",
  "Especialista en Operaciones",
  "Coordinador de Logística",
  "Comprador / Abastecimiento",
  "Jefe de Bodega / Inventario",
  "Especialista en Recursos Humanos",
  "Reclutador / Selección",
  "Capacitador Corporativo",
  "Ejecutivo de Ventas",
  "Asesor Comercial",
  "Ejecutivo de Cuentas",
  "Especialista en Marketing",
  "Community Manager",
  "Redactor / Copywriter",
  "Editor / Corrector de Estilo",
  "Traductor / Intérprete",
  "Relacionista Público",
  "Atención al Cliente",
  "Ejecutivo de Postventa",
  "Diseñador Gráfico",
  "Diseñador Industrial",
  "Diseñador de Interiores",
  "Director Creativo",
  "Fotógrafo / Camarógrafo",
  "Productor Audiovisual",
  "Arquitecto",
  "Ingeniero Civil",
  "Ingeniero Industrial",
  "Técnico de Mantenimiento",
  "Supervisor de Calidad",
  "Prevencionista de Riesgos",
  "Médico",
  "Enfermero / Enfermera",
  "Kinesiólogo / Fisioterapeuta",
  "Psicólogo",
  "Nutricionista",
  "Odontólogo",
  "Farmacéutico",
  "Profesor / Docente",
  "Educador de Párvulos",
  "Investigador Académico",
  "Abogado",
  "Asistente Legal / Paralegal",
  "Chef / Gastronómico",
  "programador / desarrollador",
];

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: "redactar-correo",
    titulo: "Redactar correo profesional",
    instruccionPrincipal:
      "Actúa como [ROL]. Redacta un correo electrónico dirigido a [DESTINATARIO] con el objetivo de [OBJETIVO DEL CORREO]. Utiliza un tono [TONO: formal / cercano / persuasivo] e incluye los siguientes puntos clave: [PUNTOS CLAVE].",
  },
  {
    id: "resumir-texto",
    titulo: "Resumir texto o documento",
    instruccionPrincipal:
      "Actúa como [ROL]. Resume el siguiente texto en un máximo de [CANTIDAD DE PUNTOS O LÍNEAS] destacando las ideas principales, acuerdos y acciones pendientes. Texto a resumir: [PEGAR TEXTO AQUÍ].",
  },
  {
    id: "mejorar-redaccion",
    titulo: "Mejorar y corregir redacción",
    instruccionPrincipal:
      "Actúa como [ROL]. Revisa y mejora la redacción del siguiente texto para hacerlo más claro, profesional y fácil de leer, manteniendo su significado original. Adapta el estilo para [PÚBLICO OBJETIVO]. Texto: [PEGAR TEXTO AQUÍ].",
  },
  {
    id: "analizar-pros-contras",
    titulo: "Analizar pros y contras",
    instruccionPrincipal:
      "Actúa como [ROL]. Analiza los pros, contras y posibles riesgos de [DECISIÓN O PROPUESTA A EVALUAR] considerando el siguiente contexto: [CONTEXTO O RESTRICCIONES]. Finaliza con una recomendación concreta.",
  },
  {
    id: "diagnosticar-problema",
    titulo: "Diagnosticar un problema",
    instruccionPrincipal:
      "Actúa como [ROL]. Ayúdame a identificar las posibles causas raíz del siguiente problema: [DESCRIPCIÓN DEL PROBLEMA]. El entorno o situación actual es [CONTEXTO]. Propón [NÚMERO] soluciones prácticas ordenadas por prioridad.",
  },
  {
    id: "comparar-opciones",
    titulo: "Comparar opciones",
    instruccionPrincipal:
      "Actúa como [ROL]. Crea una tabla comparativa entre [OPCIÓN A] y [OPCIÓN B] evaluando los siguientes criterios: [CRITERIOS DE COMPARACIÓN, EJ: COSTO, TIEMPO, CALIDAD]. Indica cuál conviene más según [OBJETIVO PRINCIPAL].",
  },
  {
    id: "plan-de-accion",
    titulo: "Crear plan de acción",
    instruccionPrincipal:
      "Actúa como [ROL]. Diseña un plan de acción paso a paso para lograr [OBJETIVO] en un plazo de [TIEMPO ESTIMADO], contando con [RECURSOS O EQUIPO DISPONIBLE]. Divide el plan en fases con tareas concretas.",
  },
  {
    id: "preparar-reunion",
    titulo: "Preparar reunión",
    instruccionPrincipal:
      "Actúa como [ROL]. Estructura una agenda y los puntos clave para una reunión de [DURACIÓN EN MINUTOS] minutos con [ASISTENTES] sobre [TEMA DE LA REUNIÓN]. Incluye las preguntas clave que debo hacer para lograr [RESULTADO ESPERADO].",
  },
  {
    id: "crear-checklist",
    titulo: "Crear checklist de tarea",
    instruccionPrincipal:
      "Actúa como [ROL]. Crea una lista de verificación (checklist) detallada con todos los pasos necesarios para ejecutar [PROCESO O TAREA] sin cometer errores, considerando [CONDICIONES O REQUISITOS ESPECIALES].",
  },
  {
    id: "explicar-concepto",
    titulo: "Explicar un concepto",
    instruccionPrincipal:
      "Actúa como [ROL]. Explica qué es [CONCEPTO O TEMA] de manera sencilla y práctica para alguien con nivel [NIVEL: principiante / intermedio] en el área. Incluye [NÚMERO] ejemplos aplicados a [INDUSTRIA O CONTEXTO].",
  },
  {
    id: "lluvia-de-ideas",
    titulo: "Lluvia de ideas",
    instruccionPrincipal:
      "Actúa como [ROL]. Genera [NÚMERO] ideas creativas y viables para [OBJETIVO O CAMPAÑA] dirigidas a [PÚBLICO OBJETIVO], teniendo en cuenta un presupuesto o límite de [RESTRICCIÓN PRINCIPAL].",
  },
  {
    id: "preparar-negociacion",
    titulo: "Preparar negociación",
    instruccionPrincipal:
      "Actúa como [ROL]. Ayúdame a preparar una negociación sobre [TEMA DE NEGOCIACIÓN] con [CONTRAPARTE]. Mi objetivo ideal es [OBJETIVO IDEAL] y mi límite mínimo aceptable es [LÍMITE]. Anticipa [NÚMERO] objeciones frecuentes y cómo responderlas.",
  },
  {
    id: "responder-reclamo",
    titulo: "Responder reclamo de cliente",
    instruccionPrincipal:
      "Actúa como [ROL]. Redacta una respuesta empática, clara y resolutiva para un cliente o usuario que reporta el siguiente inconveniente: [DESCRIPCIÓN DEL RECLAMO]. La solución o compensación que podemos ofrecer es [SOLUCIÓN DISPONIBLE].",
  },
  {
    id: "crear-propuesta",
    titulo: "Crear borrador de propuesta",
    instruccionPrincipal:
      "Actúa como [ROL]. Redacta el borrador de una propuesta para ofrecer [PRODUCTO O SERVICIO] a [CLIENTE O EMPRESA], destacando cómo resuelve su necesidad de [PROBLEMA DEL CLIENTE] y resaltando el beneficio de [DIFERENCIADOR CLAVE].",
  },
  {
    id: "evaluar-riesgos",
    titulo: "Evaluar riesgos",
    instruccionPrincipal:
      "Actúa como [ROL]. Identifica los principales riesgos operativos, legales o financieros asociados a [PROYECTO O ACTIVIDAD] en el rubro de [INDUSTRIA O ÁREA], y sugiere una medida preventiva para cada uno.",
  },
];
