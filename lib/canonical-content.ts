export type CanonicalLine = string;

export type LandingMenuItem = {
  id: string;
  label: string;
};

export type LandingContentItem =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: readonly string[] };

export type LandingSection = {
  id: string;
  menuLabel: string;
  heading: string;
  content: readonly LandingContentItem[];
};

export type HeroStat = {
  emoji: string;
  label: string;
  value: string;
};

export type HeroAvatar = {
  initials: string;
  src: string;
};

export type HeroContent = {
  id: string;
  title: string;
  subtitle: string;
  objective: string;
  ctaLabel: string;
  ctaTarget: string;
  stats: readonly HeroStat[];
  avatars: readonly HeroAvatar[];
};

export const HERO_ID = "portada";

export const HERO_CONTENT: HeroContent = {
  id: HERO_ID,
  title: "Diagnóstico / Implementación",
  subtitle: "Inteligencia Artificial",
  objective:
    "Este diagnóstico es el primer paso para construir un sistema operativo con IA en Lahinna Store / Lahinna Travel: contenido, atención y ventas más eficientes y medibles. La meta: reducir fricción, estandarizar lo repetible y liberar al equipo para lo que genera valor.",
  ctaLabel: "Secciones",
  ctaTarget: "#proximos-pasos",
  stats: [
    {
      emoji: "🛍️✈️",
      label: "Inteligencia Artificial Aplicada",
      value: "Lahinna Store ⎥ Lahinna Travel",
    },
  ],
  avatars: [
    {
      initials: "LS",
      src: "/logos/openai-codex-app.png",
    },
    {
      initials: "LT",
      src: "/logos/images-1.png",
    },
    {
      initials: "IA",
      src: "/logos/images.jpeg",
    },
    {
      initials: "AI",
      src: "/logos/images.png",
    },
    {
      initials: "OP",
      src: "/logos/n8n.webp",
    },
  ],
};

export const LANDING_MENU_ITEMS: readonly LandingMenuItem[] = [
  { id: "portada", label: "Diagnóstico / Implementación Inteligencia Artificial" },
  { id: "contexto", label: "Contexto" },
  { id: "fases", label: "Fases" },
  { id: "por-que", label: "Por qué es necesario el diagnóstico?" },
  { id: "alcance", label: "Alcance general (Fase 1)" },
  { id: "entregables", label: "Entregables" },
  { id: "cronograma", label: "Cronograma de Fase 1" },
  { id: "sesiones", label: "Sesiones incluidas" },
  { id: "no-incluye", label: "Qué NO incluye  esta propuesta" },
  { id: "fase-2", label: "Fase 2" },
  { id: "inversion", label: "Inversión" },
  { id: "proximos-pasos", label: "Próximos pasos" },
] as const;

