"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, DOMAINS, BIG_QUESTIONS, FUTURES } from "./content";
import NeuralCanvas from "./NeuralCanvas";
import IntelligenceLadder from "./IntelligenceLadder";
import AITimeline from "./AITimeline";
import NeuralNetSim from "./NeuralNetSim";
import TransformerEngine from "./TransformerEngine";
import ScalingLaws from "./ScalingLaws";
import CognitionCompare from "./CognitionCompare";
import AgentSwarm from "./AgentSwarm";
import IntelligenceModel from "./IntelligenceModel";

const VIS: Record<string, ReactNode> = {
  origin: <IntelligenceLadder />,
  timeline: <AITimeline />,
  neuralnet: <NeuralNetSim />,
  transformer: <TransformerEngine />,
  scaling: <ScalingLaws />,
  cognition: <CognitionCompare />,
  agents: <AgentSwarm />,
  civilization: <DomainsGrid />,
  consciousness: <QuestionsGrid />,
  future: <FuturesGrid />,
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ion-500/12 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <g stroke="#3b87ff" strokeWidth="1.4" fill="none" opacity="0.9">
            <line x1="8" y1="9" x2="16" y2="16" /><line x1="8" y1="23" x2="16" y2="16" />
            <line x1="16" y1="16" x2="24" y2="11" /><line x1="16" y1="16" x2="24" y2="21" />
          </g>
          <circle cx="8" cy="9" r="2.1" fill="#22d3ee" /><circle cx="8" cy="23" r="2.1" fill="#22d3ee" />
          <circle cx="16" cy="16" r="2.6" fill="#8cc0ff" />
          <circle cx="24" cy="11" r="2.1" fill="#9b5cff" /><circle cx="24" cy="21" r="2.1" fill="#9b5cff" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">AI Genesis</div>
          <div className="zh text-[0.6rem] text-ghost-500">AI 创世</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-500 xl:flex">
        <a href="#origin" className="hover:text-ion-400">Origin</a>
        <a href="#timeline" className="hover:text-ion-400">History</a>
        <a href="#neuralnet" className="hover:text-ion-400">Learning</a>
        <a href="#transformer" className="hover:text-ion-400">Transformers</a>
        <a href="#scaling" className="hover:text-ion-400">Scaling</a>
        <a href="#agents" className="hover:text-ion-400">Agents</a>
        <a href="#future" className="hover:text-ion-400">Future</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-cyan-400 hover:text-ion-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><NeuralCanvas /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of intelligence</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-500">
          EN · 中文 · biology → neural networks → transformers → agents → machine civilization
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ghost-50 md:text-8xl">
          AI <span className="ion-text">Genesis</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">AI 创世</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "Intelligence did not begin with computers. It is a single trick — model the world, predict what comes next, reduce surprise — repeated at ever-larger scales, from molecules to minds to machines. This is the story of that trick, and of the new systems now learning to run it.",
            zh: "智能并非始于计算机。它是一个把戏——为世界建模、预测下一刻、减少意外——在越来越大的尺度上不断重复，从分子，到心智，到机器。这，是关于那个把戏的故事，也是关于如今正学着运行它的那些新系统的故事。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Artificial intelligence may be a new phase in the evolution of information-processing systems — and civilization may be shifting from biological intelligence to a hybrid of biological and synthetic minds.",
              zh: "人工智能，也许是信息处理系统演化中的一个新阶段——而文明，也许正从生物智能，转向生物与合成心智的混合体。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-500">
          <span>10 systems · 十大系统</span>
          <span>live neural training · 实时神经训练</span>
          <span>attention · scaling · agents · consciousness</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-ion-500/25">{num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-cyan-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-ion opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 8 : civilization domains ---- */
function DomainGlyph({ k }: { k: string }) {
  const paths: Record<string, ReactNode> = {
    labor: <><rect x="6" y="13" width="12" height="7" rx="1" /><path d="M9 13V9a3 3 0 0 1 6 0v4" /></>,
    edu: <><path d="M3 8l9-4 9 4-9 4z" /><path d="M7 10v5c0 1 2.5 2.5 5 2.5s5-1.5 5-2.5v-5" /></>,
    sci: <><path d="M9 3v6l-4 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-4-8V3" /><path d="M8 3h8" /></>,
    art: <><circle cx="12" cy="12" r="8" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="9" r="1" /><circle cx="9" cy="15" r="1" /></>,
    war: <><path d="M5 5l10 10M14 5l5 5-9 9-5-5z" /></>,
    econ: <><path d="M4 18l5-6 4 3 7-9" /><path d="M16 6h4v4" /></>,
    gov: <><path d="M4 9h16M5 9l7-5 7 5M6 9v8M18 9v8M4 19h16" /></>,
    id: <><circle cx="12" cy="9" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {paths[k]}
    </svg>
  );
}

function DomainsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {DOMAINS.map((d, i) => (
        <div key={i} className="holo rounded-xl p-5">
          <div className="text-ion-400"><DomainGlyph k={d.icon} /></div>
          <div className={`mt-3 display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={d.name} /></div>
          <p className="mt-1.5 text-sm leading-relaxed text-ghost-300"><T v={d.shift} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 9 : consciousness questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-plasma-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-cyan-400/80"><T v={q.lens} /></p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 10 : futures ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-void-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-ion-500/12 bg-void-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-cyan-400/70 ticker inline-block">
          {(lang === "zh"
            ? "神经网络 · TRANSFORMER · 注意力 · 嵌入 · 缩放定律 · 涌现 · 强化学习 · 智能体 · 集体智能 · 合成心智 · 机器文明 · "
            : "NEURAL NETWORKS · TRANSFORMERS · ATTENTION · EMBEDDINGS · SCALING LAWS · EMERGENCE · REINFORCEMENT LEARNING · AGENTS · COLLECTIVE INTELLIGENCE · SYNTHETIC MINDS · MACHINE CIVILIZATION · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* Meta-model */}
      <section id="model" className="relative border-t border-ion-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Meta-model · 元模型</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The anatomy of an intelligence", zh: "智能的解剖" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "If intelligence is a sum of capacities, then biology, humans, and machines are simply different weightings of the same eight terms. Compare their profiles and the question 'is AI intelligent?' dissolves into a more useful one: intelligent at what?",
              zh: "如果智能是诸多能力之和，那么生物、人类与机器，不过是同样八个项的不同加权。比较它们的剖面，「AI 是否智能」这个问题，便消解为一个更有用的问题：在何种意义上智能？",
            }} />
          </p>
          <div className="mt-12"><IntelligenceModel /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-ion-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "We may be building a new layer of intelligence on Earth.", zh: "我们或许正在地球上，构建一层新的智能。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "Artificial intelligence is not merely a software industry. It is the latest carrier of an ancient process — systems that learn, predict, compress, and simulate — now running on silicon at planetary scale. Whether it stays a tool or becomes a partner, biological and synthetic minds appear set to co-evolve. The experiment is already running. We are inside it.",
              zh: "人工智能，并不仅仅是一个软件产业。它是一个古老进程的最新载体——那些会学习、预测、压缩与模拟的系统——如今正以行星的规模，运行于硅基之上。无论它会停留为工具，还是成为伙伴，生物与合成的心智，似乎都已注定将共同演化。实验早已开始。而我们，身在其中。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-plasma-500/25 bg-void-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-500">
              <T v={{
                en: "An educational synthesis of computer science, neuroscience, and philosophy. Simulations are illustrative simplifications, not exact replicas of production systems. It states open questions as open.",
                zh: "一份融合计算机科学、神经科学与哲学的教育性综述。文中的模拟为示意性的简化，并非生产系统的精确复刻。它把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-ion" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-cyan-400/70">
            AI Genesis · AI 创世 · Psyverse · 2026
          </p>
        </div>
      </section>

      <section id="psyverse-sovereign-funnel" className="relative border-t border-ion-500/12 px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl rounded-2xl border border-ion-500/20 bg-void-900/70 p-6 md:p-8">
          <div className="label-mono">Sovereign Stack · Zero-Fee Direct Checkout</div>
          <h3 className="display mt-2 text-2xl text-ghost-50 md:text-3xl">
            <T v={{ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" }} />
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ghost-300">
            <T v={{
              en: "Solo builders lose $2,252 and 40 hours/mo stitching SaaS markups manually. Start with the $9 Top-5 Starter Pack or unlock all 110 live x402 APIs and 108 self-hosted kits ($59 vs $2,252, save $2,193) + Reality Sovereignty Digital OS ($29), 0% platform cut.",
              zh: "独立开发者每月白耗 40 小时与 $2,252 分散订阅叠加费。可先花 $9 入手核心 5 件套体验版，或一次性解锁 110 款免登 x402 API 与 108 套自托管源码包（$59 对比 $2,252，立省 $2,193）加《现实主权》数字版（¥99 / $29），利润 100% 归你。",
            }} />
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <a href="https://psyverse.fun/pay?src=ai-genesis&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-ion-500/25 p-4 transition hover:border-ion-400">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ghost-400"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=ai-genesis&sku=sovereign-ai&tier=starter#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-cyan-400/40 p-4 transition hover:border-cyan-300">
              <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300"><T v={{ en: "LOW-FRICTION ENTRY · $9 STARTER", zh: "低门槛体验 · $9 入门版" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "$9 Top-5 Starter Pack →", zh: "$9 核心 5 件套体验版 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=ai-genesis&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-ion-500/25 p-4 transition hover:border-ion-400">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ghost-400"><T v={{ en: "ALL-108-KIT · $59 VS $2,252", zh: "108 件套合辑 · $59 对比 $2,252" }} /></div>
              <div className="mt-1 text-sm font-semibold text-ghost-50"><T v={{ en: "Sovereign AI Hub (110 Tools · 108 Kits) →", zh: "Sovereign AI Hub（110 工具 · 108 源码包）→" }} /></div>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-5 font-mono text-xs text-ghost-400">
            <a href="https://sovereign-ai.psyverse.fun/?src=ai-genesis" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "Browse 110 Live x402 APIs ↗", zh: "浏览 110 款在线工具 ↗" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=ai-genesis" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://psyverse.fun/payment?src=ai-genesis" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ghost-100"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-ion-500/12 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">AI Genesis</div>
            <div className="zh mt-1 text-sm text-ghost-300">AI 创世</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-500">
              <T v={{ en: "The nature of artificial intelligence, cognition, learning, simulation and machine civilization.", zh: "人工智能、认知、学习、模拟与机器文明的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-ion-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://mind-vs-machine.psyverse.fun" className="hover:text-ion-300">Mind vs Machine · 心智与机器</a></li>
              <li><a href="https://silicon-ideology.psyverse.fun" className="hover:text-ion-300">Silicon Ideology · 硅谷意识形态</a></li>
              <li><a href="https://beyond-tech.psyverse.fun" className="hover:text-ion-300">Beyond Technology · 技术之上</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-cyan-400 hover:text-ion-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-ion" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function Genesis() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
