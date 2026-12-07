// theme.ts — Single Source of Truth for Remotion projects.
import { Easing } from "remotion";

export const theme = {
  colors: {
    bg: "#0A0A0F",
    bgAlt: "#12121A",
    primary: "#7C3AED", // Hero color: max one focal element per frame
    accent: "#22D3EE",
    text: "#F4F4F5",
    textDim: "#A1A1AA",
    glow: "rgba(124, 58, 237, 0.4)",
  },
  fonts: {
    display: "Noto Sans TC, Clash Display, sans-serif",
    body: "Noto Sans TC, Inter, sans-serif",
    mono: "JetBrains Mono, monospace",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),     // easeOutExpo — entrances
    inOut: Easing.bezier(0.83, 0, 0.17, 1), // easeInOutQuint — moves & Ken Burns
    in: Easing.bezier(0.7, 0, 0.84, 0),     // exits only
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
    heavy: { damping: 30, stiffness: 80, mass: 3 },
  },
} as const;
