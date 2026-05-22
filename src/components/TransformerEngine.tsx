"use client";

import { useEffect, useState } from "react";
import { T, useLang } from "./lang";
import { EMB_WORDS, TOKEN_DEMO } from "./content";

const TOKENS = {
  en: ["The", "cat", "sat", "because", "it", "was", "tired"],
  zh: ["那只", "猫", "坐下", "因为", "它", "感到", "疲倦"],
};

// build a plausible attention matrix (rows = query, cols = key)
function buildAttn(n: number): number[][] {
  const m: number[][] = [];
  for (let q = 0; q < n; q++) {
    const row: number[] = [];
    for (let k = 0; k <= q; k++) {
      // causal: can only attend to itself and earlier tokens
      let w = Math.exp(-0.5 * (q - k)); // recency bias
      if (q === 4 && k === 1) w += 2.4; // "it" -> "cat" coreference
      if (q === 6 && k === 4) w += 1.0; // "tired" -> "it"
      row.push(w);
    }
    while (row.length < n) row.push(0);
    const s = row.reduce((a, b) => a + b, 0) || 1;
    m.push(row.map((v) => v / s));
  }
  return m;
}

type Tab = "attn" | "emb" | "pred";

export default function TransformerEngine() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>("attn");
  const tabs: { k: Tab; label: [string, string] }[] = [
    { k: "attn", label: ["Attention", "注意力"] },
    { k: "emb", label: ["Embeddings", "嵌入空间"] },
    { k: "pred", label: ["Next token", "下一个 token"] },
  ];
  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="mb-5 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k)}
            className={`rounded-md border px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider transition ${
              tab === t.k ? "border-ion-400 bg-ion-500/20 text-ion-300" : "border-ion-500/20 text-ghost-500 hover:text-ion-300"
            }`}
          >
            {t.label[lang === "zh" ? 1 : 0]}
          </button>
        ))}
      </div>
      {tab === "attn" && <Attention />}
      {tab === "emb" && <Embeddings />}
      {tab === "pred" && <Predictor />}
    </div>
  );
}

