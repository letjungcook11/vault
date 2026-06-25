import { escapeHtml, formatDate } from './utils.js';

export function renderList(notes, selectedId, container) {
  if (notes.length === 0) {
    container.innerHTML = '<div class="list-empty">No notes</div>';
    return;
  }
  container.innerHTML = notes
    .map((note) => listItem(note, note.id === selectedId))
    .join('');
}

function listItem(note, isSelected) {
  const title = (note.title || '').trim() || 'New note';
  const preview = (note.body || '').replace(/\s+/g, ' ').trim() || 'No additional text';
  return `
    <button class="note-item ${isSelected ? 'selected' : ''}" data-id="${note.id}">
      <div class="note-item-title">${escapeHtml(title)}</div>
      <div class="note-item-sub">
        <span class="note-item-date">${formatDate(note.updated_at)}</span>
        <span class="note-item-preview">${escapeHtml(preview)}</span>
      </div>
    </button>
  `;
}