"use client";

import { useState } from "react";
import { categories, work, type Category, type Work } from "@/lib/work";
import { StartButton } from "./Buttons";
import { Pause, Play } from "./Icons";
import { LoopVideo, useReducedMotion } from "./LoopVideo";
import { useStudio } from "./Studio";

export function VideoCard({ item, playing, wide }: { item: Work; playing: boolean; wide?: boolean }) {
  const { openVideo } = useStudio();
  return (
    <button type="button" className={wide ? "card card-wide" : "card"} onClick={() => openVideo(item)} aria-label={`Play ${item.title}, ${item.length}`}>
      <LoopVideo id={item.id} playing={playing} />
      <span className="play"><Play /></span>
      <span className="card-text">
        <b>{item.title}</b>
        {wide && <span>{item.category}</span>}
        <time>{item.length}</time>
      </span>
    </button>
  );
}

export function WorkGrid() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState<boolean | null>(null);
  const playing = paused === null ? !reduced : !paused;
  const [cat, setCat] = useState<Category>("Featured");
  const items = work.filter((w) => (cat === "Featured" ? w.featured : w.category === cat));

  function choose(c: Category) {
    setCat(c);
    // The filter bar sticks, so bring the top of the new set back into view.
    const top = document.getElementById("work")!.getBoundingClientRect().top;
    if (top < -80) document.getElementById("work-grid")!.scrollIntoView();
  }

  return (
    <section className="wrap work" id="work">
      <div className="head">
        <h2>Our <span>work.</span></h2>
        <button type="button" className="round" onClick={() => setPaused(playing)} aria-label={playing ? "Pause previews" : "Play previews"}>{playing ? <Pause /> : <Play />}</button>
      </div>
      <div className="filters" role="group" aria-label="Filter videos">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} onClick={() => choose(c)}>{c}</button>
        ))}
      </div>
      <div className="grid" id="work-grid">
        {items.map((w) => <VideoCard key={w.id} item={w} playing={playing} />)}
      </div>
      <div className="work-foot">
        <p>Every video here was made with AI.</p>
        <StartButton variant="link" />
      </div>
    </section>
  );
}

export function WideRow({ items }: { items: Work[] }) {
  const reduced = useReducedMotion();
  return <div className="wide-row">{items.map((w) => <VideoCard key={w.id} item={w} playing={!reduced} wide />)}</div>;
}
