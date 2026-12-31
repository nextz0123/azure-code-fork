import { resolveChannel } from "./utils"

const arg = process.argv[2]

const channel = arg === "dev" || arg === "beta" || arg === "prod" ? arg : resolveChannel()

const appId =
  channel === "prod"
    ? "app.azurecode.desktop"
    : channel === "beta"
      ? "app.azurecode.desktop.beta"
      : "app.azurecode.desktop.dev"

const productName =
  channel === "prod" || channel === "local"
    ? "Azure Code"
    : `Azure Code ${channel.charAt(0).toUpperCase() + channel.slice(1)}`

const summary = `Open source AI coding app${channel === "dev" || channel === "beta" ? ` (${channel})` : ""}`

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<component type="desktop-application">
  <id>${appId}</id>

  <metadata_license>CC0-1.0</metadata_license>
  <project_license>MIT</project_license>

  <name>${productName}</name>
  <summary>${summary}</summary>

  <developer id="io.github.nextz0123">
    <name>nextz0123</name>
  </developer>

  <description>
    <p>
      Azure Code is an open source coding app based on LarpCode and OpenCode. It helps you
      write and run code with the AI model and provider you choose.
    </p>
  </description>

  <launchable type="desktop-id">${appId}.desktop</launchable>

  <content_rating type="oars-1.1" />

  <url type="homepage">https://github.com/nextz0123/azure-code</url>
  <url type="vcs-browser">https://github.com/nextz0123/azure-code</url>
</component>
`

await Bun.write(`resources/${appId}.metainfo.xml`, xml)

console.log(`Generated metainfo for ${channel} at resources/${appId}.metainfo.xml`)
