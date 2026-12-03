import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export interface Note {
  id: number;
  title: string;
  text: string;
  createdAt: string;
}

// Hosts start servers from ANY folder: never use the working directory.
// Notes live next to the project. Set NOTES_FILE to use another place.
const FILE =
  process.env.NOTES_FILE ??
  fileURLToPath(new URL('../notes.json', import.meta.url));

export function listNotes(): Note[] {
  return existsSync(FILE)
    ? (JSON.parse(readFileSync(FILE, 'utf8')) as Note[])
    : [];
}

export function addNote(title: string, text: string): Note {
  const notes = listNotes();
  const note: Note = {
    id: notes.length + 1,
    title,
    text,
    createdAt: new Date().toISOString(),
  };
  writeFileSync(FILE, JSON.stringify([...notes, note], null, 2));
  return note;
}

export function searchNotes(query: string): Note[] {
  const q = query.toLowerCase();
  return listNotes().filter((n) =>
    `${n.title} ${n.text}`.toLowerCase().includes(q),
  );
}
