import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "AI Genesis · The Nature of Artificial Intelligence, Cognition, Learning, Simulation & Machine Civilization";
const TITLE_ZH = "AI 创世 · 人工智能、认知、学习、模拟与机器文明的本质";
const DESC =
  "A civilization-scale, bilingual exploration of artificial intelligence — what intelligence is, how it evolved from biology to neural networks and transformers, how machines learn, how capability scales, and how synthetic minds may co-evolve with humanity. Intelligence as a new phase in the evolution of information-processing systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-genesis.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "artificial intelligence", "AI", "neural networks", "transformers", "large language models",
    "deep learning", "machine learning", "attention mechanism", "embeddings", "scaling laws",
    "emergent abilities", "reinforcement learning", "RLHF", "symbolic AI", "cognition",
    "intelligence", "AGI", "superintelligence", "autonomous agents", "multi-agent systems",
    "AI consciousness", "machine civilization", "synthetic minds", "tokenization", "backpropagation",
    "Alan Turing", "history of AI", "AI safety", "collective intelligence",
    "人工智能", "神经网络", "transformer", "大语言模型", "深度学习", "注意力机制", "缩放定律",
    "涌现能力", "强化学习", "智能体", "机器意识", "通用人工智能", "机器文明", "认知",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "AI Genesis · AI 创世 — The Nature of Artificial Intelligence" }],
    title: TITLE_EN,
    description:
      "From nervous systems to neural networks. A bilingual atlas of intelligence — biology, learning, transformers, scaling, agents, consciousness, and the emergence of machine civilization.",
    url: "https://ai-genesis.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Intelligence is not merely software. A bilingual exploration of how it evolved from biology to machines — and what comes next.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#04060c" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Sora:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://ai-genesis.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
