// ============================================================
//  BLOG — contenido estructurado (una sola fuente de verdad).
//  Cada post son BLOQUES TIPADOS. El mismo dato alimenta:
//    1. el render (ArticleBody)             2. la IA (/api/blog-ask)
//    3. el text-to-speech (postPlainText)   4. el JSON-LD BlogPosting
//
//  BILINGÜE: cada post existe en postsEs y postsEn con el MISMO slug,
//  los mismos id de encabezado y la misma seed.
//  Para agregar un post, añádelo a las DOS listas.
// ============================================================

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; variant: "info" | "warn"; label?: string; text: string }
  | { type: "quote"; text: string }
  | { type: "figure"; seed: string; caption: string; chip?: string }
  | {
      type: "table";
      head: string[];
      rows: { cells: string[]; highlight?: boolean }[];
    };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  eyebrow: string;
  category: string;
  author: string;
  date: string; // ISO
  dateLabel: string;
  readTime: string;
  tags: string[];
  seed: string;
  toc: { id: string; label: string }[];
  blocks: Block[];
};

export const postsEs: Post[] = [
  {
    slug: "entregar-proyectos-a-tiempo",
    title: "Cómo entregar proyectos a tiempo sin quemar al equipo",
    excerpt:
      "La entrega puntual no es cuestión de trabajar más horas, sino de decidir mejor. Cinco prácticas ágiles que uso como Project Manager.",
    eyebrow: "Gestión de proyectos · Agilidad",
    category: "Gestión",
    author: "Maykol Osorio",
    date: "2026-07-01",
    dateLabel: "Julio 2026",
    readTime: "6 min",
    tags: ["Agile", "Scrum", "Delivery", "Liderazgo"],
    seed: "entregar-proyectos-a-tiempo",
    toc: [
      { id: "el-problema", label: "El problema real" },
      { id: "prioridad", label: "Prioridad brutal" },
      { id: "iteraciones", label: "Iteraciones cortas" },
      { id: "riesgos", label: "Riesgos temprano" },
      { id: "conclusion", label: "En resumen" },
    ],
    blocks: [
      {
        type: "p",
        text: "Todo Project Manager conoce esta escena: faltan dos semanas para la entrega y el alcance sigue creciendo. La reacción instintiva es **pedir más horas**. Casi siempre es la decisión equivocada.",
      },
      {
        type: "h2",
        id: "el-problema",
        text: "El problema real no es el tiempo",
      },
      {
        type: "p",
        text: "Un proyecto que se retrasa rara vez falla por falta de horas. Falla por decisiones que se tomaron tarde: prioridades difusas, dependencias que nadie mapeó y riesgos que se ignoraron hasta que explotaron.",
      },
      {
        type: "callout",
        variant: "info",
        label: "En corto:",
        text: "Entregar a tiempo es un problema de decisiones, no de esfuerzo. Se gana antes de escribir la primera línea de código.",
      },
      {
        type: "h2",
        id: "prioridad",
        text: "Prioridad brutal",
      },
      {
        type: "p",
        text: "No todo lo que está en el backlog tiene que salir en la primera entrega. La pregunta correcta no es qué podemos hacer, sino qué pasa si esto no está el día del lanzamiento.",
      },
      {
        type: "ul",
        items: [
          "Separa lo imprescindible de lo deseable, sin excepciones.",
          "Cada funcionalidad nueva desplaza a otra: hazlo visible ante el stakeholder.",
          "Un alcance más pequeño y entregado vence a uno grande y prometido.",
        ],
      },
      {
        type: "figure",
        seed: "matriz-prioridad",
        chip: "MoSCoW",
        caption: "Priorizar es decidir qué NO se hace en esta iteración.",
      },
      {
        type: "h2",
        id: "iteraciones",
        text: "Iteraciones cortas, entregas frecuentes",
      },
      {
        type: "p",
        text: "Las iteraciones de una o dos semanas convierten un riesgo enorme y lejano en muchos riesgos pequeños y visibles. Si algo va mal, lo sabes en días, no en meses.",
      },
      {
        type: "quote",
        text: "No puedes gestionar lo que no puedes ver. Las entregas frecuentes son, ante todo, un mecanismo de visibilidad.",
      },
      {
        type: "h2",
        id: "riesgos",
        text: "Los riesgos se cazan temprano",
      },
      {
        type: "table",
        head: ["Enfoque", "Cuándo aparece el riesgo", "Costo de arreglarlo"],
        rows: [
          { cells: ["Cascada", "Al final", "Altísimo"] },
          { cells: ["Ágil, iterativo", "Cada sprint", "Bajo"], highlight: true },
        ],
      },
      {
        type: "p",
        text: "Dedicar quince minutos por sprint a nombrar riesgos, aunque suenen improbables, evita la mayoría de las crisis de última hora.",
      },
      {
        type: "h2",
        id: "conclusion",
        text: "En resumen",
      },
      {
        type: "p",
        text: "Entregar a tiempo no es un acto heroico del final, es el resultado de decisiones ordinarias tomadas bien y a tiempo: **priorizar sin miedo, iterar corto y mirar los riesgos de frente**. El equipo lo agradece, y el cliente también.",
      },
    ],
  },
  {
    slug: "como-llegue-a-xentris",
    title: "Cómo llegué a Xentris: de un GPT de trading a una empresa de tecnología",
    excerpt:
      "No empezó con un plan de negocio, sino con un amigo, un GPT de trading y muchas ganas de resolver. Esta es la historia de cómo se formó Xentris.",
    eyebrow: "Xentris · Origen",
    category: "Historia",
    author: "Maykol Osorio",
    date: "2026-07-29",
    dateLabel: "Julio 2026",
    readTime: "5 min",
    tags: ["Xentris", "Trading", "Automatización", "IA", "Emprendimiento"],
    seed: "como-llegue-a-xentris",
    toc: [
      { id: "el-inicio", label: "Un GPT de trading" },
      { id: "las-personas", label: "Las personas" },
      { id: "automatizar", label: "Automatizar y corregir" },
      { id: "talento", label: "Sumar talento" },
      { id: "hoy", label: "Xentris hoy" },
    ],
    blocks: [
      {
        type: "p",
        text: "Las mejores cosas rara vez empiezan con un plan perfecto. Xentris empezó con un amigo tocando la puerta, un GPT de trading y la curiosidad de ver hasta dónde podíamos llevarlo.",
      },
      { type: "h2", id: "el-inicio", text: "Todo empezó con un GPT de trading" },
      {
        type: "p",
        text: "Un amigo llegó mostrando algo que lo tenía obsesionado: un GPT que analizaba mercados de trading. No era perfecto, pero tenía una chispa. En lugar de verlo como un juguete, nos preguntamos qué pasaría si lo tratábamos en serio: con método, datos y disciplina de ingeniería.",
      },
      { type: "h2", id: "las-personas", text: "Las personas, antes que la tecnología" },
      {
        type: "p",
        text: "Un modelo no vale nada sin criterio humano detrás. Por el camino conocimos a **Natalia Turizo**, trader, que aportó la lectura real del mercado que a un algoritmo le falta: cuándo confiar en la señal y cuándo desconfiar.",
      },
      {
        type: "p",
        text: "Después llegó **Orlando Polanco**, que creyó en el proyecto y entró como inversor y socio. Su respaldo convirtió una idea de fin de semana en algo que podíamos construir en serio.",
      },
      {
        type: "p",
        text: "Y sumamos la ayuda de **Farid** (farid.com.co) en la parte técnica y de IA, para que lo que imaginábamos se pudiera automatizar de verdad.",
      },
      {
        type: "callout",
        variant: "info",
        label: "La lección:",
        text: "La tecnología abre la puerta, pero es el equipo el que decide si la cruzas. Cada persona trajo algo que a los demás nos faltaba.",
      },
      { type: "h2", id: "automatizar", text: "Automatizar, identificar, corregir" },
      {
        type: "p",
        text: "Con el equipo armado, dejamos de perseguir la señal mágica y empezamos a construir procesos. La meta no era adivinar el mercado, sino **quitar el trabajo manual y hacer visible la oportunidad**.",
      },
      {
        type: "ul",
        items: [
          "Automatizar los procesos repetitivos que nos comían horas.",
          "Identificar oportunidades con datos, no con corazonadas.",
          "Corregir y solucionar en ciclos cortos, aprendiendo de cada error.",
        ],
      },
      {
        type: "quote",
        text: "No buscábamos acertar a la primera. Buscábamos un sistema que corrigiera rápido cuando se equivocaba.",
      },
      { type: "h2", id: "talento", text: "Sumar talento humano" },
      {
        type: "p",
        text: "A medida que el proyecto crecía, la mayor inversión dejó de ser la tecnología y pasó a ser la gente. Empezamos a adquirir talento humano: perfiles que hacían mejor cada pieza y que nos permitían pensar más en grande sin perder el foco.",
      },
      {
        type: "figure",
        seed: "equipo-xentris",
        chip: "XENTRIS",
        caption: "De un GPT prestado a un equipo que construye y sostiene la operación.",
      },
      { type: "h2", id: "hoy", text: "Xentris hoy" },
      {
        type: "p",
        text: "Hoy Xentris es una empresa de tecnología: automatizamos procesos, identificamos oportunidades y resolvemos problemas reales con software y datos. Lo que empezó como la obsesión de un amigo terminó siendo un lugar donde la curiosidad se convierte en producto. Y esto apenas empieza.",
      },
    ],
  },
];

