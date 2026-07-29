import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 text-center">
      <p className="mono-eyebrow">Error 404</p>
      <h1 className="mt-4 text-6xl font-bold">
        Página no encontrada<span className="text-[var(--accent)]">.</span>
      </h1>
      <p className="mt-4 text-[var(--text-dim)]">
        Esta ruta no existe. Volvamos a un lugar seguro.
      </p>
      <Link href="/" className="btn-accent mt-8">
        Ir al inicio
      </Link>
    </main>
  );
}
