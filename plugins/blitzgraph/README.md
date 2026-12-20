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

## Hermes

For a direct connection, run the following command and sign in when prompted.

```sh
hermes mcp add blitzgraph --url https://blitzgraph.com/mcp --auth oauth
```

If you installed this package, start with `hermes mcp login blitzgraph`. If Hermes cannot find the server, use the command above. Reload the MCP connection with `/reload mcp` and try the read-only prompt in **Connect**.

## Data and permissions

Hermes sends tool requests and their arguments to BlitzGraph over HTTPS. Depending on the grant, tools can read and change records, schemas, apps and workflows. Choose a test Space for your first session.

This package asks Hermes to confirm tool calls. The remote tool list can change after installation. Review the current permissions before approving a write. Hermes manages OAuth credentials in its own profile. The package includes a skill and connection settings. It runs no local server, background jobs or telemetry.
