# BlitzGraph

Idea in, app out: build full apps from the AI agent you already use. One BlitzGraph subscription covers a graph database, frontend builder, authentication, workflow engine and hosting. Designed to reduce token usage when building apps and automations.

## Connect

1. Enable the plugin or add `https://blitzgraph.com/mcp` as a remote MCP server with Streamable HTTP.
2. Sign in through OAuth and approve one Space or select several when offered. Your client must support Client ID Metadata Documents (CIMD).
3. Ask “Which Spaces can I access? Show my permissions for each without changing data.”

## Build an app

Try “Build a booking app with a waitlist. Let guests see only their own bookings. Show me the proposed data model before making changes.”

Call `spaces.list` to see the authorized Spaces and their permissions. With several Spaces, pass the chosen `spaceId` on every Space-specific call. With just one, you can omit it. To add a Space, reconnect and approve the new selection. Playground always uses one Space.

[Docs](https://blitzgraph.com/docs) · [Support](mailto:help@blitzgraph.com) · [Privacy](https://blitzgraph.com/legal/privacy) · [Terms](https://blitzgraph.com/legal/terms)

## Install in Claude Code

Run this in Claude Code to install directly from Blitz.

```text
/plugin install blitzgraph --marketplace Blitzapps/agent-plugins
```

## Plugin packages

| Client | Package |
| --- | --- |
| Grok Build (Cursor) | [Repository root](https://github.com/Blitzapps/agent-plugins/blob/main/.cursor-plugin/plugin.json) |
| Claude Code | [Repository root](https://github.com/Blitzapps/agent-plugins/blob/main/.claude-plugin/plugin.json) |
| Hermes and Agent Plugins 1.0 | [Portable plugin and OAuth setup](https://github.com/Blitzapps/agent-plugins/tree/main/plugins/blitzgraph) |
| Antigravity | [Native plugin](https://github.com/Blitzapps/agent-plugins/tree/main/plugins/antigravity) |
| Codex | [Local plugin](https://github.com/Blitzapps/agent-plugins/tree/main/plugins/codex) |

Use just one package or the direct MCP connection. Availability in each client's directory depends on its review process. Model access is separate from the BlitzGraph subscription.

Find [BlitzGraph in the MCP Registry](https://registry.modelcontextprotocol.io/?q=blitzgraph) or add the [skill](skills/blitzgraph/SKILL.md) to a client that already has the MCP connection.

```sh
npx skills add Blitzapps/agent-plugins --skill blitzgraph
```

## Maintenance

Edit the shared metadata and connection settings in `source/`, the skill in `skills/blitzgraph/` and the icon in `assets/logo.png`. Each client discovers tools and their input schemas from the authorized server at runtime.

Run `bun run generate` to update the packages and `bun run check` to detect stale files offline. Run `bun run verify:live` to also compare the endpoint and OAuth settings with public discovery metadata. These checks use no credentials. Test sign-in and the read-only prompt above in each target client before submitting.

The MCP Registry workflow checks and packages every pull request. On pushes to main it also checks the live OAuth settings and saves the ZIPs. Run `bash scripts/package.sh` to reproduce them locally from HEAD. To publish a new registry version, run the workflow manually on main with the exact version in `server.json`.

The separate `codex-review.zip` adds the eight prompts from `source/review-cases.json` for the OpenAI submission portal. Run them in the shared Playground before submitting. Add the walkthrough and private review details in the portal. Keep credentials out of Git.

## License

[MIT](LICENSE)
