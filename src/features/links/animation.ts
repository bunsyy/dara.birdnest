import type { CSSProperties } from "react"

// Delay step for the entrance animation in styles.css.
export const step = (i: number) => ({ "--i": Math.min(i, 6) }) as CSSProperties