export const LANDING_SECTIONS: readonly LandingSection[] = [
  {
    id: "contexto",
    menuLabel: "Contexto",
    heading: "Contexto",
    content: [
      {
        type: "paragraph",
        text: "Este diagnóstico es el primer paso para construir un sistema operativo con IA en Lahinna Store / Lahinna Travel: contenido, atención y ventas más eficientes y medibles. La meta: reducir fricción, estandarizar lo repetible y liberar al equipo para lo que genera valor.",
      },
      {
        type: "list",
        items: [
          "Producción de contenidos",
          "Servicio al cliente",
          "Ventas",
          "Y otros procesos que se identifiquen",
        ],
      },
    ],
  },
  {
    id: "fases",
    menuLabel: "Fases",
    heading: "Fases",
    content: [
      { type: "subheading", text: "Fase 1: Diagnóstico" },
      {
        type: "paragraph",
        text: "Entender a fondo cómo operan ambos negocios hoy para identificar a partir del conocimiento de las necesidades, expectativas y procesos actuales oportunidades en donde la IA puedes aportar significativamente al crecimiento, operación y gestión de los negocios.",
      },
      { type: "paragraph", text: "Entregables:" },
      {
        type: "paragraph",
        text: "Plan o ruta de trabajo para decidir qué sí vale la pena implementar y en qué orden.",
      },
      { type: "subheading", text: "Fase 2: Implementación" },
      {
        type: "paragraph",
        text: "Proceso de formación en inteligencia artificial e implementación de los procesos u oportunidades identificadas y seleccionadas.",
      },
    ],
  },
  {
    id: "por-que",
    menuLabel: "Por qué es necesario el diagnóstico?",
    heading: "Por qué es necesario el diagnóstico?",
    content: [
      {
        type: "list",
        items: [
          "Evita implementar IA “por moda” y perder tiempo/plata.",
          "Identifica cuellos de botella y tareas repetitivas.",
          "Define el 80/20: qué implementaciones dan más impacto con menos esfuerzo.",
          "Deja claridad de: alcance, recursos, herramientas y costos estimados.",
        ],
      },
    ],
  },
  {
    id: "alcance",
    menuLabel: "Alcance general (Fase 1)",
    heading: "Alcance general (Fase 1)",
    content: [
      { type: "paragraph", text: "Incluye, por cada negocio:" },
      {
        type: "list",
        items: [
          "Entrevistas de levantamiento.",
          "Auditoría de canales (IG/WhatsApp) y proceso de ventas.",
          "Mapeo del proceso actual (AS-IS).",
          "Identificación y clasificación de oportunidades de IA.",
          "Priorización Impacto vs Esfuerzo.",
          "Ruta de implementación (30/60/90 días) con quick wins.",
        ],
      },
    ],
  },
  {
    id: "entregables",
    menuLabel: "Entregables",
    heading: "Entregables",
    content: [
      { type: "paragraph", text: "Por cada negocio:" },
      {
        type: "list",
        items: [
          "Mapa del proceso actual (AS-IS)",
          "Mapa de oportunidades de IA (ventas, ops, marketing, servicio)",
          "Matriz Impacto vs Esfuerzo (priorización)",
          "Ruta de implementación 30/60/90 días",
        ],
      },
      { type: "paragraph", text: "Requerimientos por iniciativa:" },
      {
        type: "list",
        items: [
          "datos necesarios",
          "herramientas sugeridas",
          "nivel de complejidad",
          "estimación de esfuerzo (bajo/medio/alto)",
        ],
      },
      {
        type: "paragraph",
        text: "Recomendación de “siguiente fase” (opcional): 2–3 iniciativas para implementar primero",
      },
    ],
  },
  {
    id: "cronograma",
    menuLabel: "Cronograma de Fase 1",
    heading: "Cronograma de Fase 1",
    content: [
      {
        type: "list",
        items: [
          "Semana 1: entrevistas + recolección de insumos",
          "Semana 2: auditoría + mapeo + oportunidades",
          "Semana 3: priorización + roadmap + presentación final",
        ],
      },
      {
        type: "paragraph",
        text: "Duración estimada: 2–3 semanas (dependiendo de disponibilidad y entrega de insumos)",
      },
    ],
  },
  {
    id: "sesiones",
    menuLabel: "Sesiones incluidas",
    heading: "Sesiones incluidas",
    content: [
      {
        type: "list",
        items: [
          "1 sesión kickoff o reunión de inicio: (60–90 min)",
          "2–4 entrevistas x negocio (45–60 min c/u)",
          "1 sesión de entrega y alineación de roadmap (60–90 min)",
        ],
      },
    ],
  },
  {
    id: "no-incluye",
    menuLabel: "Qué NO incluye  esta propuesta",
    heading: "Qué NO incluye  esta propuesta",
    content: [
      {
        type: "list",
        items: [
          "Construcción de agentes o automatizaciones.",
          "Desarrollo de apps.",
          "Integraciones con sistemas externos.",
          "Gestión de pauta o producción de contenido.",
          "Soporte operativo diario.",
        ],
      },
    ],
  },
  {
    id: "fase-2",
    menuLabel: "Fase 2",
    heading: "Fase 2",
    content: [
      { type: "subheading", text: "Implementación guiada" },
      {
        type: "paragraph",
        text: "Con base en el plan de implementación, se puede cotizar e implementar las iniciativas priorizadas.",
      },
      {
        type: "paragraph",
        text: "Importante: el alcance y precio de Fase 2 solo se define después del diagnóstico, porque depende de:",
      },
      {
        type: "list",
        items: [
          "complejidad real",
          "herramientas disponibles",
          "volumen de operación",
          "prioridades del negocio",
        ],
      },
    ],
  },
  {
    id: "inversion",
    menuLabel: "Inversión",
    heading: "Inversión",
    content: [
      {
        type: "list",
        items: [
          "Fase 1: Diagnóstico para los 2 negocios: COP $ 3.720.000",
          "Forma de pago: 60% inicio / 40% entrega",
          "Descuento por 100% pago anticipado: $ 3.400.000",
          "Inicio estimado: ____ (según agenda y entrega de insumos)",
        ],
      },
    ],
  },
  {
    id: "proximos-pasos",
    menuLabel: "Próximos pasos",
    heading: "Próximos pasos",
    content: [
      {
        type: "list",
        items: [
          "Aprobación de propuesta (Fase 1)",
          "Pago inicial",
          "Agenda de entrevistas + checklist de insumos",
          "Ejecución diagnóstico",
          "Entrega roadmap y decisión sobre Fase 2",
        ],
      },
    ],
  },
] as const;

