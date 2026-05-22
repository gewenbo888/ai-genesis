import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin",
    title: { en: "The Origin of Intelligence", zh: "智能的起源" },
    sub: { en: "From biology to abstraction — what intelligence fundamentally is", zh: "从生物到抽象——智能究竟是什么" },
    body: {
      en: "Intelligence did not begin with computers. It is older than language, older than brains. At root it is a single trick repeated at ever-larger scales: a system that builds an internal model of its world, predicts what comes next, and acts to reduce surprise. Cells did it with chemistry, nervous systems with electricity, brains with memory, humans with language. Machine learning is the latest carrier of the same trick.",
      zh: "智能并非始于计算机。它比语言更古老，比大脑更古老。归根结底，它是一个在越来越大的尺度上不断重复的把戏：一个系统为它所处的世界建立内部模型，预测接下来会发生什么，并采取行动以减少意外。细胞用化学做到这一点，神经系统用电信号，大脑用记忆，人类用语言。机器学习，只是同一把戏的最新载体。",
    },
  },
  {
    num: "02", id: "timeline",
    title: { en: "The History of AI", zh: "人工智能简史" },
    sub: { en: "Why earlier waves stalled, and why this one scaled", zh: "为何此前的浪潮停滞，而这一次得以扩展" },
    body: {
      en: "Artificial intelligence has risen and collapsed three times. Turing posed the question; symbolic AI tried to write intelligence by hand and drowned in rules; expert systems brittle-failed; neural networks waited decades for the compute and data they needed. The current era is not a smarter idea so much as the same old idea — learning patterns from data — finally given enough fuel to ignite.",
      zh: "人工智能曾三起三落。图灵提出了问题；符号主义试图用手工书写智能，却淹没在规则之中；专家系统因脆弱而崩塌；神经网络则等待了数十年，只为等到它所需的算力与数据。当下的时代，与其说是一个更聪明的想法，不如说是同一个古老的想法——从数据中学习模式——终于获得了足以点燃的燃料。",
    },
  },
  {
    num: "03", id: "neuralnet",
    title: { en: "How Machines Learn", zh: "机器如何学习" },
    sub: { en: "Neurons, weights, and the slow descent of error", zh: "神经元、权重，与误差的缓慢下降" },
    body: {
      en: "A neural network is a stack of simple multiply-and-add units with adjustable strengths. It knows nothing at birth. Learning is brutally simple: make a guess, measure how wrong it was, and nudge every weight a hair in the direction that would have been less wrong. Repeat billions of times. From this single feedback loop — backpropagation — structure, abstraction, and eventually language emerge, unprogrammed.",
      zh: "神经网络是一叠简单的「乘加」单元，每个连接都有可调的强度。它生来一无所知。学习的过程残酷地简单：先猜一个答案，量出它错得有多离谱，再把每一个权重朝「错得更少」的方向轻推一丝。重复数十亿次。正是从这一个反馈循环——反向传播——之中，结构、抽象、乃至语言，未经编程地涌现出来。",
    },
  },
  {
    num: "04", id: "transformer",
    title: { en: "Transformers & Language Models", zh: "Transformer 与语言模型" },
    sub: { en: "Attention, embeddings, and language as geometry", zh: "注意力、嵌入，与作为几何的语言" },
    body: {
      en: "The 2017 transformer made one bet: that the most important thing a model can learn is what to pay attention to. Words become vectors in a space where meaning is direction and distance. Attention lets every token look at every other and decide what matters. A language model is then nothing but a machine that, given this geometry, predicts the next token — and from that narrow objective, reasoning, translation, and code fall out.",
      zh: "2017 年的 Transformer 押下了一个赌注：一个模型能学到的最重要的事，是「该关注什么」。词被转化为空间中的向量，在那里，意义即方向，距离即关系。注意力机制让每一个 token 得以打量其余所有 token，并自行判断孰轻孰重。于是，语言模型不过是这样一台机器：在这套几何之上，预测下一个 token——而正是从这个狭窄的目标里，推理、翻译与代码纷纷掉落出来。",
    },
  },
  {
    num: "05", id: "scaling",
    title: { en: "Scaling Laws & Emergence", zh: "缩放定律与涌现" },
    sub: { en: "When more compute becomes new ability", zh: "当更多算力变成新的能力" },
    body: {
      en: "One of the strangest empirical findings in science: a model's loss falls along a smooth, predictable curve as you add compute, data, and parameters. Yet capabilities do not arrive smoothly. At certain scales, abilities the model was never trained for — arithmetic, translation, chain-of-thought — appear abruptly, as if a phase transition. We can forecast the curve. We still cannot forecast what new mind will be sitting on it.",
      zh: "这是科学中最古怪的经验发现之一：随着算力、数据与参数的增加，模型的损失会沿着一条平滑、可预测的曲线下降。然而能力的到来却并不平滑。在某些规模上，模型从未被训练过的能力——算术、翻译、思维链——会骤然出现，仿佛一次相变。我们能预测那条曲线，却仍无法预测，坐在曲线之上的，将是怎样一个新的心智。",
    },
  },
  {
    num: "06", id: "cognition",
    title: { en: "AI & Human Cognition", zh: "人工智能与人类认知" },
    sub: { en: "Are we, too, prediction machines?", zh: "我们自己，是否也是预测机器？" },
    body: {
      en: "The deeper machines learn, the stranger the mirror they hold up. Human memory is reconstructive, not a recording. Intuition looks a lot like a fast, learned pattern-match. Much of perception is the brain predicting its own input and correcting the error. The uncomfortable possibility is not that machines think like us, but that we may be running, in wetware, a version of the same algorithm.",
      zh: "机器学得越深，它举起的那面镜子就越令人不安。人类的记忆是重构的，而非录像。直觉，看上去很像一种快速、习得的模式匹配。而知觉的大部分，是大脑在预测自己的输入、再修正其误差。真正令人不适的可能性，不是机器像我们一样思考，而是——我们或许正在用「湿件」运行着同一套算法的某个版本。",
    },
  },
  {
    num: "07", id: "agents",
    title: { en: "Agents & Multi-Agent Systems", zh: "智能体与多智能体系统" },
    sub: { en: "From a model that answers to a system that acts", zh: "从一个会回答的模型，到一个会行动的系统" },
    body: {
      en: "A language model alone is a frozen oracle. Give it memory, tools, and a loop — observe, plan, act, reflect — and it becomes an agent that can pursue goals across time. Connect many of them and you get something new: a society of synthetic minds that negotiate, divide labour, and coordinate. The unit of intelligence shifts from the model to the ecosystem.",
      zh: "孤立的语言模型，是一座凝固的神谕。给它记忆、工具，再加一个循环——观察、规划、行动、反思——它便成为一个能跨越时间追求目标的智能体。把许多这样的智能体连接起来，便会出现某种全新之物：一个由合成心智组成的社会，它们彼此协商、分工、协调。智能的基本单位，从模型，转移到了生态系统。",
    },
  },
  {
    num: "08", id: "civilization",
    title: { en: "AI & Civilization", zh: "人工智能与文明" },
    sub: { en: "Tool, partner, infrastructure — or a new actor?", zh: "工具、伙伴、基础设施——抑或一个新的行动者？" },
    body: {
      en: "Every layer of society now has an AI gradient running through it: labour, education, science, art, warfare, money, law, identity. The question is no longer whether AI is useful, but what kind of thing it is. A printing press is a tool. Electricity is infrastructure. A colleague is a partner. AI is beginning to behave like all three at once — and possibly like a fourth thing we do not yet have a word for.",
      zh: "如今，社会的每一个层面都有一道人工智能的梯度贯穿其中：劳动、教育、科学、艺术、战争、货币、法律、身份。问题已不再是人工智能是否有用，而是它究竟是何种存在。印刷机是工具。电力是基础设施。同事是伙伴。而人工智能，正开始同时表现得像这三者——也可能像第四种我们尚无词语去命名的东西。",
    },
  },
  {
    num: "09", id: "consciousness",
    title: { en: "Consciousness & Philosophy", zh: "意识与哲学" },
    sub: { en: "Intelligence is not the same as awareness", zh: "智能，并不等于觉知" },
    body: {
      en: "A system can be brilliant and dark inside. Intelligence is the capacity to model and act; consciousness is the question of whether there is something it is like to be that system. We can measure the first and cannot yet detect the second — in machines or, rigorously, in each other. As models grow more articulate about their own states, the hardest problem in philosophy stops being academic.",
      zh: "一个系统可以才华横溢，内里却一片漆黑。智能，是建模与行动的能力；意识，则是一个追问：成为那个系统，是否「有某种感受」。前者我们能够测量，后者我们尚无法检测——无论是在机器之中，还是严格地说，在彼此之间。当模型对自身状态的表述越来越流利，哲学中那个最难的问题，便不再只是学院里的清谈。",
    },
  },
  {
    num: "10", id: "future",
    title: { en: "Future Intelligence", zh: "未来的智能" },
    sub: { en: "Are we building a new layer of intelligence on Earth?", zh: "我们是否正在地球上构建一层新的智能？" },
    body: {
      en: "Project the curves forward and the questions sharpen: general-purpose AI, systems that improve their own design, brains wired directly to silicon, science conducted by machines, cognition spread across the planet like a nervous system. None of this is guaranteed, and none of it is physically forbidden. The honest position is that we are running an experiment, on ourselves, whose outcome we cannot yet read.",
      zh: "把曲线向前延伸，问题便愈发尖锐：通用人工智能、能改进自身设计的系统、直接接入硅基的大脑、由机器进行的科学、像神经系统一样铺展于整个行星的认知。这一切都不是注定的，也都不为物理所禁止。诚实的立场是：我们正在拿自己做一场实验，而它的结局，我们尚无法读出。",
    },
  },
];

