"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(query); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(query).matches,
    () => false,
  );
}

/** Silent preview that only downloads and plays while it is on screen. */
export function LoopVideo({ id, playing }: { id: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (!playing) { v.pause(); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);
  return <video ref={ref} src={`/media/${id}-loop.mp4`} poster={`/media/${id}.jpg`} muted loop playsInline preload="none" disablePictureInPicture onContextMenu={(e) => e.preventDefault()} tabIndex={-1} aria-hidden="true" />;
}
