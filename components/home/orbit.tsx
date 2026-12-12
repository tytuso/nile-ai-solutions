"use client";
import Image from "next/image";
import { Pause, Play, Rotate3D } from "lucide-react";
import { useEffect, useRef } from "react";
import { createField } from "./field";
import { Reel } from "./reel";

const tau = Math.PI * 2;
const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

// Own the frame loop outside React. Only manual rotation changes the slider
// value so screen readers don't announce every frame of the ambient turn.
function mount(canvas: HTMLCanvasElement, button: HTMLButtonElement) {
  const prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)");
  const dialog = canvas.closest(".orb-stage")?.querySelector("dialog");
  let surface: ReturnType<typeof createField> = null;
  let visible = false,
    playing = !prefersStill.matches;
  let yaw = 0,
    pitch = 0,
    seconds = 0,
    speed = 0;
  let frame = 0,
    last = 0;
  let drag: { id: number; x: number; y: number; time: number } | null = null;

  function draw() {
    surface?.draw(yaw, pitch, seconds);
  }
  function manual() {
    const degrees = Math.round(((((yaw / tau) % 1) + 1) % 1) * 360);
    canvas.setAttribute("aria-valuenow", String(degrees));
    canvas.setAttribute("aria-valuetext", degrees + " degrees");
    draw();
  }
  function tick(now: number) {
    if (now - last >= 1000 / 30 - 1) {
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      seconds += dt;
      yaw = (yaw + (0.115 + speed) * dt) % tau;
      speed *= Math.exp(-4 * dt);
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (
      surface &&
      playing &&
      !drag &&
      visible &&
      !document.hidden &&
      !dialog?.open
    ) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function setMotion(active: boolean) {
    playing = active;
    speed = 0;
    button.dataset.playing = String(playing);
    button.setAttribute(
      "aria-label",
      playing ? "Pause animation" : "Play animation",
    );
    if (!playing) manual();
    sync();
  }
  function toggle() {
    setMotion(!playing);
  }
  function preference() {
    setMotion(!prefersStill.matches);
  }
  function size() {
    surface?.resize();
    draw();
  }
  function start() {
    surface = createField(canvas);
    if (!surface) return;
    size();
    canvas.dataset.ready = "true";
    canvas.tabIndex = 0;
    canvas.removeAttribute("aria-hidden");
    setMotion(playing);
  }
  function lost(event: Event) {
    event.preventDefault();
    surface = null;
    delete canvas.dataset.ready;
    canvas.tabIndex = -1;
    canvas.setAttribute("aria-hidden", "true");
    drag = null;
    sync();
  }
  function down(event: PointerEvent) {
    if (event.button !== 0 || !event.isPrimary || !surface) return;
    canvas.setPointerCapture(event.pointerId);
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
    };
    speed = 0;
    sync();
  }
  function move(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    const scale = 4 / canvas.clientWidth;
    const dx = (event.clientX - drag.x) * scale;
    yaw = (yaw + dx) % tau;
    pitch = clamp(pitch + (event.clientY - drag.y) * scale, 1.28);
    speed = clamp((dx * 1000) / Math.max(10, event.timeStamp - drag.time), 3);
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
    manual();
  }
  function up(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    if (
      event.type !== "pointerup" ||
      event.timeStamp - drag.time > 80 ||
      !playing
    )
      speed = 0;
    drag = null;
    sync();
  }
  function rotate(event: KeyboardEvent) {
    const step = tau / 24;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        yaw -= step;
        break;
      case "ArrowRight":
      case "ArrowUp":
        yaw += step;
        break;
      case "Home":
        yaw = pitch = seconds = 0;
        break;
      case "End":
        yaw = tau - step;
        break;
      default:
        return;
    }
    event.preventDefault();
    setMotion(false);
  }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !surface && !canvas.dataset.attempted) {
      canvas.dataset.attempted = "true";
      start();
    }
    sync();
  });
  const resize = new ResizeObserver(size);
  const overlay = new MutationObserver(sync);
  if (dialog)
    overlay.observe(dialog, { attributes: true, attributeFilter: ["open"] });
  observer.observe(canvas);
  resize.observe(canvas);
  prefersStill.addEventListener("change", preference, options);
  document.addEventListener("visibilitychange", sync, options);
  button.addEventListener("click", toggle, options);
  canvas.addEventListener("webglcontextlost", lost, options);
  canvas.addEventListener("webglcontextrestored", start, options);
  canvas.addEventListener("pointerdown", down, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("pointerup", up, options);
  canvas.addEventListener("pointercancel", up, options);
  canvas.addEventListener("lostpointercapture", up, options);
  canvas.addEventListener("keydown", rotate, options);
  return () => {
    observer.disconnect();
    overlay.disconnect();
    resize.disconnect();
    controller.abort();
    cancelAnimationFrame(frame);
    surface?.dispose();
    delete canvas.dataset.attempted;
    delete canvas.dataset.ready;
  };
}
export function Orbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (canvas.current && button.current)
      return mount(canvas.current, button.current);
  }, []);
  return (
    <div className="orb">
      <Image
        src="/showcase/orbit.webp"
        alt=""
        width={1350}
        height={1170}
        unoptimized
        preload
      />
      <canvas
        ref={canvas}
        width={900}
        height={780}
        tabIndex={-1}
        role="slider"
        aria-hidden="true"
        aria-label="Rotate 3D globe"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={0}
      />
      <div className="orbit-hint" aria-hidden="true">
        <Rotate3D size={20} />
        <span>Drag to rotate</span>
      </div>
      <button
        type="button"
        className="motion-control"
        ref={button}
        aria-label="Play animation"
      >
        <Play size={15} fill="currentColor" />
        <Pause size={15} fill="currentColor" />
      </button>
      <Reel />
    </div>
  );
}