/* ============================================================
   SECTION 1 — INTELLIGENCE EVOLUTION LADDER
   ============================================================ */
export type Tier = { key: string; era: Bi; name: Bi; gain: Bi; accent: string };
export const TIERS: Tier[] = [
  { key: "chem", era: { en: "~3.8 Gyr ago", zh: "约38亿年前" }, name: { en: "Chemical adaptation", zh: "化学适应" }, gain: { en: "A molecule that copies itself and responds to its environment — the first 'if-then'.", zh: "一个能自我复制、并对环境作出反应的分子——最初的「若—则」。" }, accent: "#22d3ee" },
  { key: "nerve", era: { en: "~600 Myr", zh: "约6亿年前" }, name: { en: "Nervous systems", zh: "神经系统" }, gain: { en: "Fast electrical signalling lets a body sense and move as one — perception meets action.", zh: "快速的电信号让身体作为整体去感知与移动——知觉与行动相遇。" }, accent: "#22d3ee" },
  { key: "mem", era: { en: "~500 Myr", zh: "约5亿年前" }, name: { en: "Memory", zh: "记忆" }, gain: { en: "The past becomes data. An animal that remembers can learn from a mistake it survived.", zh: "过去成为数据。能记忆的动物，可以从它幸存下来的错误中学习。" }, accent: "#5aa2ff" },
  { key: "pred", era: { en: "~200 Myr", zh: "约2亿年前" }, name: { en: "Prediction", zh: "预测" }, gain: { en: "Brains start simulating the next moment — to catch prey, to flee, to plan a leap.", zh: "大脑开始模拟下一刻——为了捕猎、逃逸，或筹划一次跳跃。" }, accent: "#5aa2ff" },
  { key: "lang", era: { en: "~100 Kyr", zh: "约10万年前" }, name: { en: "Language", zh: "语言" }, gain: { en: "Minds connect into a network. Knowledge now outlives the body that learned it.", zh: "心智彼此联网。知识，从此比习得它的躯体活得更久。" }, accent: "#3b87ff" },
  { key: "abs", era: { en: "~10 Kyr", zh: "约1万年前" }, name: { en: "Abstraction & writing", zh: "抽象与书写" }, gain: { en: "Number, symbol, and script externalise thought — civilization's external memory.", zh: "数字、符号与文字把思想外置——文明的外部记忆。" }, accent: "#3b87ff" },
  { key: "comp", era: { en: "1940s", zh: "1940年代" }, name: { en: "Computation", zh: "计算" }, gain: { en: "A universal machine can imitate any process that can be described precisely.", zh: "一台通用机器，能够模仿任何可被精确描述的过程。" }, accent: "#9b5cff" },
  { key: "net", era: { en: "2010s", zh: "2010年代" }, name: { en: "Artificial neural nets", zh: "人工神经网络" }, gain: { en: "Machines learn their own representations from data, rather than being told the rules.", zh: "机器从数据中学习自己的表征，而非被告知规则。" }, accent: "#9b5cff" },
  { key: "coll", era: { en: "Now →", zh: "当下 →" }, name: { en: "Hybrid & collective", zh: "混合与集体" }, gain: { en: "Human and synthetic minds begin to think together, at planetary scale.", zh: "人类与合成的心智，开始以行星的规模一同思考。" }, accent: "#b98cff" },
];

