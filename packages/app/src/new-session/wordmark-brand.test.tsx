import { describe, expect, test } from "bun:test"
import { render } from "solid-js/web"
import { Logo, Mark, Splash } from "@opencode/ui/logo"
import { Wordmark } from "@opencode/ui/wordmark"
import { LETTERS, MARK } from "@opencode/ui/wordmark/letters"
import { LODGER_GEOMETRY } from "./wordmark"

function mount(element: () => ReturnType<typeof Wordmark>) {
  const host = document.createElement("div")
  document.body.append(host)
  const dispose = render(element, host)
  return {
    host,
    dispose: () => {
      dispose()
      host.remove()
    },
  }
}

describe("Azure Code wordmark geometry", () => {
  test("exports nine letters at the shared centres with AZURE and CODE fills", () => {
    expect(MARK).toEqual({ width: 234, height: 42, letterWidth: 24, letterHeight: 30, gap: 6 })
    expect(LETTERS.map((letter) => letter.letter)).toEqual(["A", "Z", "U", "R", "E", "C", "O", "D", "E"])
    expect(LETTERS.map((letter) => letter.cx)).toEqual([9, 32, 55, 78, 101, 132, 162, 192, 222])
    expect(LETTERS.map((letter) => letter.fill)).toEqual([
      "var(--icon-base)",
      "var(--icon-base)",
      "var(--icon-base)",
      "var(--icon-base)",
      "var(--icon-base)",
      "var(--icon-strong-base)",
      "var(--icon-strong-base)",
      "var(--icon-strong-base)",
      "var(--icon-strong-base)",
    ])
    expect(LETTERS.every((letter) => letter.weak.length > 0 && letter.stem.length > 0)).toBe(true)
    // The D matches OpenCode's `d`: square 6px strokes and the right-side ascender.
    expect(LETTERS.find((letter) => letter.letter === "D")).toMatchObject({
      weak: "M198 30H186V18H198V30Z",
      stem: "M198 12H186V30H198V12ZM204 36H180V6H198V0H204V36Z",
    })
  })

  test("static components render the nine-letter wordmark and the slime mark", () => {
    const wordmark = mount(() => <Wordmark muted={false} fade={false} />)
    try {
      const paths = [...wordmark.host.querySelectorAll("path[data-letter]")]
      expect(paths.map((path) => path.getAttribute("data-letter"))).toEqual(
        LETTERS.map((letter) => letter.letter),
      )
      expect(wordmark.host.querySelectorAll("svg").length).toBe(1)
      expect(wordmark.host.querySelectorAll("[data-letter]").length).toBe(9)
    } finally {
      wordmark.dispose()
    }

    const logo = mount(() => <Logo />)
    try {
      expect([...logo.host.querySelectorAll("g[data-letter]")].map((group) => group.getAttribute("data-letter"))).toEqual(
        LETTERS.map((letter) => letter.letter),
      )
      expect(logo.host.querySelectorAll("[data-letter]").length).toBe(9)
    } finally {
      logo.dispose()
    }

    const mark = mount(() => <Mark />)
    try {
      expect(mark.host.querySelector("svg image")?.getAttribute("href")).toBeTruthy()
    } finally {
      mark.dispose()
    }

    const splash = mount(() => <Splash />)
    try {
      expect(splash.host.querySelector("svg image")?.getAttribute("href")).toBeTruthy()
    } finally {
      splash.dispose()
    }
  })

  test("the animated lodger starts in the O counter (index 6, centre 162) with its notch and grip geometry", () => {
    expect(LODGER_GEOMETRY.letterIndex).toBe(6)
    expect(LETTERS[LODGER_GEOMETRY.letterIndex]).toMatchObject({ letter: "O", cx: LODGER_GEOMETRY.hole.x })
    expect(LODGER_GEOMETRY.hole).toEqual({ x: 162, y: 15 })
    expect(LODGER_GEOMETRY.rest).toEqual({ x: 162, y: 21 })
    expect(LODGER_GEOMETRY.grip).toEqual({ x: 153, y: 8, w: 18, h: 14 })
    expect(LODGER_GEOMETRY.notch.x).toBe(164.6)
    expect(LODGER_GEOMETRY.notch.x + LODGER_GEOMETRY.notch.size).toBeLessThanOrEqual(
      LODGER_GEOMETRY.rest.x + 12,
    )
    expect(LODGER_GEOMETRY.notch.x).toBeGreaterThanOrEqual(LODGER_GEOMETRY.rest.x - 12)
  })
})
