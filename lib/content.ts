// ============================================================
//  CONTENIDO — TODO el texto visible del sitio, en es / en.
//  Traducir = editar este archivo, nunca los componentes.
//
//  Regla: `es` NO lleva `as const`; `en` se tipa como `typeof es`.
//  Los campos estructurales (icon, url, slug) se repiten igual en
//  ambos idiomas a propósito: son configuración, no traducción.
// ============================================================

import { profile } from "@/lib/profile";
import type { Locale } from "@/lib/i18n";

const es = {
  nav: {
    about: "Sobre mí",
    services: "Servicios",
    agile: "Agile",
    certs: "Certificaciones",
    projects: "Proyectos",
    blog: "Blog",
    contact: "Contacto",
    cta: "Trabajemos juntos",
  },

  // Hero con selector de audiencia: el mismo sitio le habla distinto a cada visitante.
  hero: {
    kicker: "Project Manager · Metodologías ágiles",
    name: profile.name,
    tagline: "Convierto ideas complejas en proyectos que se entregan a tiempo.",
    intro:
      "Soy Maykol Osorio, Project Manager certificado en Xentris. Planifico, coordino y entrego proyectos de tecnología con equipos ágiles, foco en resultados y comunicación clara con cada stakeholder.",
    ctaPrimary: "Hablemos de tu proyecto",
    ctaSecondary: "Ver mis certificaciones",
    voiceHint: "O pregúntale a mi asistente de IA 👇",
  },

  audiences: [
    {
      id: "cliente",
      label: "Soy cliente",
      title: "¿Tienes un proyecto y necesitas que llegue a la meta?",
      text: "Te ayudo a planificarlo, coordinar al equipo y entregarlo con visibilidad total en cada etapa.",
      cta: "Cuéntame tu proyecto",
    },
    {
      id: "reclutador",
      label: "Soy reclutador",
      title: "Buscas un PM que ejecute, no solo que administre.",
      text: "Certificado en Agile y tecnologías emergentes por IBM. Experiencia liderando entregas end-to-end en Xentris.",
      cta: "Ver mi perfil",
    },
    {
      id: "aliado",
      label: "Soy aliado",
      title: "Construyamos algo juntos.",
      text: "Colaboro con equipos de producto y tecnología para llevar iniciativas de la idea a producción.",
      cta: "Conectemos",
    },
  ],

  about: {
    title: "Sobre mí",
    lead: "Gestión de proyectos con método y con gente.",
    body: [
      "Soy Project Manager en Xentris LLC, con base en Barranquilla. Mi trabajo es simple de nombrar y difícil de hacer bien: que los proyectos se entreguen, con el alcance correcto, en el tiempo acordado y con un equipo que quiere repetir la experiencia.",
      "Me formé en metodologías ágiles y tecnologías emergentes con IBM SkillsBuild, y aplico ese marco todos los días: iteraciones cortas, prioridades claras y decisiones basadas en datos, no en suposiciones.",
    ],
    stats: [
      { value: "2+", label: "Certificaciones IBM" },
      { value: "Agile", label: "Marco de trabajo" },
      { value: "100%", label: "Foco en la entrega" },
    ],
  },

  services: {
    title: "En qué te puedo ayudar",
    subtitle: "Del plan a la entrega, sin perder el norte.",
    items: [
      {
        icon: "strategy",
        title: "Gestión de proyectos",
        text: "Planificación, cronograma, presupuesto y control de alcance. Visibilidad clara del avance en cada momento.",
      },
      {
        icon: "sprint",
        title: "Metodologías ágiles",
        text: "Scrum y Kanban aplicados de verdad: iteraciones cortas, entregas frecuentes y mejora continua del equipo.",
      },
      {
        icon: "team",
        title: "Coordinación de equipos",
        text: "Alineo desarrollo, diseño y negocio. Comunicación con stakeholders y gestión de riesgos antes de que sean problemas.",
      },
      {
        icon: "tech",
        title: "Tecnologías emergentes",
        text: "Acompaño la adopción de IA y nuevas tecnologías en proyectos, del piloto a la operación.",
      },
    ],
  },

  kanban: {
    eyebrow: "Metodología ágil, en vivo",
    title: "Así muevo un proyecto",
    subtitle:
      "Este es un tablero real de trabajo. Arrastra las tarjetas entre columnas y siente cómo fluye un sprint. Así gestiono el trabajo con Scrum y Kanban.",
    hint: "Arrastra una tarjeta — o usa las flechas en móvil.",
    resetLabel: "Reiniciar tablero",
    doneLabel: "¡Sprint completado! 🎉",
    priorityLabels: { high: "Alta", med: "Media", low: "Baja" },
    columns: [
      { id: "todo", name: "Por hacer" },
      { id: "doing", name: "En progreso" },
      { id: "done", name: "Hecho" },
    ],
    cards: [
      { id: "c1", col: "todo", title: "Definir alcance del MVP", tag: "Descubrimiento", priority: "high" },
      { id: "c2", col: "todo", title: "Priorizar backlog (MoSCoW)", tag: "Planning", priority: "high" },
      { id: "c3", col: "todo", title: "Estimar historias del sprint", tag: "Estimación", priority: "med" },
      { id: "c4", col: "doing", title: "Daily standup del equipo", tag: "Scrum", priority: "med" },
      { id: "c5", col: "doing", title: "Gestionar riesgos y bloqueos", tag: "Riesgos", priority: "high" },
      { id: "c6", col: "done", title: "Kickoff con stakeholders", tag: "Comunicación", priority: "med" },
      { id: "c7", col: "done", title: "Roadmap aprobado", tag: "Estrategia", priority: "low" },
    ],
  },

  certs: {
    title: "Certificaciones verificables",
    subtitle: "Formación validada por IBM SkillsBuild, con insignia pública en Credly.",
    verifyLabel: "Verificar en Credly",
    seeAll: "Ver todas mis insignias",
  },

  projects: {
    title: "Proyectos y experiencia",
    subtitle: "Una muestra del tipo de iniciativas que lidero. (Editable)",
    items: [
      {
        title: "Entrega de plataforma digital",
        role: "Project Manager",
        text: "Coordinación end-to-end de un producto de software con equipo ágil, del descubrimiento al lanzamiento.",
        tag: "Agile · Delivery",
      },
      {
        title: "Adopción de tecnologías emergentes",
        role: "Project Manager",
        text: "Piloto de herramientas de IA para optimizar procesos internos y medir impacto real en el negocio.",
        tag: "IA · Innovación",
      },
    ],
    note: "TODO: Maykol reemplaza estos con proyectos reales (nombre, rol, resultado, enlace).",
  },

  contact: {
    title: "Trabajemos juntos",
    subtitle: "Cuéntame qué necesitas entregar y te digo cómo lo llevamos a la meta.",
    emailLabel: "Escríbeme",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
    vcardLabel: "Guardar contacto",
    qrTitle: "Escanea y guarda mi contacto",
    qrHint: "Apunta la cámara de tu celular",
    ubicacion: "Barranquilla, Colombia",
  },

  footer: {
    rights: "Todos los derechos reservados.",
    builtWith: "Sitio con asistente de IA propio.",
    brand: "Marca de",
  },

  // ── El asistente de IA (persona + fallback sin API key) ──
  assistant: {
    fabLabel: "Pregúntale a mi IA",
    title: "Asistente de Maykol",
    subtitle: "Pregúntame lo que quieras saber sobre Maykol",
    placeholder: "Escribe tu pregunta…",
    voiceOn: "Modo voz activado",
    voiceOff: "Activar modo voz",
    listening: "Escuchando…",
    send: "Enviar",
    greeting:
      "¡Hola! Soy el asistente de IA de Maykol. Puedo contarte sobre su experiencia como Project Manager, sus certificaciones o cómo podría ayudarte en tu proyecto. ¿Qué te gustaría saber?",
    // Respuestas por palabras clave cuando no hay API key (el sitio nunca se queda mudo).
    fallback: [
      {
        keys: ["certific", "credly", "ibm", "agile explorer", "emerging"],
        answer:
          "Maykol tiene dos certificaciones de IBM SkillsBuild: Agile Explorer (2025) y Explore Emerging Tech (2024), ambas verificables en Credly.",
      },
      {
        keys: ["experiencia", "trabajo", "xentris", "rol", "hace"],
        answer:
          "Maykol es Project Manager en Xentris LLC, en Barranquilla. Planifica, coordina y entrega proyectos de tecnología con equipos ágiles.",
      },
      {
        keys: ["servicio", "ayuda", "puede", "ofrece", "gestion"],
        answer:
          "Te puede ayudar con gestión de proyectos, metodologías ágiles (Scrum, Kanban), coordinación de equipos y adopción de tecnologías emergentes como la IA.",
      },
      {
        keys: ["contacto", "correo", "email", "whatsapp", "contratar", "hablar"],
        answer: `Puedes escribirle a ${profile.email} o por WhatsApp. También está en LinkedIn. ¿Quieres que te comparta el enlace?`,
      },
      {
        keys: ["agil", "scrum", "kanban", "metodolog"],
        answer:
          "Maykol trabaja con metodologías ágiles: iteraciones cortas, entregas frecuentes y mejora continua. Está certificado como Agile Explorer por IBM.",
      },
    ],
    defaultAnswer:
      "Buena pregunta. Puedo contarte sobre la experiencia de Maykol como Project Manager, sus certificaciones de IBM o cómo ayuda en proyectos. Si prefieres, escríbele directo por WhatsApp o correo.",
  },

  blog: {
    title: "Blog",
    subtitle: "Ideas sobre gestión de proyectos, agilidad y tecnología.",
    readTime: "de lectura",
    back: "Volver al blog",
    listen: "Escuchar artículo",
    stopListen: "Detener",
    toc: "Contenido",
    askTitle: "Pregunta sobre este artículo",
    askPlaceholder: "¿Qué quieres saber de este artículo?",
    share: "Compartir",
    empty: "Pronto habrá artículos aquí.",
  },
};