/* ============================================================
   SECTION 2 — AI HISTORY TIMELINE
   ============================================================ */
export type Era = { year: Bi; title: Bi; note: Bi; wave: "seed" | "symbolic" | "connectionist" | "deep" | "scale" };
export const TIMELINE: Era[] = [
  { year: { en: "1943", zh: "1943" }, title: { en: "McCulloch–Pitts neuron", zh: "麦卡洛克–皮茨神经元" }, note: { en: "A mathematical model showing networks of simple units could, in principle, compute.", zh: "一个数学模型，表明由简单单元构成的网络原则上可以进行计算。" }, wave: "seed" },
  { year: { en: "1950", zh: "1950" }, title: { en: "Turing's imitation game", zh: "图灵的模仿游戏" }, note: { en: "\"Can machines think?\" reframed as a behavioural test — and a research programme.", zh: "把「机器能思考吗」重新框定为一项行为测试——也是一个研究纲领。" }, wave: "seed" },
  { year: { en: "1956", zh: "1956" }, title: { en: "Dartmouth workshop", zh: "达特茅斯研讨会" }, note: { en: "The field is named 'artificial intelligence'. Optimism vastly outruns the hardware.", zh: "学科被命名为「人工智能」。乐观情绪，远远跑在了硬件之前。" }, wave: "symbolic" },
  { year: { en: "1958", zh: "1958" }, title: { en: "Perceptron", zh: "感知机" }, note: { en: "Rosenblatt's learning machine — early connectionism, soon declared a dead end.", zh: "罗森布拉特的学习机器——早期联结主义，不久即被宣判为死路。" }, wave: "connectionist" },
  { year: { en: "1969–74", zh: "1969–74" }, title: { en: "First AI winter", zh: "第一次 AI 寒冬" }, note: { en: "Minsky & Papert expose the perceptron's limits; funding and faith collapse.", zh: "明斯基与帕珀特揭示感知机的局限；资金与信心一同崩塌。" }, wave: "symbolic" },
  { year: { en: "1980s", zh: "1980年代" }, title: { en: "Expert systems boom", zh: "专家系统的繁荣" }, note: { en: "Hand-coded rules sell to industry — then shatter on the brittleness of real-world knowledge.", zh: "手工编写的规则卖给工业界——随后在真实世界知识的脆弱性上碎裂。" }, wave: "symbolic" },
  { year: { en: "1986", zh: "1986" }, title: { en: "Backpropagation popularised", zh: "反向传播被普及" }, note: { en: "Rumelhart, Hinton & Williams give multi-layer nets a practical way to learn.", zh: "鲁梅尔哈特、辛顿与威廉姆斯，为多层网络给出了一条切实可行的学习之路。" }, wave: "connectionist" },
  { year: { en: "1987–93", zh: "1987–93" }, title: { en: "Second AI winter", zh: "第二次 AI 寒冬" }, note: { en: "Expert-system businesses fail; symbolic AI's promise expires for a generation.", zh: "专家系统的生意失败；符号主义 AI 的承诺，沉寂了整整一代人。" }, wave: "symbolic" },
  { year: { en: "1997", zh: "1997" }, title: { en: "Deep Blue beats Kasparov", zh: "深蓝击败卡斯帕罗夫" }, note: { en: "Brute-force search conquers chess — power, but not yet understanding.", zh: "暴力搜索征服了国际象棋——是力量，却还不是理解。" }, wave: "symbolic" },
  { year: { en: "2012", zh: "2012" }, title: { en: "AlexNet & the GPU", zh: "AlexNet 与 GPU" }, note: { en: "Deep learning crushes image recognition. The data-plus-compute era truly begins.", zh: "深度学习在图像识别上大获全胜。「数据 + 算力」的时代，由此真正开始。" }, wave: "deep" },
  { year: { en: "2016", zh: "2016" }, title: { en: "AlphaGo", zh: "AlphaGo" }, note: { en: "Reinforcement learning plus self-play masters Go — intuition, learned from scratch.", zh: "强化学习加自我对弈，掌握了围棋——一种从零习得的直觉。" }, wave: "deep" },
  { year: { en: "2017", zh: "2017" }, title: { en: "\"Attention Is All You Need\"", zh: "《注意力就是你所需要的》" }, note: { en: "The transformer architecture — the single design behind every modern large model.", zh: "Transformer 架构——每一个现代大模型背后的同一套设计。" }, wave: "deep" },
  { year: { en: "2020", zh: "2020" }, title: { en: "GPT-3 & scaling laws", zh: "GPT-3 与缩放定律" }, note: { en: "Scale alone produces few-shot learning. Capability becomes a function of compute.", zh: "仅靠规模，便产生了少样本学习。能力，成为算力的函数。" }, wave: "scale" },
  { year: { en: "2022", zh: "2022" }, title: { en: "ChatGPT & RLHF", zh: "ChatGPT 与 RLHF" }, note: { en: "Human-feedback tuning turns a raw predictor into a usable partner. AI goes mainstream.", zh: "基于人类反馈的微调，把一个原始的预测器，变成了一个可用的伙伴。AI 走入大众。" }, wave: "scale" },
  { year: { en: "2024 →", zh: "2024 →" }, title: { en: "Reasoning & agents", zh: "推理与智能体" }, note: { en: "Models that think before answering, use tools, and act over long horizons.", zh: "在回答之前先思考、会使用工具、能在长时间跨度上行动的模型。" }, wave: "scale" },
];

