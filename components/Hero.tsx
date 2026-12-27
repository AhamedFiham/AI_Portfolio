"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { heroReel } from "@/lib/work";
import { StartButton } from "./Buttons";
import { Left, Pause, Play, Right } from "./Icons";
import { LoopVideo, useReducedMotion } from "./LoopVideo";
import { useStudio } from "./Studio";

const n = heroReel.length;
const half = Math.floor(n / 2);

export function Hero() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState<boolean | null>(null);
  const [index, setIndex] = useState(0);
  const { openVideo } = useStudio();
  const playing = paused === null ? !reduced : !paused;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => { if (!document.hidden) setIndex((i) => i + 1); }, 3600);
    return () => clearInterval(t);
  }, [playing, index]);

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>Ads, UGC and dramas, <span>made with AI.</span></h1>
        <p>You bring the idea. We make the video, with no camera, cast or shoot day.</p>
        <StartButton variant="blue" />
      </div>

      <div className="fan" role="group" aria-label="Selected videos">
        {heroReel.map((w, i) => {
          const at = ((((i - index + half) % n) + n) % n) - half;
          const visible = Math.abs(at) <= 4;
          return (
            <button
              key={w.id}
              type="button"
              className="fan-card"
              style={{ "--at": at, "--drop": at * at } as CSSProperties}
              data-edge={Math.abs(at) === half || undefined}
              tabIndex={Math.abs(at) <= 2 ? 0 : -1}
              aria-hidden={!visible}
              aria-label={`Play ${w.title}`}
              onClick={() => openVideo(w)}
            >
              <LoopVideo id={w.id} playing={playing && visible} />
              <span className="play"><Play /></span>
            </button>
          );
        })}
      </div>
      <div className="fan-controls">
        <button type="button" className="round" onClick={() => setIndex((i) => i - 1)} aria-label="Previous video"><Left /></button>
        <button type="button" className="round" onClick={() => setPaused(playing)} aria-label={playing ? "Pause previews" : "Play previews"}>{playing ? <Pause /> : <Play />}</button>
        <button type="button" className="round" onClick={() => setIndex((i) => i + 1)} aria-label="Next video"><Right /></button>
      </div>
    </section>
  );
}
