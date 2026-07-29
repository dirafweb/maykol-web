// Confeti autónomo (sin dependencias): dibuja partículas en un canvas a pantalla
// completa, las anima con gravedad + rotación y se autolimpia. Respeta
// prefers-reduced-motion. Colores en la paleta mono de la marca + acento.

type ConfettiOpts = {
  /** Explosión más grande/larga para el momento "¡ganaste!". */
  intense?: boolean;
  /** Origen del disparo en coords de viewport (px). Por defecto, centro-abajo. */
  origin?: { x: number; y: number };
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rot: number;
  vrot: number;
  life: number;
};

function brandColors(): string[] {
  // Lee el color de texto y el acento del tema activo, para que el confeti
  // contraste tanto en oscuro (blanco) como en claro (negro). Grises medios
  // (#a1a1aa/#71717a) se leen bien sobre ambos fondos.
  let text = "#f5f5f6";
  let accent = "#ffffff";
  try {
    const cs = getComputedStyle(document.documentElement);
    const t = cs.getPropertyValue("--text").trim();
    const a = cs.getPropertyValue("--accent").trim();
    if (t) text = t;
    if (a) accent = a;
  } catch {
    // ignora: usamos los fallbacks
  }
  return [text, accent, "#a1a1aa", "#71717a", text];
}

export function fireConfetti(opts: ConfettiOpts = {}) {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const { intense = false } = opts;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth;
  const H = window.innerHeight;

  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "60",
  } as CSSStyleDeclaration);
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const colors = brandColors();
  const origin = opts.origin ?? { x: W / 2, y: H * 0.62 };
  const count = intense ? 160 : 70;
  const power = intense ? 17 : 13;

  const particles: Particle[] = Array.from({ length: count }, () => {
    // Disparo hacia arriba con abanico; ángulo centrado en -90° (arriba).
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * (intense ? 1.5 : 1.1);
    const speed = power * (0.5 + Math.random());
    return {
      x: origin.x + (Math.random() - 0.5) * 40,
      y: origin.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 5 + Math.random() * 6,
      color: colors[(Math.random() * colors.length) | 0],
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.4,
      life: 1,
    };
  });

  const gravity = 0.32;
  const drag = 0.992;
  let raf = 0;

  function frame() {
    ctx!.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of particles) {
      p.vx *= drag;
      p.vy = p.vy * drag + gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life -= 0.008;
      if (p.life <= 0 || p.y > H + 40) continue;
      alive++;
      ctx!.save();
      ctx!.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx!.translate(p.x, p.y);
      ctx!.rotate(p.rot);
      ctx!.fillStyle = p.color;
      ctx!.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx!.restore();
    }
    if (alive > 0) {
      raf = requestAnimationFrame(frame);
    } else {
      cancelAnimationFrame(raf);
      canvas.remove();
    }
  }
  raf = requestAnimationFrame(frame);
}