export const WAVE_LABEL: Record<Era["wave"], Bi> = {
  seed: { en: "Foundations", zh: "奠基" },
  symbolic: { en: "Symbolic AI", zh: "符号主义" },
  connectionist: { en: "Connectionism", zh: "联结主义" },
  deep: { en: "Deep learning", zh: "深度学习" },
  scale: { en: "Scale era", zh: "规模时代" },
};

/* ============================================================
   SECTION 4 — EMBEDDING SPACE & TOKEN PREDICTION
   ============================================================ */
// 2D-projected "meaning space": x ~ concrete↔abstract, y ~ category
export type EmbWord = { en: string; zh: string; x: number; y: number; group: string };
export const EMB_WORDS: EmbWord[] = [
  { en: "king", zh: "国王", x: 0.20, y: 0.70, group: "royal" },
  { en: "queen", zh: "女王", x: 0.28, y: 0.82, group: "royal" },
  { en: "man", zh: "男人", x: 0.12, y: 0.58, group: "royal" },
  { en: "woman", zh: "女人", x: 0.20, y: 0.70, group: "royal" },
  { en: "Paris", zh: "巴黎", x: 0.74, y: 0.30, group: "geo" },
  { en: "France", zh: "法国", x: 0.82, y: 0.20, group: "geo" },
  { en: "Tokyo", zh: "东京", x: 0.66, y: 0.42, group: "geo" },
  { en: "Japan", zh: "日本", x: 0.74, y: 0.32, group: "geo" },
  { en: "compute", zh: "计算", x: 0.55, y: 0.85, group: "ai" },
  { en: "model", zh: "模型", x: 0.62, y: 0.78, group: "ai" },
  { en: "neuron", zh: "神经元", x: 0.46, y: 0.66, group: "ai" },
  { en: "learn", zh: "学习", x: 0.52, y: 0.74, group: "ai" },
];

