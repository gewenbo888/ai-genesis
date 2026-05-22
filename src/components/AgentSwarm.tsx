"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { AGENT_ROLES } from "./content";

export default function AgentSwarm() {
  const { lang } = useLang();
  const cv = useRef<HTMLCanvasElement>(null);
  const [msgs, setMsgs] = useState(0);
  const msgRef = useRef(0);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = (c.width = c.clientWidth * dpr);
    let h = (c.height = c.clientHeight * dpr);

    const colors = AGENT_ROLES.map((r) => r.accent);
    const N = AGENT_ROLES.length;
    type A = { ang: number; rad: number; spin: number; r: number; ph: number };
    let agents: A[] = [];
    type Msg = { from: number; to: number; t: number; speed: number };
    let messages: Msg[] = [];

    const build = () => {
      agents = AGENT_ROLES.map((_, i) => ({
        ang: (i / N) * Math.PI * 2,
        rad: Math.min(w, h) * 0.32,
        spin: 0.0016 + Math.random() * 0.0012,
        r: (6 + Math.random() * 3) * dpr,
        ph: Math.random() * Math.PI * 2,
      }));
    };
    const onResize = () => { w = c.width = c.clientWidth * dpr; h = c.height = c.clientHeight * dpr; build(); };
    window.addEventListener("resize", onResize);
    build();

    const pos = (a: A) => ({ x: w / 2 + Math.cos(a.ang) * a.rad, y: h / 2 + Math.sin(a.ang) * a.rad });

    let tms = 0;
    const tick = () => {
      tms += 0.016;
      ctx.clearRect(0, 0, w, h);

      // central memory hub
      const cx = w / 2, cy = h / 2;
      const hubGlow = 0.5 + 0.5 * Math.sin(tms * 1.4);
      ctx.beginPath();
      ctx.arc(cx, cy, 14 * dpr + hubGlow * 6 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(140,192,255,${0.08 + hubGlow * 0.06})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 9 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(228,236,251,0.85)";
      ctx.fill();

      agents.forEach((a) => (a.ang += a.spin));

      // spokes to hub
      agents.forEach((a, i) => {
        const p = pos(a);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = `rgba(140,192,255,0.08)`;
        ctx.lineWidth = 0.6 * dpr;
        ctx.stroke();
      });

      // spawn messages
      if (Math.random() < 0.06) {
        const from = Math.floor(Math.random() * N);
        let to = Math.floor(Math.random() * N);
        if (to === from) to = (to + 1) % N;
        messages.push({ from, to, t: 0, speed: 0.012 + Math.random() * 0.02 });
      }

      messages = messages.filter((m) => {
        m.t += m.speed;
        if (m.t >= 1) { msgRef.current++; return false; }
        const a = pos(agents[m.from]);
        const b = pos(agents[m.to]);
        // bend through hub
        const mx = (a.x + b.x) / 2 + (cx - (a.x + b.x) / 2) * 0.5;
        const my = (a.y + b.y) / 2 + (cy - (a.y + b.y) / 2) * 0.5;
        const tt = m.t;
        const x = (1 - tt) * (1 - tt) * a.x + 2 * (1 - tt) * tt * mx + tt * tt * b.x;
        const y = (1 - tt) * (1 - tt) * a.y + 2 * (1 - tt) * tt * my + tt * tt * b.y;
        ctx.beginPath();
        ctx.arc(x, y, 2.4 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = colors[m.from];
        ctx.shadowColor = colors[m.from];
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        return true;
      });

      // agents
      agents.forEach((a, i) => {
        const p = pos(a);
        const glow = 0.5 + 0.5 * Math.sin(tms * 2 + a.ph);
        ctx.beginPath();
        ctx.arc(p.x, p.y, a.r + glow * 4 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = hexA(colors[i], 0.12 + glow * 0.1);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = colors[i];
        ctx.fill();
      });

      if (msgRef.current !== msgs) setMsgs(msgRef.current);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
    // eslint-disable-next-line
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="holo rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div className="label-mono">Agent ecosystem · 智能体生态</div>
          <div className="mono text-xs text-cyan-300">{msgs.toLocaleString()} <span className="text-ghost-500">msgs</span></div>
        </div>
        <canvas ref={cv} className="mt-3 aspect-[4/3] w-full rounded-xl border border-ion-500/20 bg-void-900" />
        <p className="mt-3 text-xs leading-relaxed text-ghost-500">
          <T v={{
            en: "Five specialised agents orbit a shared memory and pass messages — the loop of observe, plan, act, reflect, repeated across a society of minds.",
            zh: "五个各有专长的智能体环绕着共享记忆，彼此传递消息——观察、规划、行动、反思的循环，在一个心智的社会中不断重复。",
          }} />
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {AGENT_ROLES.map((a, i) => (
          <div key={i} className="holo flex items-start gap-3 rounded-xl p-4">
            <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: a.accent, boxShadow: `0 0 10px ${a.accent}` }} />
            <div>
              <div className={`display text-base text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={a.name} /></div>
              <p className="mt-0.5 text-xs leading-relaxed text-ghost-300"><T v={a.role} /></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function hexA(hex: string, a: number) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}
