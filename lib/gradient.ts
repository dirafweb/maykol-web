// Portada generativa: gradiente DETERMINISTA a partir de una semilla.
// Cero fotos de stock: gratis, siempre en paleta, el mismo artículo se ve igual.
//
// Paleta Devix: verde neón (~92) → violeta (~270), sobre negro.

export function seedGradient(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 997;

  // Rangos ESTRECHOS alrededor de la marca (verde 82..112, violeta 258..288).
  const a = 82 + (h % 30); // 82..111  (verde/lima)
  const b = 258 + ((h * 7) % 30); // 258..287 (violeta)
  const dark1 = "#0d0d0d";
  const dark2 = "#050505";

  return [
    `radial-gradient(120% 120% at 20% 10%, hsl(${a} 90% 55% / 0.5), transparent 55%)`,
    `radial-gradient(120% 120% at 85% 90%, hsl(${b} 85% 60% / 0.5), transparent 55%)`,
    `linear-gradient(135deg, ${dark1}, ${dark2})`,
  ].join(", ");
}