// Traducción: MISMO slug, MISMOS id, MISMA seed.
export const postsEn: Post[] = [
  {
    slug: "entregar-proyectos-a-tiempo",
    title: "How to deliver projects on time without burning out the team",
    excerpt:
      "On-time delivery isn't about working more hours, it's about deciding better. Five agile practices I use as a Project Manager.",
    eyebrow: "Project management · Agility",
    category: "Management",
    author: "Maykol Osorio",
    date: "2026-07-01",
    dateLabel: "July 2026",
    readTime: "6 min",
    tags: ["Agile", "Scrum", "Delivery", "Leadership"],
    seed: "entregar-proyectos-a-tiempo",
    toc: [
      { id: "el-problema", label: "The real problem" },
      { id: "prioridad", label: "Brutal priority" },
      { id: "iteraciones", label: "Short iterations" },
      { id: "riesgos", label: "Risks early" },
      { id: "conclusion", label: "In short" },
    ],
    blocks: [
      {
        type: "p",
        text: "Every Project Manager knows this scene: two weeks to the deadline and the scope keeps growing. The instinctive reaction is to **ask for more hours**. It's almost always the wrong call.",
      },
      { type: "h2", id: "el-problema", text: "The real problem isn't time" },
      {
        type: "p",
        text: "A late project rarely fails for lack of hours. It fails because of decisions made too late: fuzzy priorities, dependencies no one mapped and risks ignored until they exploded.",
      },
      {
        type: "callout",
        variant: "info",
        label: "In short:",
        text: "Delivering on time is a decision problem, not an effort problem. It's won before the first line of code.",
      },
      { type: "h2", id: "prioridad", text: "Brutal priority" },
      {
        type: "p",
        text: "Not everything in the backlog has to ship in the first release. The right question isn't what we can do, but what happens if this isn't there on launch day.",
      },
      {
        type: "ul",
        items: [
          "Separate the must-haves from the nice-to-haves, no exceptions.",
          "Every new feature displaces another: make it visible to the stakeholder.",
          "A smaller scope that ships beats a big one that's only promised.",
        ],
      },
      {
        type: "figure",
        seed: "matriz-prioridad",
        chip: "MoSCoW",
        caption: "Prioritizing is deciding what NOT to do in this iteration.",
      },
      { type: "h2", id: "iteraciones", text: "Short iterations, frequent delivery" },
      {
        type: "p",
        text: "One or two week iterations turn one huge, distant risk into many small, visible ones. If something goes wrong, you know in days, not months.",
      },
      {
        type: "quote",
        text: "You can't manage what you can't see. Frequent delivery is, above all, a visibility mechanism.",
      },
      { type: "h2", id: "riesgos", text: "Risks are hunted early" },
      {
        type: "table",
        head: ["Approach", "When risk appears", "Cost to fix"],
        rows: [
          { cells: ["Waterfall", "At the end", "Very high"] },
          { cells: ["Agile, iterative", "Every sprint", "Low"], highlight: true },
        ],
      },
      {
        type: "p",
        text: "Spending fifteen minutes per sprint naming risks, even unlikely ones, prevents most last-minute crises.",
      },
      { type: "h2", id: "conclusion", text: "In short" },
      {
        type: "p",
        text: "Delivering on time isn't a heroic act at the end, it's the result of ordinary decisions made well and on time: **prioritize fearlessly, iterate short and face risks head-on**. The team appreciates it, and so does the client.",
      },
    ],
  },
  {
    slug: "como-llegue-a-xentris",
    title: "How I got to Xentris: from a trading GPT to a technology company",
    excerpt:
      "It didn't start with a business plan, but with a friend, a trading GPT and a real drive to solve problems. This is the story of how Xentris came together.",
    eyebrow: "Xentris · Origin",
    category: "Story",
    author: "Maykol Osorio",
    date: "2026-07-29",
    dateLabel: "July 2026",
    readTime: "5 min",
    tags: ["Xentris", "Trading", "Automation", "AI", "Startup"],
    seed: "como-llegue-a-xentris",
    toc: [
      { id: "el-inicio", label: "A trading GPT" },
      { id: "las-personas", label: "The people" },
      { id: "automatizar", label: "Automate and fix" },
      { id: "talento", label: "Adding talent" },
      { id: "hoy", label: "Xentris today" },
    ],
    blocks: [
      {
        type: "p",
        text: "The best things rarely start with a perfect plan. Xentris started with a friend knocking on the door, a trading GPT and the curiosity to see how far we could take it.",
      },
      { type: "h2", id: "el-inicio", text: "It all started with a trading GPT" },
      {
        type: "p",
        text: "A friend showed up with something he was obsessed with: a GPT that analyzed trading markets. It wasn't perfect, but it had a spark. Instead of treating it as a toy, we asked what would happen if we took it seriously: with method, data and engineering discipline.",
      },
      { type: "h2", id: "las-personas", text: "People, before technology" },
      {
        type: "p",
        text: "A model is worthless without human judgment behind it. Along the way we met **Natalia Turizo**, a trader, who brought the real read of the market that an algorithm lacks: when to trust the signal and when to doubt it.",
      },
      {
        type: "p",
        text: "Then came **Orlando Polanco**, who believed in the project and joined as investor and partner. His backing turned a weekend idea into something we could build for real.",
      },
      {
        type: "p",
        text: "And we added the help of **Farid** (farid.com.co) on the technical and AI side, so what we imagined could actually be automated.",
      },
      {
        type: "callout",
        variant: "info",
        label: "The lesson:",
        text: "Technology opens the door, but the team decides whether you walk through it. Each person brought something the rest of us were missing.",
      },
      { type: "h2", id: "automatizar", text: "Automate, identify, fix" },
      {
        type: "p",
        text: "With the team in place, we stopped chasing the magic signal and started building processes. The goal wasn't to guess the market, but to **remove the manual work and make the opportunity visible**.",
      },
      {
        type: "ul",
        items: [
          "Automate the repetitive processes that ate our hours.",
          "Identify opportunities with data, not gut feelings.",
          "Correct and solve in short cycles, learning from every mistake.",
        ],
      },
      {
        type: "quote",
        text: "We weren't trying to be right the first time. We were building a system that corrected fast when it was wrong.",
      },
      { type: "h2", id: "talento", text: "Adding human talent" },
      {
        type: "p",
        text: "As the project grew, the biggest investment stopped being technology and became people. We began acquiring human talent: profiles that did each piece better and let us think bigger without losing focus.",
      },
      {
        type: "figure",
        seed: "equipo-xentris",
        chip: "XENTRIS",
        caption: "From a borrowed GPT to a team that builds and sustains the operation.",
      },
      { type: "h2", id: "hoy", text: "Xentris today" },
      {
        type: "p",
        text: "Today Xentris is a technology company: we automate processes, identify opportunities and solve real problems with software and data. What started as a friend's obsession became a place where curiosity turns into product. And this is only the beginning.",
      },
    ],
  },
];

