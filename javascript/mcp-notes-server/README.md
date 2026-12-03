# Study Notes MCP Server (TypeScript)

A small [MCP](https://modelcontextprotocol.io) server that lets an AI app save and search your study notes.
Built in the video **"Build Your Own MCP Server in TypeScript"** (Happy Learning HQ, AI Projects in JavaScript #1).

- **Tools:** `add-note`, `search-notes`
- **Resource:** `notes://all` (every note as JSON)
- **Prompt:** `quiz-me` (quiz yourself on a topic)

Free to run. No API key. Needs Node 20+.

## Run it

```bash
npm install
npm run client   # starts the server and talks to it like an AI app would
npm test         # contract test: 7 checks
npm run typecheck
```

Notes are saved in `notes.json` next to the project (set `NOTES_FILE` to use another place).

## Connect it to an AI app

Use the **full path** to `src/index.ts`, because AI apps start the server from any folder.

**Cursor** (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "study-notes": {
      "command": "npx",
      "args": ["tsx", "/full/path/to/mcp-notes-server/src/index.ts"]
    }
  }
}
```

**Claude Code:**

```bash
claude mcp add study-notes -- npx tsx /full/path/to/mcp-notes-server/src/index.ts
```

## Rules to remember

1. `stdout` is the protocol channel. Log with `console.error`, never `console.log`.
2. Tool descriptions are read by the AI. Say what the tool does and when to use it.
3. A tool runs with your permissions: validate input, keep tools small, confirm before anything destructive.
4. Use the v2 packages (`@modelcontextprotocol/server` and `/client`), not the old v1 SDK package.

## Challenge

Add a `delete-note` tool that asks for confirmation first, then add a check for it in `src/test.ts`.
