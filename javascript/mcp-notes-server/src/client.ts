import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const client = new Client({ name: 'notes-client', version: '1.0.0' });
const transport = new StdioClientTransport({
  command: 'npx',
  args: ['tsx', 'src/index.ts'],
});

try {
  await client.connect(transport);

  const { tools } = await client.listTools();
  for (const tool of tools) console.log(tool.name, '-', tool.description);

  await client.callTool({
    name: 'add-note',
    arguments: { title: 'Binary search', text: 'Halve the range. O(log n).' },
  });
  const result = await client.callTool({
    name: 'search-notes',
    arguments: { query: 'binary' },
  });
  for (const block of result.content)
    if (block.type === 'text') console.log(block.text);
} finally {
  await client.close();
}
