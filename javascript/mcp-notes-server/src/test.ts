// Contract test: start the real server, talk to it like an AI app would, and check every promise it makes.
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const dir = mkdtempSync(join(tmpdir(), 'notes-'));
const client = new Client({ name: 'notes-test', version: '1.0.0' });
const transport = new StdioClientTransport({
  command: 'npx',
  args: ['tsx', 'src/index.ts'],
  env: { ...process.env, NOTES_FILE: join(dir, 'notes.json') } as Record<
    string,
    string
  >,
});

const text = (r: { content: Array<{ type: string; text?: string }> }) =>
  r.content.map((b) => b.text ?? '').join('\n');
let passed = 0;
const check = async (name: string, fn: () => Promise<void>) => {
  await fn();
  passed++;
  console.log(`PASS  ${name}`);
};

try {
  await client.connect(transport);

  await check('lists add-note and search-notes', async () => {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), [
      'add-note',
      'search-notes',
    ]);
  });

  await check('add-note saves a note', async () => {
    const r = await client.callTool({
      name: 'add-note',
      arguments: { title: 'Binary search', text: 'Halve the range. O(log n).' },
    });
    assert.match(text(r as never), /Saved note #1/);
  });

  await check('search-notes finds it', async () => {
    const r = await client.callTool({
      name: 'search-notes',
      arguments: { query: 'binary' },
    });
    assert.match(text(r as never), /O\(log n\)/);
  });

  await check('search-notes with no match says so', async () => {
    const r = await client.callTool({
      name: 'search-notes',
      arguments: { query: 'quantum' },
    });
    assert.match(text(r as never), /No notes found/);
  });

  await check('an empty title is rejected', async () => {
    let rejected = false;
    try {
      const r = await client.callTool({
        name: 'add-note',
        arguments: { title: '', text: 'x' },
      });
      rejected = r.isError === true;
    } catch {
      rejected = true;
    }
    assert.ok(rejected, 'server accepted an empty title');
  });

  await check('resource notes://all returns the saved note', async () => {
    const r = await client.readResource({ uri: 'notes://all' });
    assert.match(
      String((r.contents[0] as { text?: string }).text),
      /Binary search/,
    );
  });

  await check('prompt quiz-me mentions the topic', async () => {
    const r = await client.getPrompt({
      name: 'quiz-me',
      arguments: { topic: 'sorting' },
    });
    assert.match(JSON.stringify(r.messages), /sorting/);
  });

  console.log(`\n${passed}/7 checks passed`);
} finally {
  await client.close();
  rmSync(dir, { recursive: true, force: true });
}
