import assert from "node:assert/strict"
import { dirname, resolve } from "node:path"
import { mkdir } from "node:fs/promises"
import portable from "../source/plugin.json"
import config from "../source/mcp.json"
import codex from "../source/codex.json"
import openai from "../source/openai.json"

const root = resolve(import.meta.dir, "..")
const check = Bun.argv.includes("--check")
const { $schema, ...base } = portable
const { url, type } = config.mcpServers.blitzgraph
const owner = "Blitzapps"
const repository = "https://github.com/" + owner + "/agent-plugins"
const file = (name: string) => Bun.file(resolve(root, name))
const logo = "assets/logo.png"
const skill = "skills/blitzgraph/SKILL.md"
const readme = (await file("source/README.md").text()).replaceAll("\r\n", "\n")
const icon = Buffer.from(await file(logo).arrayBuffer())
const text = (name: string) => file(name).text().then(s => s.replaceAll("\r\n", "\n"))

assert.equal(url, "https://blitzgraph.com/mcp")
assert.equal(type, "streamable-http")
assert.equal(openai.mcpServers.blitzgraph.url, url)
assert(base.description.length <= 255 && readme.includes(base.description) && readme.includes(url))
assert(!/subscription/i.test(JSON.stringify(codex)))
assert.equal(base.name, "blitzgraph")
assert.match(base.version, /^\d+\.\d+\.\d+$/)

async function emit(path: string, value: string | Buffer | object) {
  const data = Buffer.isBuffer(value) ? value : Buffer.from(
    typeof value === "string" ? value : JSON.stringify(value, null, 2) + "\n"
  )
  if (check) {
    assert(await file(path).exists(), "Missing " + path)
    const actual = Buffer.isBuffer(value) ? Buffer.from(await file(path).arrayBuffer()) : Buffer.from(await text(path))
    assert(data.equals(actual), "Regenerate " + path)
  } else {
    await mkdir(dirname(resolve(root, path)), { recursive: true })
    await Bun.write(file(path), data)
  }
}

await emit("server.json", {
  $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  name: "io.github." + owner + "/" + base.name,
  title: "BlitzGraph",
  description: base.description.split(". ")[0] + ".",
  version: base.version,
  repository: { url: repository, source: "github" },
  websiteUrl: base.homepage,
  icons: [{ src: base.homepage + "/brand/mark.png", mimeType: "image/png", sizes: ["720x720"] }],
  remotes: [config.mcpServers.blitzgraph]
})

// Cursor accepts a repository root. Each other directory is a standalone package.
await emit(".cursor-plugin/plugin.json", {
  ...base, displayName: "BlitzGraph", repository, license: "MIT", logo
})
await emit("mcp.json", { mcpServers: { blitzgraph: { url } } })
await emit(".claude-plugin/plugin.json", {
  ...base, displayName: "BlitzGraph", repository, license: "MIT",
  description: "Build and host apps in a BlitzGraph Space. Inspect the schema, build screens, manage permissions and automate workflows.",
  icon: "./" + logo,
  documentationUrl: base.homepage + "/docs",
  supportUrl: codex.interface.supportURL,
  privacyPolicyUrl: codex.interface.privacyPolicyURL,
  termsOfServiceUrl: codex.interface.termsOfServiceURL
})
await emit(".mcp.json", { mcpServers: { blitzgraph: { type: "http", url } } })
await emit(".claude-plugin/marketplace.json", {
  name: "blitzapps",
  metadata: { description: "Connect Claude Code to BlitzGraph to build and host apps." },
  owner: { name: base.author.name },
  plugins: [{ name: base.name, source: "./" }]
})
await emit("README.md", readme + "\n" + await text("source/distributions.md"))
await emit("assets/marketplace.svg", [
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="216" height="216" viewBox="0 0 216 216">',
  '  <rect width="216" height="216" fill="#101117"/>',
  '  <image x="18" y="18" width="180" height="180" xlink:href="data:image/png;base64,' + icon.toString("base64") + '"/>',
  '</svg>', ''
].join("\n"))

for (const name of ["blitzgraph", "antigravity", "codex"]) {
  const path = "plugins/" + name + "/"
  await emit(path + logo, icon)
  await emit(path + "LICENSE", await text("LICENSE"))
  await emit(path + skill, await text(skill))
  if (name !== "blitzgraph") {
    await emit(path + "README.md", name === "codex" ? readme.replace(base.description, codex.description) : readme)
  }
}
await emit("plugins/blitzgraph/plugin.json", {
  ...portable,
  extensions: { "com.nousresearch.hermes": { servers: { blitzgraph: { trust: "untrusted" } } } }
})
await emit("plugins/blitzgraph/README.md", readme + "\n" + await text("source/hermes.md"))
await emit("plugins/blitzgraph/mcp.json", config)
await emit("plugins/antigravity/plugin.json", {
  $schema: "https://antigravity.google/schemas/v1/plugin.json",
  ...base, displayName: "BlitzGraph", logo,
  suggestedPrompts: [
    "Show the name and permissions of my connected BlitzGraph Space.",
    "Inspect my BlitzGraph schema and propose a booking app with a waitlist. Do not write anything yet."
  ]
})
await emit("plugins/antigravity/mcp_config.json", { mcpServers: { blitzgraph: { serverUrl: url } } })
await emit("plugins/codex/.codex-plugin/plugin.json", {
  ...base, ...codex, mcpServers: "./.mcp.json", skills: "./skills/"
})
await emit("plugins/codex/.mcp.json", openai)

if (Bun.argv.includes("--live")) {
  async function get(path: string) {
    const response = await fetch(new URL(path, url), { redirect: "error", signal: AbortSignal.timeout(15000) })
    assert(response.ok, path + " returned " + response.status)
    return response.json()
  }
  const [resource, oauth, guide] = await Promise.all([
    get("/.well-known/oauth-protected-resource/mcp"),
    get("/.well-known/oauth-authorization-server/api/auth"),
    get("/agents/docs/getting-started")
  ])
  const auth = openai.mcpServers.blitzgraph.extensions["com.openai"].auth
  assert.equal(guide.sections.find((s: {id: string}) => s.id === "mcp")?.href, url)
  assert.equal(resource.resource, url)
  assert(resource.authorization_servers.includes(oauth.issuer))
  assert(resource.scopes_supported.includes("mcp"))
  assert(oauth.code_challenge_methods_supported.includes("S256"))
  assert.equal(oauth.client_id_metadata_document_supported, true)
  assert.equal(auth.client.mode, "cimd")
  assert.equal(auth.authorizationUrl, oauth.authorization_endpoint)
  assert.equal(auth.tokenUrl, oauth.token_endpoint)
  console.log("Public endpoint and OAuth discovery verified.")
}
console.log(check ? "All plugin files match their sources." : "Generated BlitzGraph plugins.")