/* ---------- Attention ---------- */
function Attention() {
  const { lang } = useLang();
  const toks = TOKENS[lang];
  const n = toks.length;
  const attn = buildAttn(n);
  const [q, setQ] = useState(4); // "it"

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div>
        <div className="label-mono mb-3">Attention matrix · 注意力矩阵</div>
        <div className="inline-block">
          <div className="flex">
            <div className="w-16" />
            {toks.map((tk, k) => (
              <div key={k} className={`w-9 text-center font-mono text-[0.55rem] text-ghost-500 ${lang === "zh" ? "zh" : ""}`}>{tk}</div>
            ))}
          </div>
          {toks.map((tk, qi) => (
            <div key={qi} className="flex items-center" onMouseEnter={() => setQ(qi)}>
              <div className={`w-16 pr-2 text-right font-mono text-[0.6rem] ${qi === q ? "text-cyan-300" : "text-ghost-500"} ${lang === "zh" ? "zh" : ""}`}>{tk}</div>
              {attn[qi].map((v, ki) => (
                <div
                  key={ki}
                  className="m-[1px] h-8 w-8 rounded-sm transition"
                  style={{
                    background: `rgba(59,135,255,${v})`,
                    outline: qi === q ? "1px solid rgba(92,228,245,0.5)" : "none",
                  }}
                  title={`${v.toFixed(2)}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="label-mono mb-3">Who attends to whom · 谁在关注谁</div>
        <svg viewBox="0 0 360 220" className="w-full">
          {toks.map((tk, i) => {
            const y = 20 + (i * 180) / (n - 1);
            return (
              <g key={i}>
                {/* connection from query q to this key, weighted */}
                {i <= q && (
                  <path
                    d={`M300,${20 + (q * 180) / (n - 1)} C 200,${20 + (q * 180) / (n - 1)} 160,${y} 60,${y}`}
                    fill="none"
                    stroke="#3b87ff"
                    strokeWidth={Math.max(0.4, attn[q][i] * 9)}
                    opacity={0.25 + attn[q][i] * 0.7}
                  />
                )}
                <circle cx={60} cy={y} r={4} fill="#22d3ee" />
                <text x={50} y={y + 3} textAnchor="end" fontSize={9} fill="#9fb1d2" className={lang === "zh" ? "zh" : ""}>{tk}</text>
                <circle cx={300} cy={y} r={i === q ? 6 : 4} fill={i === q ? "#5ce4f5" : "#42506b"} onMouseEnter={() => setQ(i)} className="cursor-pointer" />
              </g>
            );
          })}
          <text x={300} y={12} textAnchor="middle" fontSize={8} fill="#6b7c9c" className="mono">query</text>
          <text x={60} y={12} textAnchor="middle" fontSize={8} fill="#6b7c9c" className="mono">keys</text>
        </svg>
        <p className="mt-2 text-xs leading-relaxed text-ghost-400">
          <T v={{
            en: "Hover a query token. The pronoun \"it\" learns to look back at \"cat\" — coreference, discovered from raw text, never taught.",
            zh: "把鼠标移到一个查询 token 上。代词「它」学会了回望「猫」——这种指代关系，是从原始文本中习得的，从未被教过。",
          }} />
        </p>
      </div>
    </div>
  );
}

/* ---------- Embeddings ---------- */
const GROUP_COLOR: Record<string, string> = { royal: "#5ce4f5", geo: "#5aa2ff", ai: "#b98cff" };
function Embeddings() {
  const { lang } = useLang();
  const W = 460, Hh = 320, pad = 30;
  const X = (x: number) => pad + x * (W - pad * 2);
  const Y = (y: number) => Hh - pad - y * (Hh - pad * 2);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div className="label-mono mb-3">Meaning as geometry · 作为几何的意义</div>
        <svg viewBox={`0 0 ${W} ${Hh}`} className="w-full rounded-lg border border-ion-500/15 bg-void-900">
          {/* axes */}
          <line x1={pad} y1={Hh - pad} x2={W - pad} y2={Hh - pad} stroke="rgba(140,192,255,0.18)" />
          <line x1={pad} y1={pad} x2={pad} y2={Hh - pad} stroke="rgba(140,192,255,0.18)" />
          <text x={W - pad} y={Hh - pad + 16} textAnchor="end" fontSize={9} fill="#6b7c9c" className="mono">concrete → abstract</text>
          <text x={pad - 6} y={pad - 8} fontSize={9} fill="#6b7c9c" className="mono">category ↑</text>
          {/* king-queen / man-woman parallelogram */}
          {(() => {
            const k = EMB_WORDS.find((w) => w.en === "king")!;
            const qn = EMB_WORDS.find((w) => w.en === "queen")!;
            const mn = EMB_WORDS.find((w) => w.en === "man")!;
            const wm = EMB_WORDS.find((w) => w.en === "woman")!;
            return (
              <g opacity={0.5}>
                <line x1={X(k.x)} y1={Y(k.y)} x2={X(qn.x)} y2={Y(qn.y)} stroke="#5ce4f5" strokeWidth={1.2} className="flow" />
                <line x1={X(mn.x)} y1={Y(mn.y)} x2={X(wm.x)} y2={Y(wm.y)} stroke="#5ce4f5" strokeWidth={1.2} className="flow" />
              </g>
            );
          })()}
          {EMB_WORDS.map((wd, i) => (
            <g key={i}>
              <circle cx={X(wd.x)} cy={Y(wd.y)} r={5} fill={GROUP_COLOR[wd.group]} />
              <circle cx={X(wd.x)} cy={Y(wd.y)} r={10} fill={GROUP_COLOR[wd.group]} opacity={0.14} />
              <text x={X(wd.x) + 9} y={Y(wd.y) + 3} fontSize={10} fill="#e4ecfb" className={lang === "zh" ? "zh" : ""}>{wd[lang]}</text>
            </g>
          ))}
        </svg>
      </div>
      <div>
        <p className="font-sans text-sm leading-relaxed text-ghost-200">
          <T v={{
            en: "Every word becomes a point in a high-dimensional space — here flattened to two. Words that mean similar things land near each other; relationships become directions you can do arithmetic on.",
            zh: "每个词都成为高维空间中的一个点——此处被压平到二维。意义相近的词彼此靠近；而关系，则变成了可以进行算术运算的方向。",
          }} />
        </p>
        <div className="mt-4 rounded-lg border border-cyan-500/25 bg-void-900/60 p-4">
          <div className="mono text-sm text-cyan-300">king − man + woman ≈ queen</div>
          <div className="mono mt-1 text-sm text-ghost-400">国王 − 男人 + 女人 ≈ 女王</div>
          <p className="mt-2 text-xs leading-relaxed text-ghost-500">
            <T v={{ en: "The same vector that turns 'man' into 'woman' turns 'king' into 'queen'.", zh: "把「男人」变为「女人」的同一个向量，也把「国王」变为「女王」。" }} />
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Next-token predictor ---------- */
function Predictor() {
  const { lang } = useLang();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const step = TOKEN_DEMO[idx];

  useEffect(() => { setPicked(null); }, [idx]);

  const sample = () => {
    // weighted sample
    const r = Math.random();
    let acc = 0;
    for (let i = 0; i < step.options.length; i++) {
      acc += step.options[i].p / step.options.reduce((a, b) => a + b.p, 0);
      if (r <= acc) { setPicked(i); return; }
    }
    setPicked(0);
  };

  return (
    <div>
      <div className="label-mono mb-3">Inference, one token at a time · 逐 token 的推理</div>
      <div className="rounded-lg border border-ion-500/15 bg-void-900 p-4">
        <span className="font-sans text-lg text-ghost-100"><T v={step.context} /></span>
        <span className="ion-text font-sans text-lg">
          {picked !== null ? step.options[picked].tok[lang] : <span className="caret">▌</span>}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {step.options.map((o, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className={`mono w-24 shrink-0 text-sm ${picked === i ? "text-cyan-300" : "text-ghost-300"} ${lang === "zh" ? "zh" : ""}`}>{o.tok[lang]}</span>
            <div className="h-5 flex-1 overflow-hidden rounded bg-void-700">
              <div
                className="h-full rounded transition-all duration-500"
                style={{
                  width: `${o.p * 100}%`,
                  background: picked === i ? "linear-gradient(90deg,#22d3ee,#5ce4f5)" : "linear-gradient(90deg,#1f6bff,#5aa2ff)",
                  boxShadow: picked === i ? "0 0 14px rgba(34,211,238,0.6)" : "none",
                }}
              />
            </div>
            <span className="mono w-12 text-right text-xs text-ghost-400">{(o.p * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        <button onClick={sample} className="rounded-md border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/20">
          {lang === "zh" ? "采样下一个 token" : "Sample next token"}
        </button>
        <button onClick={() => setIdx((idx + 1) % TOKEN_DEMO.length)} className="rounded-md border border-plasma-500/40 bg-plasma-500/10 px-4 py-2 text-xs font-medium text-plasma-300 transition hover:bg-plasma-500/20">
          {lang === "zh" ? "换一句" : "New prompt"}
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ghost-500">
        <T v={{
          en: "The model outputs a probability over its entire vocabulary. To generate text it samples one token, appends it, and repeats — fluency from a dice roll, billions of times.",
          zh: "模型在它的整个词表上输出一个概率分布。为了生成文本，它采样一个 token、把它接在后面，然后重复——流畅，源自一次又一次、数十亿次的掷骰。",
        }} />
      </p>
    </div>
  );
}
