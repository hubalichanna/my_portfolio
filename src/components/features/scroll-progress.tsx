"use client";

import { useScrollProgress } from "@/hooks/use-theme";

export function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        transform: `scaleX(${progress / 100})`,
        background: "linear-gradient(90deg, #8b5cf6, #ec4899, #22d3ee)",
      }}
    />
  );
}
