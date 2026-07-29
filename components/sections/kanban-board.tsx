"use client";

import { useMemo, useRef, useState } from "react";
import { useI18n } from "@/components/i18n";
import { fireConfetti } from "@/components/confetti";

type Card = { id: string; col: string; title: string; tag: string; priority: string };

// Prioridad en escala de grises vía tokens: más contraste = más prioridad.
// Usa las variables del tema para que funcione en claro y oscuro.
const PRIORITY_DOT: Record<string, string> = {
  high: "var(--text)",
  med: "var(--text-dim)",
  low: "var(--text-faint)",
};

export function KanbanBoard() {
  const { c } = useI18n();
  const k = c.kanban;

  // Estado: mapa cardId -> columnId (arranca desde el contenido).
  const initial = useMemo(
    () => Object.fromEntries(k.cards.map((card) => [card.id, card.col])),
    [k.cards]
  );
  const [placement, setPlacement] = useState<Record<string, string>>(initial);
  const [dragId, setDragId] = useState<string | null>(null);
  const [hoverCol, setHoverCol] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const colIds = k.columns.map((col) => col.id);
  const doneId = colIds[colIds.length - 1];
  const allDone = k.cards.every((card) => placement[card.id] === doneId);

  function move(cardId: string, toCol: string) {
    const wasDone = placement[cardId] === doneId;
    setPlacement((p) => ({ ...p, [cardId]: toCol }));
    // ¡Confeti al llegar a "Hecho"! Intenso si con esta jugada quedan todas hechas.
    if (toCol === doneId && !wasDone) {
      const nowAllDone = k.cards.every(
        (card) => card.id === cardId || placement[card.id] === doneId
      );
      fireConfetti({ intense: nowAllDone });
    }
  }
  function shift(cardId: string, dir: 1 | -1) {
    const cur = colIds.indexOf(placement[cardId]);
    const next = Math.min(colIds.length - 1, Math.max(0, cur + dir));
    move(cardId, colIds[next]);
  }
  function reset() {
    setPlacement(initial);
  }

  return (
    <section id="agile" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mono-eyebrow">{k.eyebrow}</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="mt-3 max-w-2xl text-4xl font-bold sm:text-5xl">{k.title}</h2>
          <button
            onClick={reset}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-dim)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            ↺ {k.resetLabel}
          </button>
        </div>
        <p className="mt-4 max-w-2xl text-[var(--text-dim)]">{k.subtitle}</p>
        <p className="mt-2 font-mono text-sm text-[var(--accent)]">
          {allDone ? k.doneLabel : k.hint}
        </p>

        <div ref={boardRef} className="mt-8 grid gap-4 sm:grid-cols-3">
          {k.columns.map((col) => {
            const cards = k.cards.filter((card) => placement[card.id] === col.id);
            const isHover = hoverCol === col.id;
            return (
              <div
                key={col.id}
                onDragOver={(e) => {
                  e.preventDefault();
                  setHoverCol(col.id);
                }}
                onDragLeave={() => setHoverCol((h) => (h === col.id ? null : h))}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragId) move(dragId, col.id);
                  setDragId(null);
                  setHoverCol(null);
                }}
                className={`rounded-2xl border p-3 transition-colors ${
                  isHover
                    ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_7%,transparent)]"
                    : "border-[var(--border)] bg-[var(--bg-elev)]"
                }`}
              >
                <div className="flex items-center justify-between px-1 pb-3">
                  <span className="font-heading text-sm font-semibold uppercase tracking-wide text-[var(--text)]">
                    {col.name}
                  </span>
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[var(--surface)] px-2 text-xs text-[var(--text-faint)]">
                    {cards.length}
                  </span>
                </div>

                <div className="flex min-h-[80px] flex-col gap-3">
                  {cards.map((card) => {
                    const idx = colIds.indexOf(col.id);
                    return (
                      <div
                        key={card.id}
                        draggable
                        onDragStart={() => setDragId(card.id)}
                        onDragEnd={() => {
                          setDragId(null);
                          setHoverCol(null);
                        }}
                        className={`group cursor-grab rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm transition active:cursor-grabbing ${
                          dragId === card.id ? "opacity-50" : "hover:border-[var(--accent)]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ background: PRIORITY_DOT[card.priority] }}
                            title={k.priorityLabels[card.priority as "high" | "med" | "low"]}
                          />
                          <p className="flex-1 text-sm font-medium text-[var(--text)]">
                            {card.title}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="rounded-full bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--accent)]">
                            {card.tag}
                          </span>
                          {/* Flechas para móvil / accesibilidad */}
                          <div className="flex gap-1">
                            <button
                              onClick={() => shift(card.id, -1)}
                              disabled={idx === 0}
                              aria-label="← mover"
                              className="grid h-7 w-7 place-items-center rounded-lg text-[var(--text-faint)] transition hover:bg-[var(--bg)] hover:text-[var(--text)] disabled:opacity-30"
                            >
                              ←
                            </button>
                            <button
                              onClick={() => shift(card.id, 1)}
                              disabled={idx === colIds.length - 1}
                              aria-label="→ mover"
                              className="grid h-7 w-7 place-items-center rounded-lg text-[var(--text-faint)] transition hover:bg-[var(--bg)] hover:text-[var(--text)] disabled:opacity-30"
                            >
                              →
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
