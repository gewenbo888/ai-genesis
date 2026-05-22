"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { COG_DIMS } from "./content";

export default function CognitionCompare() {
  const { lang } = useLang();
  const [sel, setSel] = useState(0);
  const n = COG_DIMS.length;
  const C = 260, R = 200;
  const ang = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const pt = (i: number, r: number) => ({
    x: C + Math.cos(ang(i)) * R * (r / 100),
    y: C + Math.sin(ang(i)) * R * (r / 100),
  });
  const poly = (key: "human" | "ai") =>
    COG_DIMS.map((d, i) => { const p = pt(i, d[key]); return `${p.x},${p.y}`; }).join(" ");

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-x-auto">
          <svg viewBox={`-58 -16 ${C * 2 + 116} ${C * 2 + 32}`} className="mx-auto w-full max-w-[560px]">
            {/* rings */}
            {[0.25, 0.5, 0.75, 1].map((g) => (
              <polygon
                key={g}
                points={COG_DIMS.map((_, i) => { const p = pt(i, g * 100); return `${p.x},${p.y}`; }).join(" ")}
                fill="none"
                stroke="rgba(140,192,255,0.08)"
              />
            ))}
            {/* spokes + labels */}
            {COG_DIMS.map((d, i) => {
              const edge = pt(i, 100);
              const lab = pt(i, 113);
              return (
                <g key={i}>
                  <line x1={C} y1={C} x2={edge.x} y2={edge.y} stroke="rgba(140,192,255,0.08)" />
                  <text
                    x={lab.x} y={lab.y}
                    textAnchor={Math.abs(lab.x - C) < 12 ? "middle" : lab.x > C ? "start" : "end"}
                    fontSize={11} fill={sel === i ? "#5ce4f5" : "#9fb1d2"}
                    className={`cursor-pointer ${lang === "zh" ? "zh" : ""}`}
                    onMouseEnter={() => setSel(i)}
                  >
                    {d.label[lang]}
                  </text>
                </g>
              );
            })}
            {/* AI polygon */}
            <polygon points={poly("ai")} fill="rgba(155,92,255,0.18)" stroke="#9b5cff" strokeWidth={2} />
            {/* Human polygon */}
            <polygon points={poly("human")} fill="rgba(34,211,238,0.16)" stroke="#22d3ee" strokeWidth={2} />
            {/* selected markers */}
            {(() => {
              const ph = pt(sel, COG_DIMS[sel].human);
              const pa = pt(sel, COG_DIMS[sel].ai);
              return (
                <g>
                  <circle cx={ph.x} cy={ph.y} r={5} fill="#22d3ee" />
                  <circle cx={pa.x} cy={pa.y} r={5} fill="#9b5cff" />
                </g>
              );
            })()}
          </svg>
        </div>

        <div>
          <div className="flex gap-5">
            <span className="flex items-center gap-2 text-sm text-cyan-300"><span className="h-3 w-3 rounded-sm bg-cyan-500" /><T v={{ en: "Human", zh: "人类" }} /></span>
            <span className="flex items-center gap-2 text-sm text-plasma-300"><span className="h-3 w-3 rounded-sm bg-plasma-500" /><T v={{ en: "Frontier AI", zh: "前沿 AI" }} /></span>
          </div>
          <div key={sel} className="lang-fade mt-4 rounded-xl border border-ion-500/20 bg-void-900/60 p-4">
            <div className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={COG_DIMS[sel].label} /></div>
            <div className="mt-2 flex gap-4 font-mono text-xs">
              <span className="text-cyan-300">{lang === "zh" ? "人类" : "Human"} {COG_DIMS[sel].human}</span>
              <span className="text-plasma-300">AI {COG_DIMS[sel].ai}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={COG_DIMS[sel].note} /></p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {COG_DIMS.map((d, i) => (
              <button
                key={i}
                onMouseEnter={() => setSel(i)}
                onClick={() => setSel(i)}
                className={`rounded-md border px-2 py-1.5 text-left text-[0.68rem] transition ${
                  sel === i ? "border-ion-400 bg-ion-500/15 text-ion-200" : "border-ion-500/15 text-ghost-500 hover:text-ion-300"
                } ${lang === "zh" ? "zh" : ""}`}
              >
                {d.label[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