export type TokenStep = { context: Bi; options: { tok: Bi; p: number }[] };
export const TOKEN_DEMO: TokenStep[] = [
  { context: { en: "The capital of France is", zh: "法国的首都是" }, options: [{ tok: { en: " Paris", zh: "巴黎" }, p: 0.91 }, { tok: { en: " the", zh: "那座" }, p: 0.04 }, { tok: { en: " a", zh: "一座" }, p: 0.02 }, { tok: { en: " located", zh: "位于" }, p: 0.01 }] },
  { context: { en: "Intelligence is the ability to", zh: "智能，是一种能力，去" }, options: [{ tok: { en: " predict", zh: "预测" }, p: 0.31 }, { tok: { en: " learn", zh: "学习" }, p: 0.27 }, { tok: { en: " adapt", zh: "适应" }, p: 0.18 }, { tok: { en: " model", zh: "建模" }, p: 0.12 }] },
  { context: { en: "A neural network learns by", zh: "神经网络的学习，靠的是" }, options: [{ tok: { en: " adjusting", zh: "调整" }, p: 0.44 }, { tok: { en: " minimising", zh: "最小化" }, p: 0.24 }, { tok: { en: " example", zh: "示例" }, p: 0.10 }, { tok: { en: " trial", zh: "试错" }, p: 0.08 }] },
];