const byLocale: Record<string, Post[]> = { es: postsEs, en: postsEn };

function listFor(locale?: string): Post[] {
  return byLocale[locale ?? "es"] ?? postsEs;
}

export function getAllPosts(locale?: string): Post[] {
  return listFor(locale);
}

export function getPost(slug: string, locale?: string): Post | undefined {
  return listFor(locale).find((p) => p.slug === slug);
}

// Aplana los bloques a texto corrido. Conecta el contenido con la IA y el TTS.
export function postPlainText(post: Post): string {
  const strip = (s: string) => s.replace(/\*\*/g, "");
  const parts: string[] = [post.title, post.excerpt];

  for (const b of post.blocks) {
    switch (b.type) {
      case "p":
      case "h2":
      case "h3":
      case "quote":
        parts.push(strip(b.text));
        break;
      case "ul":
        parts.push(b.items.map(strip).join(". "));
        break;
      case "callout":
        parts.push(`${b.label ? b.label + " " : ""}${strip(b.text)}`);
        break;
      case "figure":
        parts.push(b.caption);
        break;
      case "table":
        parts.push(
          `${b.head.join(" | ")}. ` +
            b.rows.map((r) => r.cells.join(" | ")).join(". ")
        );
        break;
    }
  }

  return parts.join("\n");
}
