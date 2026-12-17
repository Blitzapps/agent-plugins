---
name: blitzgraph
description: Use this when connecting to BlitzGraph, writing BQL queries or mutations, editing schema/kinds, or operating spaces, portals, and workflows through the BlitzGraph MCP.
---

# BlitzGraph

BlitzGraph hosts applications and their data. Use typed JSON (BQL) for queries and mutations.

## Work in the authorized Space

1. Use the connected BlitzGraph MCP server. If disconnected, ask the user to sign in through the client's OAuth flow.
2. Discover the tools available to this connection. Check the authorized Space and permissions before acting.
3. Use the live tool schemas and the server's BQL documentation. Inspect the app's schema before choosing fields. Distinguish record changes from schema changes.
4. Clarify an ambiguous target before writing. Verify the result with a scoped read. Keep credentials out of messages and examples.
