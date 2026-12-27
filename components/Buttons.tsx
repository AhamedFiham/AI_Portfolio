"use client";

import { useStudio } from "./Studio";
import { Arrow } from "./Icons";

export function StartButton({ variant }: { variant: "blue" | "black" | "white" | "link" }) {
  const { openBrief } = useStudio();
  return (
    <button type="button" className={variant === "link" ? "textlink" : `btn btn-${variant}`} onClick={openBrief}>
      Start a project <Arrow />
    </button>
  );
}
