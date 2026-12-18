import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"

const fromHead = (path: string) => JSON.parse(execFileSync("git", ["show", "HEAD:" + path], { encoding: "utf8" }))
const manifest = fromHead("plugins/codex/.codex-plugin/plugin.json")
const cases = fromHead("source/review-cases.json")

assert.equal(cases.positive.length, 5)
assert.equal(cases.negative.length, 3)
for (const item of [...cases.positive, ...cases.negative]) {
  assert(item.description.trim() && item.prompt.trim())
}
for (const item of cases.positive) assert(item.tools_triggered.trim() && item.expected_behavior.trim())

const extension = (manifest.extensions ??= {})["com.openai"] ??= {}
extension.review = { ...extension.review, test_cases: cases }
extension.publication = {
  ...extension.publication,
  release_notes: `BlitzGraph ${manifest.version} supports one or more Spaces per OAuth approval. Use spaces.list to check permissions and pass spaceId on each Space-specific call when multiple Spaces are connected. Playground remains single-Space.`
}

// Only the review ZIP gets test cases. Keep the public Codex install unchanged.
execFileSync("git", [
  "archive", "--format=zip", "-o", "dist/codex-review.zip",
  "--add-virtual-file=.codex-plugin/plugin.json:" + JSON.stringify(manifest, null, 2),
  "HEAD:plugins/codex", ".", ":(exclude).codex-plugin"
])
