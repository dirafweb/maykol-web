// Marca "X" de Xentris: dos hebras en S cruzadas, con patas verticales de
// remate plano (igual que el logotipo oficial de aplicaciones). Monocroma:
// usa `currentColor` por defecto, así se adapta al color de texto del contexto
// (nav, footer, favicon). `color` permite forzar un color fijo si hace falta.

export function XentrisMark({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <g
        fill="none"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="butt"
        strokeLinejoin="round"
      >
        {/* hebra superior-izquierda → inferior-derecha */}
        <path d="M20 13 C 20 44, 80 56, 80 87" />
        {/* hebra superior-derecha → inferior-izquierda (rotación 180°) */}
        <path d="M80 13 C 80 44, 20 56, 20 87" />
      </g>
    </svg>
  );
}
