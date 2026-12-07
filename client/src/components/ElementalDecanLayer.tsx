import { ELEMENTAL_DECANS, elementalDecanAtLongitude, CHALDEAN_FACES } from "@shared/hybrid";
import type { ChartResult, ChartRow } from "../../../server/astronomy";

/** Deterministic personal decans and full doctrine, independent of AI. */
export function ElementalDecanLayer({ chart }: { chart: ChartResult }) {
  const rows = [...chart.movingBodies, chart.northNode, chart.southNode, chart.ascendant, chart.descendant, chart.midheaven, chart.imumCoeli].filter((p): p is ChartRow => Boolean(p));
  return <section className="space-y-4 rounded-2xl border border-amber-300/25 bg-slate-950/80 p-4" aria-label="Elemental family decans">
    <h2 className="font-serif text-xl font-bold text-amber-100">Your Elemental Family Decans</h2>
    <p className="text-sm text-slate-300">Each sign is divided into three 10° sectors, following its own elemental family. Traditional Chaldean faces are displayed separately, not substituted for this layer.</p>
    <div className="grid gap-2 sm:grid-cols-2">{rows.map(row => { const d = elementalDecanAtLongitude(row.longitude); return <article key={row.name} className="rounded-lg border border-white/10 p-3">
      <h3 className="font-semibold text-amber-100">{row.name} · {row.display}</h3><p className="text-sm">{d.label} · House {row.house}</p><p className="text-xs text-slate-400">Chaldean face: {CHALDEAN_FACES[d.index - 1].split(" ")[0]}</p>
    </article>; })}</div>
    <details className="space-y-3"><summary className="cursor-pointer text-amber-100">Complete 36-decan reference</summary>
    <div className="grid gap-2 sm:grid-cols-3">{ELEMENTAL_DECANS.map(d => <div key={d.index} className="rounded-lg border border-white/10 p-2 text-sm"><strong>{d.sign} · {d.decanNumber}</strong><p>{(d.decanNumber - 1) * 10}°–{d.decanNumber * 10}° · {d.subSign} / {d.ruler}</p></div>)}</div></details>
  </section>;
}