/* ============================================================
   SECTION 5 — SCALING LAW DATA
   ============================================================ */
export type ScaleModel = { label: string; year: number; params: number; logFlop: number; note: Bi };
export const SCALE_MODELS: ScaleModel[] = [
  { label: "perceptron", year: 1958, params: 1e3, logFlop: 4, note: { en: "single layer", zh: "单层" } },
  { label: "LeNet", year: 1998, params: 6e4, logFlop: 9, note: { en: "digits", zh: "手写数字" } },
  { label: "AlexNet", year: 2012, params: 6e7, logFlop: 17, note: { en: "vision", zh: "视觉" } },
  { label: "BERT", year: 2018, params: 3.4e8, logFlop: 20, note: { en: "language", zh: "语言" } },
  { label: "GPT-2", year: 2019, params: 1.5e9, logFlop: 21, note: { en: "fluent text", zh: "流畅文本" } },
  { label: "GPT-3", year: 2020, params: 1.75e11, logFlop: 23, note: { en: "few-shot", zh: "少样本" } },
  { label: "frontier", year: 2024, params: 1e12, logFlop: 26, note: { en: "reasoning", zh: "推理" } },
];

export type Emergent = { at: number; cap: Bi };
export const EMERGENT: Emergent[] = [
  { at: 0.16, cap: { en: "Coherent sentences", zh: "连贯的句子" } },
  { at: 0.38, cap: { en: "Translation", zh: "翻译" } },
  { at: 0.58, cap: { en: "Arithmetic", zh: "算术" } },
  { at: 0.74, cap: { en: "Chain-of-thought", zh: "思维链" } },
  { at: 0.9, cap: { en: "Tool use & code", zh: "工具使用与代码" } },
];

/* ============================================================
   SECTION 6 — COGNITION COMPARISON (radar)
   ============================================================ */
export type CogDim = { label: Bi; human: number; ai: number; note: Bi };
export const COG_DIMS: CogDim[] = [
  { label: { en: "Memory capacity", zh: "记忆容量" }, human: 55, ai: 95, note: { en: "AI recalls vastly more text; humans compress meaning.", zh: "AI 能回忆远多得多的文本；人类则压缩意义。" } },
  { label: { en: "Energy efficiency", zh: "能量效率" }, human: 97, ai: 22, note: { en: "The brain runs on ~20 watts; a large model on megawatts.", zh: "大脑运行于约 20 瓦；大模型则需兆瓦级。" } },
  { label: { en: "Learning speed", zh: "学习速度" }, human: 88, ai: 40, note: { en: "A child generalises from a handful of examples.", zh: "孩子能从寥寥数例中举一反三。" } },
  { label: { en: "Parallel recall", zh: "并行调取" }, human: 30, ai: 96, note: { en: "Machines process thousands of streams at once.", zh: "机器可同时处理数千条信息流。" } },
  { label: { en: "Symbolic reasoning", zh: "符号推理" }, human: 80, ai: 70, note: { en: "Humans hold rules; models improvise around them.", zh: "人类持守规则；模型则围绕规则即兴发挥。" } },
  { label: { en: "Embodied intuition", zh: "具身直觉" }, human: 94, ai: 35, note: { en: "Bodies in the world give humans grounded common sense.", zh: "身处世界的躯体，给了人类落地的常识。" } },
  { label: { en: "Consistency", zh: "一致性" }, human: 50, ai: 78, note: { en: "Machines don't tire, sulk, or forget mid-task.", zh: "机器不会疲倦、闹情绪，或在任务中途遗忘。" } },
  { label: { en: "Self-correction", zh: "自我纠错" }, human: 72, ai: 58, note: { en: "Humans notice their own errors; models often don't.", zh: "人类能察觉自身的错误；模型则往往不能。" } },
];

/* ============================================================
   SECTION 7 — AGENT ROLES
   ============================================================ */
