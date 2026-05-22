"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { TIMELINE, WAVE_LABEL, Era } from "./content";

const WAVE_COLOR: Record<Era["wave"], string> = {
  seed: "#6b7c9c",
  symbolic: "#9b5cff",
  connectionist: "#22d3ee",
  deep: "#3b87ff",
  scale: "#5ce4f5",
};

export default function AITimeline() {
  const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const waves = Object.keys(WAVE_LABEL) as Era["wave"][];

  return (
    <div>
      {/* legend */}
      <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2">
        {waves.map((w) => (
          <span key={w} className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-wider text-ghost-300">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: WAVE_COLOR[w] }} />
            <T v={WAVE_LABEL[w]} />
          </span>
        ))}
      </div>

      <div className="relative">
        {/* vertical spine */}
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-cyan-500/50 via-ion-500/40 to-plasma-500/50 md:left-1/2" />
        <div className="space-y-3">
          {TIMELINE.map((e, i) => {
            const c = WAVE_COLOR[e.wave];
            const isOpen = open === i;
            const left = i % 2 === 0;
            return (
              <div key={i} className={`relative pl-8 md:w-1/2 md:pl-0 ${left ? "md:pr-10" : "md:ml-auto md:pl-10"}`}>
                {/* dot */}
                <span
                  className="absolute top-3 z-10 h-3.5 w-3.5 rounded-full border-2 border-void-950 left-0 md:left-auto"
                  style={{ background: c, boxShadow: `0 0 10px ${c}`, ...(left ? { right: -7 } : { left: -7 }) }}
                />
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="holo block w-full rounded-xl p-4 text-left transition"
                  style={{ borderColor: isOpen ? c : undefined }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono text-sm" style={{ color: c }}>{e.year[lang]}</span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-wider text-ghost-500"><T v={WAVE_LABEL[e.wave]} /></span>
                  </div>
                  <div className={`mt-1 display text-base text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={e.title} /></div>
                  {isOpen && <p className="mt-2 text-sm leading-relaxed text-ghost-300 lang-fade"><T v={e.note} /></p>}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
