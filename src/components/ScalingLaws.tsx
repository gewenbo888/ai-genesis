"use client";

import { useState } from "react";
import { T, useLang } from "./lang";
import { SCALE_MODELS, EMERGENT } from "./content";

export default function ScalingLaws() {
  const { lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const W = 1000, Hh = 420, padL = 60, padR = 30, padT = 30, padB = 60;
  const lo = 4, hi = 26;
  const X = (logF: number) => padL + ((logF - lo) / (hi - lo)) * (W - padL - padR);
  const Yc = (v: number) => padT + (1 - v) * (Hh - padT - padB); // capability 0..1 from top
  // smooth loss curve (descending): loss ~ A * flop^-b
  const lossAt = (logF: number) => Math.pow(10, -0.06 * (logF - lo)) * 0.9 + 0.05;
  const capAt = (logF: number) => 1 - lossAt(logF); // proxy capability

  const lossPath = Array.from({ length: 60 }, (_, i) => {
    const lf = lo + ((hi - lo) * i) / 59;
    const v = lossAt(lf);
    return `${i === 0 ? "M" : "L"}${X(lf)},${Yc(1 - v)}`;
  }).join(" ");
  // emergent step capability
  const capPath = Array.from({ length: 60 }, (_, i) => {
    const lf = lo + ((hi - lo) * i) / 59;
    const frac = (lf - lo) / (hi - lo);
    // sum of sigmoids at each emergent threshold
    let v = 0.05;
    EMERGENT.forEach((e) => { v += (0.2 / (1 + Math.exp(-26 * (frac - e.at)))); });
    v = Math.min(0.98, v);
    return `${i === 0 ? "M" : "L"}${X(lf)},${Yc(v)}`;
  }).join(" ");

  const fmt = (p: number) => p >= 1e9 ? `${(p / 1e9).toFixed(p >= 1e11 ? 0 : 1)}B` : p >= 1e6 ? `${(p / 1e6).toFixed(0)}M` : p >= 1e3 ? `${(p / 1e3).toFixed(0)}K` : `${p}`;

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${Hh}`} className="min-w-[680px] w-full">
          <defs>
            <linearGradient id="capFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(59,135,255,0.28)" />
              <stop offset="100%" stopColor="rgba(59,135,255,0)" />
            </linearGradient>
          </defs>
          {/* grid */}
          {[0, 0.25, 0.5, 0.75, 1].map((g) => (
            <g key={g}>
              <line x1={padL} y1={Yc(g)} x2={W - padR} y2={Yc(g)} stroke="rgba(140,192,255,0.07)" />
              <text x={padL - 8} y={Yc(g) + 3} textAnchor="end" fontSize={9} fill="#6b7c9c" className="mono">{g.toFixed(2)}</text>
            </g>
          ))}
          <text x={20} y={padT + 6} fontSize={9} fill="#6b7c9c" className="mono" transform={`rotate(-90 20 ${Hh / 2})`} style={{ transformOrigin: "20px " + Hh / 2 + "px" }}>capability →</text>
          <text x={(W) / 2} y={Hh - 18} textAnchor="middle" fontSize={10} fill="#6b7c9c" className="mono">log compute (FLOP) →</text>

          {/* capability area + step curve */}
          <path d={`${capPath} L${X(hi)},${Yc(0)} L${X(lo)},${Yc(0)} Z`} fill="url(#capFill)" />
          <path d={capPath} fill="none" stroke="#5aa2ff" strokeWidth={2.6} />
          {/* smooth predictable loss-derived curve */}
          <path d={lossPath} fill="none" stroke="#9b5cff" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.8} />

          {/* emergent markers */}
          {EMERGENT.map((e, i) => {
            const lf = lo + (hi - lo) * e.at;
            let v = 0.05; EMERGENT.forEach((ee) => { v += 0.2 / (1 + Math.exp(-26 * (e.at - ee.at))); });
            v = Math.min(0.98, v);
            return (
              <g key={i}>
                <line x1={X(lf)} y1={Yc(v)} x2={X(lf)} y2={Yc(0)} stroke="rgba(92,228,245,0.2)" strokeDasharray="2 4" />
                <circle cx={X(lf)} cy={Yc(v)} r={5} fill="#5ce4f5" />
                <text x={X(lf)} y={Yc(v) - 12} textAnchor="middle" fontSize={10} fill="#9bf0fb" className={lang === "zh" ? "zh" : ""}>{e.cap[lang]}</text>
              </g>
            );
          })}

          {/* model era dots */}
          {SCALE_MODELS.map((m, i) => (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="cursor-pointer">
              <circle cx={X(m.logFlop)} cy={Yc(0) + 0} r={hover === i ? 7 : 4.5} fill="#3b87ff" />
              <text x={X(m.logFlop)} y={Yc(0) + 22} textAnchor="middle" fontSize={9} fill={hover === i ? "#8cc0ff" : "#6b7c9c"} className="mono">{m.label}</text>
              {hover === i && (
                <g>
                  <rect x={X(m.logFlop) - 55} y={Yc(0) + 28} width={110} height={34} rx={4} fill="#0b111d" stroke="#3b87ff" />
                  <text x={X(m.logFlop)} y={Yc(0) + 42} textAnchor="middle" fontSize={9} fill="#e4ecfb" className="mono">{m.year} · {fmt(m.params)} params</text>
                  <text x={X(m.logFlop)} y={Yc(0) + 55} textAnchor="middle" fontSize={9} fill="#9bf0fb" className={lang === "zh" ? "zh" : ""}>{m.note[lang]}</text>
                </g>
              )}
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
        <span className="flex items-center gap-2 text-ghost-300"><span className="h-0.5 w-6" style={{ background: "#9b5cff" }} /><T v={{ en: "Predictable scaling (smooth)", zh: "可预测的缩放（平滑）" }} /></span>
        <span className="flex items-center gap-2 text-ghost-300"><span className="h-0.5 w-6" style={{ background: "#5aa2ff" }} /><T v={{ en: "Observed capability (emergent steps)", zh: "观测到的能力（涌现的台阶）" }} /></span>
      </div>
    </div>
  );
}
