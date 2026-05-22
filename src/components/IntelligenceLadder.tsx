"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { TIERS } from "./content";

export default function IntelligenceLadder() {
  const { lang } = useLang();
  const [active, setActive] = useState(TIERS.length - 1);
  const n = TIERS.length;
  const W = 1000, Hh = 360, padX = 60, padY = 50;
  const stepX = (W - padX * 2) / (n - 1);
  const xy = (i: number) => ({
    x: padX + i * stepX,
    y: Hh - padY - ((Hh - padY * 2) * i) / (n - 1),
  });
  const path = TIERS.map((_, i) => { const p = xy(i); return `${i === 0 ? "M" : "L"}${p.x},${p.y}`; }).join(" ");

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${Hh}`} className="min-w-[680px] w-full" style={{ height: "auto" }}>
          <defs>
            <linearGradient id="ladderGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#3b87ff" />
              <stop offset="100%" stopColor="#b98cff" />
            </linearGradient>
          </defs>
          {/* baseline grid */}
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1={padX} y1={padY + (Hh - padY * 2) * g} x2={W - padX} y2={padY + (Hh - padY * 2) * g} stroke="rgba(140,192,255,0.06)" strokeWidth={1} />
          ))}
          {/* ascending spine */}
          <path d={path} fill="none" stroke="url(#ladderGrad)" strokeWidth={2.4} className="flow" opacity={0.9} />
          <path d={path} fill="none" stroke="url(#ladderGrad)" strokeWidth={8} opacity={0.12} />
          {/* nodes */}
          {TIERS.map((tier, i) => {
            const p = xy(i);
            const on = i === active;
            return (
              <g key={tier.key} onMouseEnter={() => setActive(i)} className="cursor-pointer">
                <circle cx={p.x} cy={p.y} r={on ? 24 : 16} fill={tier.accent} opacity={on ? 0.16 : 0.08} />
                <circle cx={p.x} cy={p.y} r={on ? 7 : 5} fill={tier.accent} />
                <circle cx={p.x} cy={p.y} r={on ? 7 : 5} fill="none" stroke="#04060c" strokeWidth={1.4} />
                <text x={p.x} y={p.y - 22} textAnchor="middle" className="mono" fontSize={11} fill={on ? "#9bf0fb" : "#6b7c9c"}>
                  {tier.era[lang]}
                </text>
                <text x={p.x} y={Hh - 14} textAnchor="middle" fontSize={12} fill={on ? "#e4ecfb" : "#9fb1d2"} className={lang === "zh" ? "zh" : "display"} style={{ fontWeight: 600 }}>
                  {tier.name[lang]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div key={active} className="lang-fade mt-4 flex items-start gap-3 rounded-xl border border-ion-500/20 bg-void-900/60 p-4">
        <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: TIERS[active].accent, boxShadow: `0 0 12px ${TIERS[active].accent}` }} />
        <div>
          <div className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}>
            {TIERS[active].era[lang]} · <T v={TIERS[active].name} />
          </div>
          <p className="mt-1 text-sm leading-relaxed text-ghost-300"><T v={TIERS[active].gain} /></p>
        </div>
      </div>
    </div>
  );
}
