"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";

const frames = [
  [
    "explorer",
    "Ministry of Local Government",
    "Find a local government office online.",
    "/projects#clients",
  ],
  [
    "nileflow",
    "NileFlow",
    "Answer a visitor’s question and pass the conversation to a person.",
    "/projects/nileflow",
  ],
  [
    "workspace",
    "NileStock",
    "Manage sales and inventory in one workspace.",
    "/projects/nilestock",
  ],
  [
    "gulako",
    "Gulako",
    "Take orders from a mobile storefront.",
    "/projects/gulako",
  ],
  [
    "applypilot",
    "ApplyPilot",
    "Compare a CV with a job description.",
    "/projects/applypilot",
  ],
];
export function Reel() {
  const modal = useRef<HTMLDialogElement>(null);
  const [index, change] = useState(0);
  const [playing, play] = useState(false);
  const [show, toggle] = useState(false);
  const [finished, finish] = useState(false);
  const [picture, name, caption, href] = frames[index];
  function jump(to: number) {
    change((to + frames.length) % frames.length);
    finish(false);
  }
  function advance() {
    if (index === frames.length - 1) {
      finish(true);
      play(false);
    } else jump(index + 1);
  }
  return (
    <>
      <button
        type="button"
        className="watch"
        onClick={() => {
          jump(0);
          toggle(true);
          play(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          modal.current?.showModal();
        }}
      >
        <span>
          <Play size={18} fill="currentColor" />
        </span>
        Watch showreel <small>0:25</small>
      </button>
      <dialog
        ref={modal}
        className="cinema"
        aria-label="Project showreel"
        onClose={() => {
          play(false);
          toggle(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") jump(index + 1);
          if (e.key === "ArrowLeft") jump(index - 1);
        }}
      >
        {show && (
          <div className="player">
            <div className="player-bar">
              <span>Nile AI Solutions &nbsp; / &nbsp; Selected work</span>
              <button
                onClick={() => modal.current?.close()}
                aria-label="Close showreel"
              >
                <X />
              </button>
            </div>
            <div className="scene" key={picture}>
              <Image
                src={"/showcase/" + picture + ".webp"}
                width={1280}
                height={830}
                alt={name + " interface"}
                loading="eager"
                sizes="(max-width:750px) 94vw, 55vw"
                unoptimized
              />
              <div>
                <p className="label">
                  0{index + 1} / 0{frames.length}
                </p>
                <h2>{name}</h2>
                <p>{caption}</p>
                <Link
                  onClick={() => modal.current?.close()}
                  href={href}
                  className="go"
                >
                  Explore project <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
            <div className="filmtrack" aria-hidden="true">
              {frames.map(([id], i) => (
                <span key={id}>
                  {i === index ? (
                    <i
                      style={{
                        animationPlayState: playing ? "running" : "paused",
                      }}
                      onAnimationEnd={advance}
                    />
                  ) : i < index ? (
                    <b />
                  ) : null}
                </span>
              ))}
            </div>
            <div className="transport">
              <button
                aria-label="Previous project"
                onClick={() => jump(index - 1)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label={finished ? "Replay" : playing ? "Pause" : "Play"}
                onClick={() => {
                  if (finished) jump(0);
                  play(!playing);
                }}
              >
                {finished ? <RotateCcw /> : playing ? <Pause /> : <Play />}
              </button>
              <button aria-label="Next project" onClick={() => jump(index + 1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