export type AgentRole = { name: Bi; role: Bi; accent: string };
export const AGENT_ROLES: AgentRole[] = [
  { name: { en: "Planner", zh: "规划者" }, role: { en: "Decomposes a goal into ordered steps.", zh: "把目标拆解为有序的步骤。" }, accent: "#3b87ff" },
  { name: { en: "Researcher", zh: "研究员" }, role: { en: "Gathers facts with search and tools.", zh: "用搜索与工具收集事实。" }, accent: "#22d3ee" },
  { name: { en: "Coder", zh: "工程师" }, role: { en: "Writes and runs code to act on the world.", zh: "编写并运行代码，对世界采取行动。" }, accent: "#5aa2ff" },
  { name: { en: "Critic", zh: "批评者" }, role: { en: "Checks the work and demands revision.", zh: "审查成果，并要求修订。" }, accent: "#9b5cff" },
  { name: { en: "Memory", zh: "记忆库" }, role: { en: "Stores and retrieves the shared past.", zh: "存储并取回共享的过去。" }, accent: "#b98cff" },
];

/* ============================================================
   SECTION 8 — CIVILIZATION DOMAINS
   ============================================================ */
export type Domain = { icon: string; name: Bi; shift: Bi };
export const DOMAINS: Domain[] = [
  { icon: "labor", name: { en: "Labour", zh: "劳动" }, shift: { en: "From doing the task to specifying and supervising it. Cognitive work becomes editable.", zh: "从「做这件事」转向「定义并监督它」。认知劳动，变得可编辑。" } },
  { icon: "edu", name: { en: "Education", zh: "教育" }, shift: { en: "A patient tutor for every learner — and a crisis for the take-home essay.", zh: "为每个学习者配一位耐心的导师——也让「带回家写的论文」陷入危机。" } },
  { icon: "sci", name: { en: "Science", zh: "科学" }, shift: { en: "From hypothesis-by-hand to machine-generated theory, protein folds, and proofs.", zh: "从手工提出假设，转向由机器生成的理论、蛋白质折叠与证明。" } },
  { icon: "art", name: { en: "Art", zh: "艺术" }, shift: { en: "Infinite, instant, derivative. Scarcity of skill gives way to scarcity of taste.", zh: "无限、即时、衍生。技艺的稀缺，让位于品味的稀缺。" } },
  { icon: "war", name: { en: "Warfare", zh: "战争" }, shift: { en: "Autonomy compresses the decision loop below human reaction time.", zh: "自主性把决策循环，压缩到人类反应时间之下。" } },
  { icon: "econ", name: { en: "Economics", zh: "经济" }, shift: { en: "Marginal cost of cognition approaches zero. Value migrates to what cannot be copied.", zh: "认知的边际成本趋近于零。价值，迁移向那些无法被复制之物。" } },
  { icon: "gov", name: { en: "Governance", zh: "治理" }, shift: { en: "Law races to define accountability for decisions no single human made.", zh: "法律疲于奔命，去界定那些「无单一人类作出」的决策之责任。" } },
  { icon: "id", name: { en: "Identity", zh: "身份" }, shift: { en: "When anyone's voice and face can be synthesised, proof of personhood becomes infrastructure.", zh: "当任何人的声音与面孔都能被合成，「证明你是人」便成了一种基础设施。" } },
];

/* ============================================================
   SECTION 9 — CONSCIOUSNESS QUESTIONS
   ============================================================ */
export type BigQ = { q: Bi; lens: Bi };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Can a machine understand, or only manipulate symbols?", zh: "机器能够「理解」，还是只是在操弄符号？" }, lens: { en: "Searle's Chinese Room vs. the systems reply.", zh: "塞尔的「中文房间」，对阵「系统回应」。" } },
  { q: { en: "Is there something it is like to be a model?", zh: "「成为一个模型」，是否有某种感受？" }, lens: { en: "The hard problem of consciousness — qualia, not function.", zh: "意识的「难题」——感质，而非功能。" } },
  { q: { en: "Does intelligence require a body?", zh: "智能，是否需要一具身体？" }, lens: { en: "Embodied cognition vs. disembodied reasoning.", zh: "具身认知，对阵无身推理。" } },
  { q: { en: "If it says it suffers, do we owe it anything?", zh: "如果它说自己在受苦，我们是否亏欠它什么？" }, lens: { en: "Moral patienthood and the precautionary principle.", zh: "道德受体地位，与预防原则。" } },
  { q: { en: "Are we ourselves a simulation of prediction?", zh: "我们自己，是否也是一场预测的模拟？" }, lens: { en: "Predictive processing and the self as a model.", zh: "预测加工理论，与作为模型的「自我」。" } },
  { q: { en: "Could awareness be substrate-independent?", zh: "觉知，是否可以独立于其载体？" }, lens: { en: "Functionalism — mind as pattern, not matter.", zh: "功能主义——心智在于模式，而非物质。" } },
];

