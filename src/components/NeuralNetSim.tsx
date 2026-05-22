"use client";

import { useEffect, useRef, useState } from "react";
import { T, useLang } from "./lang";

type DataSet = "circle" | "xor" | "spiral";
const H = 14; // hidden units

function makeData(kind: DataSet, n = 220): { x: number; y: number; t: number }[] {
  const pts: { x: number; y: number; t: number }[] = [];
  for (let i = 0; i < n; i++) {
    if (kind === "spiral") {
      const c = i % 2;
      const r = (i / n) * 1.0;
      const ang = (i / n) * 4.5 + c * Math.PI + (Math.random() - 0.5) * 0.4;
      pts.push({ x: r * Math.cos(ang), y: r * Math.sin(ang), t: c });
    } else {
      const x = Math.random() * 2 - 1;
      const y = Math.random() * 2 - 1;
      let t = 0;
      if (kind === "circle") t = x * x + y * y < 0.36 ? 1 : 0;
      else t = (x > 0) !== (y > 0) ? 1 : 0; // xor
      pts.push({ x, y, t });
    }
  }
  return pts;
}

export default function NeuralNetSim() {
  const { lang } = useLang();
  const cv = useRef<HTMLCanvasElement>(null);
  const lossCv = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(true);
  const [kind, setKind] = useState<DataSet>("circle");
  const [lr, setLr] = useState(0.6);
  const [step, setStep] = useState(0);
  const [loss, setLoss] = useState(0.7);

  // network params held in refs
  const net = useRef({
    W1: [] as number[][], b1: [] as number[],
    W2: [] as number[], b2: 0,
  });
  const data = useRef(makeData("circle"));
  const lossHist = useRef<number[]>([]);
  const runningRef = useRef(running);
  const lrRef = useRef(lr);
  runningRef.current = running;
  lrRef.current = lr;

  const init = (k: DataSet) => {
    net.current.W1 = Array.from({ length: H }, () => [rnd(), rnd()]);
    net.current.b1 = Array.from({ length: H }, () => 0);
    net.current.W2 = Array.from({ length: H }, () => rnd());
    net.current.b2 = 0;
    data.current = makeData(k);
    lossHist.current = [];
    setStep(0);
  };
  const rnd = () => (Math.random() * 2 - 1) * 0.9;

  useEffect(() => { init("circle"); /* eslint-disable-next-line */ }, []);

  // forward for one point
  const fwd = (x: number, y: number) => {
    const { W1, b1, W2, b2 } = net.current;
    const a1 = new Array(H);
    for (let j = 0; j < H; j++) a1[j] = Math.tanh(W1[j][0] * x + W1[j][1] * y + b1[j]);
    let z2 = b2;
    for (let j = 0; j < H; j++) z2 += W2[j] * a1[j];
    const out = 1 / (1 + Math.exp(-z2));
    return { a1, out };
  };

  useEffect(() => {
    let raf = 0;
    const trainStep = () => {
      const { W1, b1, W2 } = net.current;
      const pts = data.current;
      const lrr = lrRef.current;
      // accumulate grads
      const gW1 = Array.from({ length: H }, () => [0, 0]);
      const gb1 = new Array(H).fill(0);
      const gW2 = new Array(H).fill(0);
      let gb2 = 0;
      let L = 0;
      for (const p of pts) {
        const { a1, out } = fwd(p.x, p.y);
        const eps = 1e-7;
        L += -(p.t * Math.log(out + eps) + (1 - p.t) * Math.log(1 - out + eps));
        const dz2 = out - p.t;
        gb2 += dz2;
        for (let j = 0; j < H; j++) {
          gW2[j] += dz2 * a1[j];
          const da1 = dz2 * W2[j];
          const dz1 = da1 * (1 - a1[j] * a1[j]);
          gW1[j][0] += dz1 * p.x;
          gW1[j][1] += dz1 * p.y;
          gb1[j] += dz1;
        }
      }
      const m = pts.length;
      for (let j = 0; j < H; j++) {
        W1[j][0] -= (lrr * gW1[j][0]) / m;
        W1[j][1] -= (lrr * gW1[j][1]) / m;
        b1[j] -= (lrr * gb1[j]) / m;
        W2[j] -= (lrr * gW2[j]) / m;
      }
      net.current.b2 -= (lrr * gb2) / m;
      const avg = L / m;
      lossHist.current.push(avg);
      if (lossHist.current.length > 3000) lossHist.current.shift();
      return avg;
    };

    const drawBoundary = () => {
      const c = cv.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = (c.width = c.clientWidth * dpr);
      const Hh = (c.height = c.clientHeight * dpr);
      const N = 56;
      const cell = W / N;
      const rows = Math.ceil(Hh / cell);
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < rows; j++) {
          const dx = (i / N) * 2 - 1;
          const dy = (j / rows) * 2 - 1;
          const { out } = fwd(dx, dy);
          // out near 1 -> ion blue, near 0 -> violet
          const r = Math.round(59 + (155 - 59) * (1 - out));
          const g = Math.round(135 + (92 - 135) * (1 - out));
          const b = Math.round(255 + (255 - 255) * (1 - out));
          const a = 0.10 + Math.abs(out - 0.5) * 0.5;
          ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
          ctx.fillRect(i * cell, j * cell, cell + 1, cell + 1);
        }
      }
      // data points
      for (const p of data.current) {
        const px = ((p.x + 1) / 2) * W;
        const py = ((p.y + 1) / 2) * Hh;
        ctx.beginPath();
        ctx.arc(px, py, 2.6 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = p.t === 1 ? "#9bf0fb" : "#d4bcff";
        ctx.fill();
        ctx.lineWidth = 0.8 * dpr;
        ctx.strokeStyle = "rgba(4,6,12,0.7)";
        ctx.stroke();
      }
    };

    const drawLoss = () => {
      const c = lossCv.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = (c.width = c.clientWidth * dpr);
      const Hh = (c.height = c.clientHeight * dpr);
      ctx.clearRect(0, 0, W, Hh);
      const hist = lossHist.current;
      if (hist.length < 2) return;
      const max = Math.max(...hist, 0.7);
      ctx.beginPath();
      hist.forEach((v, i) => {
        const x = (i / (hist.length - 1)) * W;
        const y = Hh - (v / max) * Hh * 0.92 - 4;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.strokeStyle = "#5ce4f5";
      ctx.lineWidth = 1.6 * dpr;
      ctx.shadowColor = "rgba(34,211,238,0.6)";
      ctx.shadowBlur = 8;
      ctx.stroke();
    };

    let acc = 0;
    let frame = 0;
    const loop = () => {
      if (runningRef.current) {
        // a few steps per frame
        let last = acc;
        for (let s = 0; s < 3; s++) last = trainStep();
        acc = last;
        frame++;
        if (frame % 2 === 0) drawBoundary();
        drawLoss();
        setStep((s) => s + 3);
        setLoss(last);
      }
      raf = requestAnimationFrame(loop);
    };
    drawBoundary();
    loop();
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line
  }, []);

  const datasets: { k: DataSet; label: [string, string] }[] = [
    { k: "circle", label: ["Circle", "圆形"] },
    { k: "xor", label: ["XOR", "异或"] },
    { k: "spiral", label: ["Spiral", "螺旋"] },
  ];

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="label-mono mb-2">Decision boundary · 决策边界</div>
          <canvas ref={cv} className="aspect-square w-full rounded-xl border border-ion-500/20 bg-void-900" />
          <p className="mt-3 text-xs leading-relaxed text-ghost-500">
            <T v={{
              en: "A network of 14 hidden units, untrained at first, gradually carves the plane into the two classes. Nothing here is programmed — only error, descending.",
              zh: "一个含 14 个隐藏单元的网络，起初未经训练，逐渐把平面切分为两个类别。这里没有任何东西是被编程的——只有误差，在下降。",
            }} />
          </p>
        </div>

        <div className="flex flex-col">
          <div className="label-mono mb-2">Training loss · 训练损失</div>
          <canvas ref={lossCv} className="h-24 w-full rounded-lg border border-ion-500/20 bg-void-900" />

          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <Stat label={["Step", "步数"]} value={step.toLocaleString()} lang={lang} />
            <Stat label={["Loss", "损失"]} value={loss.toFixed(3)} lang={lang} />
            <Stat label={["Units", "单元"]} value={String(H)} lang={lang} />
          </div>

          <div className="mt-5">
            <div className="mb-2 flex gap-2">
              {datasets.map((d) => (
                <button
                  key={d.k}
                  onClick={() => { setKind(d.k); init(d.k); }}
                  className={`flex-1 rounded-md border px-2 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider transition ${
                    kind === d.k ? "border-ion-400 bg-ion-500/20 text-ion-300" : "border-ion-500/20 text-ghost-500 hover:text-ion-300"
                  }`}
                >
                  {d.label[lang === "zh" ? 1 : 0]}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 py-1">
              <span className="font-mono text-[0.6rem] uppercase tracking-wider text-ghost-500">LR</span>
              <input type="range" min={0.1} max={2} step={0.1} value={lr} onChange={(e) => setLr(parseFloat(e.target.value))} className="flex-1 accent-cyan-500" />
              <span className="mono w-8 text-right text-xs text-cyan-300">{lr.toFixed(1)}</span>
            </div>
            <div className="mt-2 flex gap-2">
              <button onClick={() => setRunning((r) => !r)} className="flex-1 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/20">
                {running ? (lang === "zh" ? "暂停" : "Pause") : (lang === "zh" ? "继续" : "Resume")}
              </button>
              <button onClick={() => init(kind)} className="flex-1 rounded-md border border-plasma-500/40 bg-plasma-500/10 px-3 py-2 text-xs font-medium text-plasma-300 transition hover:bg-plasma-500/20">
                {lang === "zh" ? "重置" : "Reset"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, lang }: { label: [string, string]; value: string; lang: "en" | "zh" }) {
  return (
    <div className="rounded-lg border border-ion-500/15 bg-void-900/60 py-2">
      <div className="mono text-lg text-ghost-100">{value}</div>
      <div className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-wider text-ghost-500">{label[lang === "zh" ? 1 : 0]}</div>
    </div>
  );
}
