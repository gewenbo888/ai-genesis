"use client";

import { T, useLang } from "./lang";
import { CAPACITIES } from "./content";

const SERIES = [
  { key: "animal" as const, label: { en: "Animal", zh: "动物" }, color: "#22d3ee" },
  { key: "human" as const, label: { en: "Human", zh: "人类" }, color: "#5aa2ff" },
  { key: "ai" as const, label: { en: "Frontier AI", zh: "前沿 AI" }, color: "#9b5cff" },
];

export default function IntelligenceModel() {
  const { lang } = useLang();
  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* the formula */}
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-center">
        <span className="display text-xl text-ghost-50 md:text-2xl">{lang === "zh" ? "智能容量" : "Intelligence Capacity"}</span>
        <span className="display text-xl text-ion-400 md:text-2xl">=</span>
        {CAPACITIES.map((c, i) => (
          <span key={c.sym} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-ion-500/30 bg-void-900 mono text-ion-300">{c.sym}</span>
            {i < CAPACITIES.length - 1 && <span className="ion-text display text-lg">+</span>}
          </span>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ghost-500">
        <T v={{
          en: "A working definition: intelligence is not one thing but a sum of capacities. Each evolved separately, and each can be built. No system maxes them all — the shape of a mind is which terms it weighs most.",
          zh: "一个可操作的定义：智能并非单一之物，而是诸多能力之和。每一项都独立演化，每一项都可被构建。没有任何系统能让它们全部拉满——一个心智的形状，正在于它最看重哪些项。",
        }} />
      </p>

      <div className="mt-7 h-px rule-ion opacity-50" />

      {/* legend */}
      <div className="mt-6 mb-4 flex flex-wrap justify-center gap-5">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-2 text-sm text-ghost-300">
            <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} /><T v={s.label} />
          </span>
        ))}
      </div>

      {/* grouped capacity bars */}
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {CAPACITIES.map((c) => (
          <div key={c.sym}>
            <div className="flex items-baseline justify-between">
              <span className={`text-sm text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}>
                <span className="mono mr-2 text-ion-400">{c.sym}</span><T v={c.name} />
              </span>
              <span className="text-[0.68rem] text-ghost-500"><T v={c.gloss} /></span>
            </div>
            <div className="mt-2 space-y-1">
              {SERIES.map((s) => (
                <div key={s.key} className="flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-void-700">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c[s.key]}%`, background: s.color, boxShadow: `0 0 8px ${s.color}66` }} />
                  </div>
                  <span className="mono w-7 text-right text-[0.6rem] text-ghost-500">{c[s.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
