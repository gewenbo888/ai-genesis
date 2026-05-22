"use client";

import { useEffect, useRef } from "react";

/** Hero background: a living layered neural network with signals pulsing along edges. */
export default function NeuralCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = (canvas.width = canvas.clientWidth * dpr);
    let h = (canvas.height = canvas.clientHeight * dpr);

    type Node = { x: number; y: number; r: number; layer: number; ph: number };
    type Edge = { a: Node; b: Node; w: number };
    let nodes: Node[] = [];
    let edges: Edge[] = [];

    const COLORS = ["59,135,255", "34,211,238", "155,92,255"];

    const build = () => {
      nodes = [];
      edges = [];
      const layers = [4, 7, 9, 7, 4];
      const padX = w * 0.1;
      const usableW = w - padX * 2;
      layers.forEach((count, li) => {
        const lx = padX + (usableW * li) / (layers.length - 1);
        for (let i = 0; i < count; i++) {
          const ly = (h * (i + 1)) / (count + 1) + (Math.random() - 0.5) * 20 * dpr;
          nodes.push({ x: lx, y: ly, r: (2.4 + Math.random() * 2.2) * dpr, layer: li, ph: Math.random() * Math.PI * 2 });
        }
      });
      // connect adjacent layers, sparsely
      for (let li = 0; li < layers.length - 1; li++) {
        const cur = nodes.filter((n) => n.layer === li);
        const nxt = nodes.filter((n) => n.layer === li + 1);
        cur.forEach((a) =>
          nxt.forEach((b) => {
            if (Math.random() < 0.55) edges.push({ a, b, w: Math.random() });
          })
        );
      }
    };

    const onResize = () => {
      w = canvas.width = canvas.clientWidth * dpr;
      h = canvas.height = canvas.clientHeight * dpr;
      build();
    };
    window.addEventListener("resize", onResize);
    build();

    let tms = 0;
    const tick = () => {
      tms += 0.016;
      ctx.clearRect(0, 0, w, h);

      // edges + traveling pulses
      edges.forEach((e, i) => {
        const ci = (e.a.layer + i) % 3;
        ctx.beginPath();
        ctx.moveTo(e.a.x, e.a.y);
        ctx.lineTo(e.b.x, e.b.y);
        ctx.strokeStyle = `rgba(${COLORS[ci]},${0.04 + e.w * 0.06})`;
        ctx.lineWidth = (0.4 + e.w * 0.7) * dpr;
        ctx.stroke();

        // pulse position along the edge
        const speed = 0.18 + e.w * 0.22;
        const tt = ((tms * speed + (i % 7) * 0.13) % 1);
        const px = e.a.x + (e.b.x - e.a.x) * tt;
        const py = e.a.y + (e.b.y - e.a.y) * tt;
        const fade = Math.sin(tt * Math.PI);
        ctx.beginPath();
        ctx.arc(px, py, 1.6 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[ci]},${0.5 * fade})`;
        ctx.fill();
      });

      // nodes
      nodes.forEach((n) => {
        const ci = n.layer % 3;
        const glow = 0.5 + 0.5 * Math.sin(tms * 1.6 + n.ph);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + glow * 3 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[ci]},${0.06 + glow * 0.08})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${COLORS[ci]},${0.5 + glow * 0.4})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}
