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
      export { TeamLink } from "${process.cwd()}/dist/sports/TeamLink"
      export { PlayerLink } from "${process.cwd()}/dist/sports/PlayerLink"
      export { PanelRow } from "${process.cwd()}/dist/panels/Panel"` : null),
  }],
})
const file = join(mkdtempSync(join(tmpdir(), "kit-")), "bundle.mjs")
writeFileSync(file, out.output[0].code)
const { h, renderToStaticMarkup, configureSports, SportsSection, TeamIcon, TeamLink, PlayerLink, PanelRow } =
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

test("links go through the section's own router link, nested or not, and an app without sections is as it was", () => {
  const via = (sport) => ({ ...nfl, playerHref: (id) => `/${sport}/player/${id}`, link: ({ href, children }) => h("a", { href, "data-via": sport }, children) })
  configureSports({ playerHref: (id) => `/app/player/${id}`, link: ({ href, children }) => h("a", { href, "data-via": "app" }, children) })
  const both = () => [h(PanelRow, { key: 1, href: "/x" }, "row"), h(PlayerLink, { key: 2, player: { id: 7, name: "A" } })]
  const seen = (node) => [...renderToStaticMarkup(node).matchAll(/data-via="(\w+)"/g)].map((m) => m[1])
  assert.deepEqual(seen(h("div", null, both())), ["app", "app"])
  assert.deepEqual(seen(h(SportsSection, { identity: via("nfl") }, both())), ["nfl", "nfl"])
  assert.deepEqual(seen(h(SportsSection, { identity: via("nfl") }, h(SportsSection, { identity: via("mlb") }, both()), both())), ["mlb", "mlb", "nfl", "nfl"])
})