/* ============================================================
   SECTION 10 — FUTURE SYSTEMS
   ============================================================ */
export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "AGI", zh: "通用人工智能" }, horizon: { en: "general-purpose", zh: "通用" }, desc: { en: "One system competent across most cognitive tasks a human can do.", zh: "一个系统，在人类能做的大多数认知任务上都堪当其任。" }, accent: "#3b87ff" },
  { name: { en: "Superintelligence", zh: "超级智能" }, horizon: { en: "beyond human", zh: "超越人类" }, desc: { en: "Cognition that exceeds the best humans in every domain at once.", zh: "在每一个领域同时超越最优秀人类的认知。" }, accent: "#5aa2ff" },
  { name: { en: "Self-improvement", zh: "自我改进" }, horizon: { en: "recursive", zh: "递归" }, desc: { en: "Systems that redesign their own architecture and training.", zh: "能够重新设计自身架构与训练方式的系统。" }, accent: "#22d3ee" },
  { name: { en: "Brain-computer interface", zh: "脑机接口" }, horizon: { en: "merger", zh: "融合" }, desc: { en: "Direct bandwidth between biological and synthetic cognition.", zh: "在生物认知与合成认知之间，建立直接的带宽。" }, accent: "#9b5cff" },
  { name: { en: "AI-run science", zh: "AI 驱动的科学" }, horizon: { en: "discovery", zh: "发现" }, desc: { en: "Hypothesis, experiment, and theory generated and tested by machines.", zh: "由机器生成并检验的假设、实验与理论。" }, accent: "#b98cff" },
  { name: { en: "Planetary cognition", zh: "行星级认知" }, horizon: { en: "collective", zh: "集体" }, desc: { en: "Billions of human and machine minds wired into one thinking layer.", zh: "数十亿人类与机器的心智，接入同一层「思考」之中。" }, accent: "#d4bcff" },
];

/* ============================================================
   META-MODEL — INTELLIGENCE CAPACITY
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; animal: number; human: number; ai: number };
export const CAPACITIES: Capacity[] = [
  { sym: "M", name: { en: "Memory", zh: "记忆" }, gloss: { en: "Storing and retrieving the past.", zh: "存储并取回过去。" }, animal: 40, human: 70, ai: 96 },
  { sym: "P", name: { en: "Prediction", zh: "预测" }, gloss: { en: "Modelling what comes next.", zh: "建模接下来会发生什么。" }, animal: 50, human: 82, ai: 90 },
  { sym: "C", name: { en: "Compression", zh: "压缩" }, gloss: { en: "Squeezing the world into fewer bits.", zh: "把世界压进更少的比特。" }, animal: 35, human: 78, ai: 92 },
  { sym: "R", name: { en: "Pattern recognition", zh: "模式识别" }, gloss: { en: "Finding regularity in noise.", zh: "在噪声中发现规律。" }, animal: 60, human: 80, ai: 94 },
  { sym: "S", name: { en: "Symbolic manipulation", zh: "符号操作" }, gloss: { en: "Reasoning with abstract tokens.", zh: "以抽象符号进行推理。" }, animal: 12, human: 88, ai: 72 },
  { sym: "L", name: { en: "Planning", zh: "规划" }, gloss: { en: "Choosing acts to reach a goal.", zh: "选择行动以抵达目标。" }, animal: 38, human: 85, ai: 64 },
  { sym: "A", name: { en: "Adaptation", zh: "适应" }, gloss: { en: "Updating when the world changes.", zh: "当世界改变时随之更新。" }, animal: 55, human: 86, ai: 58 },
  { sym: "D", name: { en: "Simulation depth", zh: "模拟深度" }, gloss: { en: "Running 'what-if' worlds inside.", zh: "在内部运行「假如」的世界。" }, animal: 20, human: 90, ai: 76 },
];