const en: typeof es = {
  nav: {
    about: "About",
    services: "Services",
    agile: "Agile",
    certs: "Certifications",
    projects: "Projects",
    blog: "Blog",
    contact: "Contact",
    cta: "Let's work together",
  },

  hero: {
    kicker: "Project Manager · Agile methodologies",
    name: profile.name,
    tagline: "I turn complex ideas into projects that ship on time.",
    intro:
      "I'm Maykol Osorio, a certified Project Manager at Xentris. I plan, coordinate and deliver technology projects with agile teams, a focus on results and clear communication with every stakeholder.",
    ctaPrimary: "Let's talk about your project",
    ctaSecondary: "See my certifications",
    voiceHint: "Or ask my AI assistant 👇",
  },

  audiences: [
    {
      id: "cliente",
      label: "I'm a client",
      title: "Got a project that needs to reach the finish line?",
      text: "I help you plan it, coordinate the team and deliver it with full visibility at every stage.",
      cta: "Tell me about it",
    },
    {
      id: "reclutador",
      label: "I'm a recruiter",
      title: "Looking for a PM who executes, not just administers.",
      text: "Certified in Agile and emerging tech by IBM. Experience leading end-to-end delivery at Xentris.",
      cta: "See my profile",
    },
    {
      id: "aliado",
      label: "I'm a partner",
      title: "Let's build something together.",
      text: "I work with product and tech teams to take initiatives from idea to production.",
      cta: "Let's connect",
    },
  ],

  about: {
    title: "About me",
    lead: "Project management with method and with people.",
    body: [
      "I'm a Project Manager at Xentris LLC, based in Barranquilla. My job is simple to name and hard to do well: getting projects delivered, with the right scope, on the agreed timeline, and with a team that wants to do it again.",
      "I trained in agile methodologies and emerging technologies with IBM SkillsBuild, and I apply that framework every day: short iterations, clear priorities and data-driven decisions, not guesswork.",
    ],
    stats: [
      { value: "2+", label: "IBM certifications" },
      { value: "Agile", label: "Framework" },
      { value: "100%", label: "Delivery focus" },
    ],
  },

  services: {
    title: "How I can help",
    subtitle: "From plan to delivery, without losing the north star.",
    items: [
      {
        icon: "strategy",
        title: "Project management",
        text: "Planning, schedule, budget and scope control. Clear visibility of progress at any moment.",
      },
      {
        icon: "sprint",
        title: "Agile methodologies",
        text: "Scrum and Kanban applied for real: short iterations, frequent delivery and continuous team improvement.",
      },
      {
        icon: "team",
        title: "Team coordination",
        text: "I align development, design and business. Stakeholder communication and risk management before they become problems.",
      },
      {
        icon: "tech",
        title: "Emerging technologies",
        text: "I support the adoption of AI and new technologies in projects, from pilot to operation.",
      },
    ],
  },

  kanban: {
    eyebrow: "Agile methodology, live",
    title: "This is how I move a project",
    subtitle:
      "A real working board. Drag the cards between columns and feel how a sprint flows. This is how I manage work with Scrum and Kanban.",
    hint: "Drag a card — or use the arrows on mobile.",
    resetLabel: "Reset board",
    doneLabel: "Sprint completed! 🎉",
    priorityLabels: { high: "High", med: "Medium", low: "Low" },
    columns: [
      { id: "todo", name: "To do" },
      { id: "doing", name: "In progress" },
      { id: "done", name: "Done" },
    ],
    cards: [
      { id: "c1", col: "todo", title: "Define the MVP scope", tag: "Discovery", priority: "high" },
      { id: "c2", col: "todo", title: "Prioritize backlog (MoSCoW)", tag: "Planning", priority: "high" },
      { id: "c3", col: "todo", title: "Estimate sprint stories", tag: "Estimation", priority: "med" },
      { id: "c4", col: "doing", title: "Team daily standup", tag: "Scrum", priority: "med" },
      { id: "c5", col: "doing", title: "Manage risks and blockers", tag: "Risks", priority: "high" },
      { id: "c6", col: "done", title: "Kickoff with stakeholders", tag: "Communication", priority: "med" },
      { id: "c7", col: "done", title: "Roadmap approved", tag: "Strategy", priority: "low" },
    ],
  },

  certs: {
    title: "Verifiable certifications",
    subtitle: "Training validated by IBM SkillsBuild, with a public badge on Credly.",
    verifyLabel: "Verify on Credly",
    seeAll: "See all my badges",
  },

  projects: {
    title: "Projects & experience",
    subtitle: "A sample of the kind of initiatives I lead. (Editable)",
    items: [
      {
        title: "Digital platform delivery",
        role: "Project Manager",
        text: "End-to-end coordination of a software product with an agile team, from discovery to launch.",
        tag: "Agile · Delivery",
      },
      {
        title: "Emerging tech adoption",
        role: "Project Manager",
        text: "Pilot of AI tools to optimize internal processes and measure real business impact.",
        tag: "AI · Innovation",
      },
    ],
    note: "TODO: Maykol replaces these with real projects (name, role, result, link).",
  },

  contact: {
    title: "Let's work together",
    subtitle: "Tell me what you need to deliver and I'll tell you how we get it to the finish line.",
    emailLabel: "Email me",
    whatsappLabel: "WhatsApp",
    linkedinLabel: "LinkedIn",
    vcardLabel: "Save contact",
    qrTitle: "Scan to save my contact",
    qrHint: "Point your phone camera",
    ubicacion: "Barranquilla, Colombia",
  },

  footer: {
    rights: "All rights reserved.",
    builtWith: "Site with its own AI assistant.",
    brand: "A brand of",
  },

  assistant: {
    fabLabel: "Ask my AI",
    title: "Maykol's assistant",
    subtitle: "Ask me anything about Maykol",
    placeholder: "Type your question…",
    voiceOn: "Voice mode on",
    voiceOff: "Enable voice mode",
    listening: "Listening…",
    send: "Send",
    greeting:
      "Hi! I'm Maykol's AI assistant. I can tell you about his experience as a Project Manager, his certifications or how he could help with your project. What would you like to know?",
    fallback: [
      {
        keys: ["certific", "credly", "ibm", "agile explorer", "emerging"],
        answer:
          "Maykol holds two IBM SkillsBuild certifications: Agile Explorer (2025) and Explore Emerging Tech (2024), both verifiable on Credly.",
      },
      {
        keys: ["experience", "work", "xentris", "role", "does"],
        answer:
          "Maykol is a Project Manager at Xentris LLC, in Barranquilla. He plans, coordinates and delivers technology projects with agile teams.",
      },
      {
        keys: ["service", "help", "can", "offer", "management"],
        answer:
          "He can help you with project management, agile methodologies (Scrum, Kanban), team coordination and adoption of emerging technologies like AI.",
      },
      {
        keys: ["contact", "email", "whatsapp", "hire", "talk"],
        answer: `You can email him at ${profile.email} or reach him on WhatsApp. He's also on LinkedIn. Want the link?`,
      },
      {
        keys: ["agile", "scrum", "kanban", "method"],
        answer:
          "Maykol works with agile methodologies: short iterations, frequent delivery and continuous improvement. He's certified as an Agile Explorer by IBM.",
      },
    ],
    defaultAnswer:
      "Good question. I can tell you about Maykol's experience as a Project Manager, his IBM certifications or how he helps on projects. If you prefer, reach him directly on WhatsApp or email.",
  },

  blog: {
    title: "Blog",
    subtitle: "Ideas on project management, agility and technology.",
    readTime: "read",
    back: "Back to blog",
    listen: "Listen to article",
    stopListen: "Stop",
    toc: "Contents",
    askTitle: "Ask about this article",
    askPlaceholder: "What do you want to know about this article?",
    share: "Share",
    empty: "Articles coming soon.",
  },
};

export type Content = typeof es;

export function getContent(locale: Locale): Content {
  return locale === "en" ? en : es;
}
