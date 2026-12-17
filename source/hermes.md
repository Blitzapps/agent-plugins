## Hermes

For a direct connection, run the following command and sign in when prompted.

```sh
hermes mcp add blitzgraph --url https://blitzgraph.com/mcp --auth oauth
```

If you installed this package, start with `hermes mcp login blitzgraph`. If Hermes cannot find the server, use the command above. Reload the MCP connection with `/reload mcp` and try the read-only prompt in **Connect**.

## Data and permissions

Hermes sends tool requests and their arguments to BlitzGraph over HTTPS. OAuth grants access to one Space. Depending on the grant, tools can read and change records, schemas, apps and workflows. Choose a test Space for your first session.

This package asks Hermes to confirm tool calls. The remote tool list can change after installation. Review the current permissions before approving a write. Hermes manages OAuth credentials in its own profile. The package includes a skill and connection settings. It runs no local server, background jobs or telemetry.
