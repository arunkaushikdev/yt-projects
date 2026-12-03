import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { addNote, listNotes, searchNotes } from './notes.js';

function createServer(): McpServer {
  const server = new McpServer({ name: 'study-notes', version: '1.0.0' });

  // Tool 1: save a note
  server.registerTool(
    'add-note',
    {
      description:
        'Save a study note. Use when the user wants to remember something.',
      inputSchema: z.object({
        title: z.string().min(1).max(100).describe('Short title'),
        text: z.string().min(1).describe('The note itself'),
      }),
    },
    async ({ title, text }) => {
      const note = addNote(title, text);
      return {
        content: [
          { type: 'text', text: `Saved note #${note.id}: ${note.title}` },
        ],
      };
    },
  );

  // Tool 2: search notes
  server.registerTool(
    'search-notes',
    {
      description:
        'Search saved notes by keyword. Use before answering about notes.',
      inputSchema: z.object({
        query: z.string().min(1).describe('A keyword to look for'),
      }),
    },
    async ({ query }) => {
      const found = searchNotes(query);
      const text = found.length
        ? found.map((n) => `#${n.id} ${n.title}: ${n.text}`).join('\n')
        : `No notes found for "${query}"`;
      return { content: [{ type: 'text', text }] };
    },
  );

  // A resource: data the AI can read
  server.registerResource(
    'all-notes',
    'notes://all',
    { title: 'All notes', mimeType: 'application/json' },
    async (uri) => ({
      contents: [{ uri: uri.href, text: JSON.stringify(listNotes(), null, 2) }],
    }),
  );

  // A prompt: a ready-made instruction
  server.registerPrompt(
    'quiz-me',
    {
      title: 'Quiz me',
      description: 'Quiz the user on their saved notes about a topic',
      argsSchema: z.object({ topic: z.string().describe('Topic to quiz on') }),
    },
    ({ topic }) => ({
      messages: [
        {
          role: 'user' as const,
          content: {
            type: 'text' as const,
            text: `Quiz me on "${topic}" using my notes. Ask three questions.`,
          },
        },
      ],
    }),
  );

  return server;
}

void serveStdio(createServer);
// stdout is the protocol channel, so log with console.error (stderr)
console.error('study-notes MCP server running on stdio');
