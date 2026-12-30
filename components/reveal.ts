import type { CSSProperties } from "react";

export type RevealVariant = "up" | "clip";

export function revealDelay(ms: number): CSSProperties | undefined {
  if (!ms) {
    return undefined;
  }

  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
