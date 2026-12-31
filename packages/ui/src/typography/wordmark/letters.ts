// Azure Code keeps the O centred at x=162 for the home screen animation.
export type WordmarkLetter = {
  readonly letter: string
  readonly cx: number
  readonly weak: string
  readonly stem: string
  readonly fill: string
}

export const MARK = { width: 234, height: 42, letterWidth: 24, letterHeight: 30, gap: 6 } as const

export const LETTERS: readonly WordmarkLetter[] = [
  {
    letter: "A",
    cx: 9,
    weak: "M0 12h18v1h-18Z",
    stem: "M0 6h18v3H0ZM0 9h18v3H0ZM0 12h6v3H0ZM12 12h6v3H12ZM0 15h6v3H0ZM12 15h6v3H12ZM0 18h18v3H0ZM0 21h18v3H0ZM0 24h6v3H0ZM12 24h6v3H12ZM0 27h6v3H0ZM12 27h6v3H12ZM0 30h6v3H0ZM12 30h6v3H12ZM0 33h6v3H0ZM12 33h6v3H12Z",
    fill: "var(--icon-base)",
  },
  {
    letter: "Z",
    cx: 32,
    weak: "M23 12h18v1h-18Z",
    stem: "M23 6h18v3H23ZM23 9h18v3H23ZM35 12h6v3H35ZM32 15h6v3H32ZM29 18h6v3H29ZM29 21h6v3H29ZM26 24h6v3H26ZM23 27h6v3H23ZM23 30h18v3H23ZM23 33h18v3H23Z",
    fill: "var(--icon-base)",
  },
  {
    letter: "U",
    cx: 55,
    weak: "M46 12h18v1h-18Z",
    stem: "M46 6h6v3H46ZM58 6h6v3H58ZM46 9h6v3H46ZM58 9h6v3H58ZM46 12h6v3H46ZM58 12h6v3H58ZM46 15h6v3H46ZM58 15h6v3H58ZM46 18h6v3H46ZM58 18h6v3H58ZM46 21h6v3H46ZM58 21h6v3H58ZM46 24h6v3H46ZM58 24h6v3H58ZM46 27h6v3H46ZM58 27h6v3H58ZM46 30h18v3H46ZM46 33h18v3H46Z",
    fill: "var(--icon-base)",
  },
  {
    letter: "R",
    cx: 78,
    weak: "M69 12h18v1h-18Z",
    stem: "M69 6h18v3H69ZM69 9h18v3H69ZM69 12h6v3H69ZM81 12h6v3H81ZM69 15h6v3H69ZM81 15h6v3H81ZM69 18h18v3H69ZM69 21h18v3H69ZM69 24h12v3H69ZM69 27h6v3H69ZM78 27h6v3H78ZM69 30h6v3H69ZM81 30h6v3H81ZM69 33h6v3H69ZM81 33h6v3H81Z",
    fill: "var(--icon-base)",
  },
  {
    letter: "E",
    cx: 101,
    weak: "M92 12h18v1h-18Z",
    stem: "M92 6h18v3H92ZM92 9h18v3H92ZM92 12h6v3H92ZM92 15h6v3H92ZM92 18h15v3H92ZM92 21h15v3H92ZM92 24h6v3H92ZM92 27h6v3H92ZM92 30h18v3H92ZM92 33h18v3H92Z",
    fill: "var(--icon-base)",
  },
  {
    letter: "C",
    cx: 132,
    weak: "M126 27H138V30H126Z",
    stem: "M120 6H144V12H120ZM120 12H126V36H120ZM126 30H144V36H126Z",
    fill: "var(--icon-strong-base)",
  },
  {
    letter: "O",
    cx: 162,
    weak: "M156 18H168V30H156Z",
    stem: "M150 6H174V12H150ZM150 12H156V36H150ZM168 12H174V36H168ZM156 30H168V36H156Z",
    fill: "var(--icon-strong-base)",
  },
  {
    letter: "D",
    cx: 192,
    weak: "M198 30H186V18H198V30Z",
    stem: "M198 12H186V30H198V12ZM204 36H180V6H198V0H204V36Z",
    fill: "var(--icon-strong-base)",
  },
  {
    letter: "E",
    cx: 222,
    weak: "M216 15H228V18H216Z",
    stem: "M210 6H234V12H210ZM210 12H216V36H210ZM216 18H228V24H216ZM216 30H234V36H216Z",
    fill: "var(--icon-strong-base)",
  },
]
