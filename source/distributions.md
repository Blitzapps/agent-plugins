## Plugin packages

| Client | Package |
| --- | --- |
| Cursor | [Repository root](.cursor-plugin/plugin.json) |
| Agent Plugins 1.0 | [Portable plugin](plugins/blitzgraph) |
| Antigravity | [Native plugin](plugins/antigravity) |
| Codex | [Local plugin](plugins/codex) |

Use just one package or the direct MCP connection. Availability in each client's directory depends on its review process. Model access is separate from the BlitzGraph subscription.

## Maintenance

Edit the shared metadata and connection settings in `source/`, the skill in `skills/blitzgraph/` and the icon in `assets/logo.png`. Each client discovers tools and their input schemas from the authorized server at runtime.

Run `bun run generate` to update the packages and `bun run check` to detect stale files offline. Run `bun run verify:live` to also compare the endpoint and OAuth settings with public discovery metadata. These checks use no credentials. Test sign-in and the read-only prompt above in each target client before submitting.

## License

[MIT](LICENSE)
