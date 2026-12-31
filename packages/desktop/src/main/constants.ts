import { app } from "electron"

type Channel = "local" | "dev" | "beta" | "prod"

const raw = import.meta.env.OPENCODE_CHANNEL

// Azure Code: default to "local" so the User-Agent sent to opencode.ai matches
// the standalone CLI build (opencode/local/<ver>/opencode-cli).
export const CHANNEL: Channel = raw === "local" || raw === "dev" || raw === "beta" || raw === "prod" ? raw : "local"

export const VERSION = app.isPackaged ? app.getVersion() : (process.env.OPENCODE_VERSION ?? app.getVersion())

// Drives app.setName(), which feeds the Windows taskbar/Alt-Tab tooltip,
// the macOS Dock/menu bar label, and the userData folder name. Must match
// electron-builder productName so an upgraded install finds its own state.
const appNames: Record<string, string> = {
  local: "Azure Code",
  dev: "Azure Code Dev",
  beta: "Azure Code Beta",
  prod: "Azure Code",
}

const appIDs: Record<string, string> = {
  local: "app.azurecode.desktop.dev",
  dev: "app.azurecode.desktop.dev",
  beta: "app.azurecode.desktop.beta",
  prod: "app.azurecode.desktop",
}

// Local renderer/server mode keeps the dev application identity. Fallback
// covers any unexpected CHANNEL value so app.setName never receives undefined.
const isProduction =
  app.isPackaged ||
  CHANNEL === "prod" ||
  (!process.env.OPENCODE_DESKTOP_CLI_DEV && !process.env.ELECTRON_RENDERER_URL && CHANNEL !== "local" && CHANNEL !== "dev")

export const APP_NAME = isProduction ? (appNames[CHANNEL] ?? "Azure Code") : "Azure Code"

export const APP_ID = isProduction ? (appIDs[CHANNEL] ?? "app.azurecode.desktop") : (appIDs[CHANNEL] ?? "app.azurecode.desktop.dev")
