const BASE = '/api/notes';
const JSON_HEADERS = { 'Content-Type': 'application/json' };

export async function fetchNotes() {
  const res = await fetch(BASE);
  return res.json();
}

export async function createNote(note) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(note),
  });
  return res.json();
}

export async function updateNote(id, note) {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: JSON_HEADERS,
    body: JSON.stringify(note),
  });
  return res.json();
}

export async function deleteNote(id) {
  await fetch(`${BASE}/${id}`, { method: 'DELETE' });
}