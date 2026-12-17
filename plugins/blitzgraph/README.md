# BlitzGraph

Idea in, app out: build full apps from the AI agent you already use. One BlitzGraph subscription covers a graph database, frontend builder, authentication, workflow engine and hosting. Designed to reduce token usage when building apps and automations.

## Connect

1. Enable the plugin or add `https://blitzgraph.com/mcp` as a remote MCP server with Streamable HTTP.
2. Sign in through OAuth and approve one Space. Your client must support Client ID Metadata Documents (CIMD).
3. Ask “Which Space did I connect? Show my permissions without changing data.”

## Build an app

Try “Build a booking app with a waitlist. Let guests see only their own bookings. Show me the proposed data model before making changes.”

The server advertises the tools available for your Space. Reconnect if the permissions change.

[Docs](https://blitzgraph.com/docs) · [Support](mailto:help@blitzgraph.com) · [Privacy](https://blitzgraph.com/legal/privacy) · [Terms](https://blitzgraph.com/legal/terms)

## Hermes

For a direct connection, run the following command and sign in when prompted.

```sh
hermes mcp add blitzgraph --url https://blitzgraph.com/mcp --auth oauth
```

If you installed this package, start with `hermes mcp login blitzgraph`. If Hermes cannot find the server, use the command above. Reload the MCP connection with `/reload mcp` and try the read-only prompt in **Connect**.

## Data and permissions

Hermes sends tool requests and their arguments to BlitzGraph over HTTPS. OAuth grants access to one Space. Depending on the grant, tools can read and change records, schemas, apps and workflows. Choose a test Space for your first session.

This package asks Hermes to confirm tool calls. The remote tool list can change after installation. Review the current permissions before approving a write. Hermes manages OAuth credentials in its own profile. The package includes a skill and connection settings. It runs no local server, background jobs or telemetry.
