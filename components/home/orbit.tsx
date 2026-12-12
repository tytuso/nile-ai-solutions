"use client";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { point } from "./field";

// Move glints along the same projected paths as the pre-rendered filaments.
// The full field stays visible when motion is disabled or JS is unavailable.
function draw(context: CanvasRenderingContext2D, time: number) {
  context.clearRect(0, 0, 900, 780);
  context.globalCompositeOperation = "lighter";
  for (let i = 0; i < 34; i++) {
    const v = Math.sin(i * 8.1) * 0.44,
      lift = 7 + ((i * 23) % 37);
    const phase = i * 2.4 + time * (0.19 + (i % 7) * 0.055);
    const [x, y, z] = point(phase, v, lift);
    const depth = (z + 390) / 780;
    context.strokeStyle = y > 420 ? "#60b4ff" : "#7bffe9";
    context.lineWidth = 1.15;
    context.globalAlpha = 0.68 * depth;
    context.beginPath();
    for (let k = 0; k <= 15; k++) {
      const [px, py] = point(phase - 0.0038 * k, v, lift);
      context.lineTo(px, py);
    }
    context.stroke();
    context.globalAlpha = depth;
    const glow = context.createRadialGradient(x, y, 0, x, y, 14);
    glow.addColorStop(0, "#f0ffff");
    glow.addColorStop(0.16, "#86fef7");
    glow.addColorStop(0.32, "#19e9f990");
    glow.addColorStop(1, "#02b7ff00");
    context.fillStyle = glow;
    context.fillRect(x - 14, y - 14, 28, 28);
  }
}

export function Orbit() {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!context || !canvas || paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      visible = false;
    function tick(now: number) {
      if (now - last >= 1000 / 30 - 1) {
        time.current += Math.min(now - last, 66) / 1000;
        draw(context!, time.current);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!reduced.matches && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return (
    <div className="orb">
      <Image
        src="/showcase/orbit.webp"
        alt=""
        width={1260}
        height={1092}
        unoptimized
        preload
      />
      <canvas aria-hidden="true" ref={ref} width={900} height={780} />
      <button
        type="button"
        className="motion-control"
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
