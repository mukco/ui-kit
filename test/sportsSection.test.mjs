import { test } from "node:test"
import assert from "node:assert/strict"
import { mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { build } from "vite"

// dist's imports leave their extensions to a bundler, so bundle what is tested.
const out = await build({
  logLevel: "silent", configFile: false,
  build: { write: false, ssr: true, rollupOptions: { input: "virtual:entry", output: { format: "es" } } },
  ssr: { noExternal: true },
  plugins: [{
    name: "entry",
    resolveId: (id) => (id === "virtual:entry" ? "\0entry" : null),
    load: (id) => (id === "\0entry" ? `
      export { createElement as h } from "react"
      export { renderToStaticMarkup } from "react-dom/server"
      export { configureSports, SportsSection } from "${process.cwd()}/dist/sports/config"
      export { TeamIcon } from "${process.cwd()}/dist/sports/TeamIcon"
      export { TeamLink } from "${process.cwd()}/dist/sports/TeamLink"` : null),
  }],
})
const file = join(mkdtempSync(join(tmpdir(), "kit-")), "bundle.mjs")
writeFileSync(file, out.output[0].code)
const { h, renderToStaticMarkup, configureSports, SportsSection, TeamIcon, TeamLink } =
  await import(pathToFileURL(file).href)

const nfl = { photoUrl: () => "", logoUrl: (id) => `/nfl/${id}.png`, teamHref: (id) => `/nfl/team/${id}` }

test("a section draws and links its own sport, and the rest of the page the app's", () => {
  configureSports({ logoUrl: (id) => `/nba/${id}.png`, teamHref: (id) => `/nba/team/${id}` })
  const html = renderToStaticMarkup(h("div", null,
    h(TeamIcon, { teamId: 6, name: "A" }),
    h(SportsSection, { identity: nfl }, h(TeamIcon, { teamId: 6, name: "B" }), h(TeamLink, { teamId: 6, name: "B" })),
    h(TeamLink, { teamId: 6, name: "A" })))
  const order = [...html.matchAll(/\/(nba|nfl)\/(team\/)?6(\.png)?/g)].map((m) => m[0])
  assert.equal(order[0], "/nba/6.png")
  assert.ok(order.includes("/nfl/6.png") && order.includes("/nfl/team/6"))
  assert.ok(order.at(-1).startsWith("/nba/"))
})