export const CANONICAL_LINES = [
  "Diagnóstico / Implementación Inteligencia Artificial",
  "Lahinna Store / Lahinna Travel",
  "Contexto",
  "Este diagnóstico es el primer paso para construir un sistema operativo con IA en Lahinna Store / Lahinna Travel: contenido, atención y ventas más eficientes y medibles. La meta: reducir fricción, estandarizar lo repetible y liberar al equipo para lo que genera valor.",
  "Producción de contenidos",
  "Servicio al cliente",
  "Ventas",
  "Y otros procesos que se identifiquen",
  "Fases",
  "Fase 1: Diagnóstico",
  "Entender a fondo cómo operan ambos negocios hoy para identificar a partir del conocimiento de las necesidades, expectativas y procesos actuales oportunidades en donde la IA puedes aportar significativamente al crecimiento, operación y gestión de los negocios.",
  "Entregables:",
  "Plan o ruta de trabajo para decidir qué sí vale la pena implementar y en qué orden.",
  "Fase 2: Implementación",
  "Proceso de formación en inteligencia artificial e implementación de los procesos u oportunidades identificadas y seleccionadas.",
  "Por qué es necesario el diagnóstico?",
  "Evita implementar IA “por moda” y perder tiempo/plata.",
  "Identifica cuellos de botella y tareas repetitivas.",
  "Define el 80/20: qué implementaciones dan más impacto con menos esfuerzo.",
  "Deja claridad de: alcance, recursos, herramientas y costos estimados.",
  "Alcance general (Fase 1)",
  "Incluye, por cada negocio:",
  "Entrevistas de levantamiento.",
  "Auditoría de canales (IG/WhatsApp) y proceso de ventas.",
  "Mapeo del proceso actual (AS-IS).",
  "Identificación y clasificación de oportunidades de IA.",
  "Priorización Impacto vs Esfuerzo.",
  "Ruta de implementación (30/60/90 días) con quick wins.",
  "Entregables",
  "Por cada negocio:",
  "Mapa del proceso actual (AS-IS)",
  "Mapa de oportunidades de IA (ventas, ops, marketing, servicio)",
  "Matriz Impacto vs Esfuerzo (priorización)",
  "Ruta de implementación 30/60/90 días",
  "Requerimientos por iniciativa:",
  "datos necesarios",
  "herramientas sugeridas",
  "nivel de complejidad",
  "estimación de esfuerzo (bajo/medio/alto)",
  "Recomendación de “siguiente fase” (opcional): 2–3 iniciativas para implementar primero",
  "Cronograma de Fase 1",
  "Semana 1: entrevistas + recolección de insumos",
  "Semana 2: auditoría + mapeo + oportunidades",
  "Semana 3: priorización + roadmap + presentación final",
  "Duración estimada: 2–3 semanas (dependiendo de disponibilidad y entrega de insumos)",
  "Sesiones incluidas",
  "1 sesión kickoff o reunión de inicio: (60–90 min)",
  "2–4 entrevistas x negocio (45–60 min c/u)",
  "1 sesión de entrega y alineación de roadmap (60–90 min)",
  "Qué NO incluye  esta propuesta",
  "Construcción de agentes o automatizaciones.",
  "Desarrollo de apps.",
  "Integraciones con sistemas externos.",
  "Gestión de pauta o producción de contenido.",
  "Soporte operativo diario.",
  "Fase 2",
  "Implementación guiada",
  "Con base en el plan de implementación, se puede cotizar e implementar las iniciativas priorizadas.",
  "Importante: el alcance y precio de Fase 2 solo se define después del diagnóstico, porque depende de:",
  "complejidad real",
  "herramientas disponibles",
  "volumen de operación",
  "prioridades del negocio",
  "Inversión",
  "Fase 1: Diagnóstico para los 2 negocios: COP $ 3.720.000",
  "Forma de pago: 60% inicio / 40% entrega",
  "Descuento por 100% pago anticipado: $ 3.400.000",
  "Inicio estimado: ____ (según agenda y entrega de insumos)",
  "Próximos pasos",
  "Aprobación de propuesta (Fase 1)",
  "Pago inicial",
  "Agenda de entrevistas + checklist de insumos",
  "Ejecución diagnóstico",
  "Entrega roadmap y decisión sobre Fase 2",
] as const;
