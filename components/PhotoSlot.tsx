import type { CSSProperties } from "react";
import Image from "next/image";
import { revealDelay, type RevealVariant } from "./reveal";

type PhotoSlotProps = {
  label: string;
  className?: string;
  style?: CSSProperties;
  src?: string;
  sizes?: string;
  preload?: boolean;
  objectPosition?: string;
  reveal?: RevealVariant;
  revealDelayMs?: number;
};

export function PhotoSlot({
  label,
  className,
  style,
  src,
  sizes = "100vw",
  preload = false,
  objectPosition = "center",
  reveal,
  revealDelayMs = 0,
}: PhotoSlotProps) {
  const classes = ["ph", src ? "has" : "", className].filter(Boolean).join(" ");
  const media = src ? (
    <Image
      src={src}
      alt={label}
      fill
      sizes={sizes}
      preload={preload}
      style={{ objectFit: "cover", objectPosition }}
    />
  ) : (
    label
  );

  return (
    <div
      className={classes}
      style={{ ...style, ...revealDelay(revealDelayMs) }}
      data-reveal={reveal}
    >
      {reveal === "clip" ? <div className="ph-clip">{media}</div> : media}
    </div>
  );
}
