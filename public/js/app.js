import { createNote, deleteNote, fetchNotes, updateNote } from './api.js';
import { renderList } from './ui.js';
import { formatDate } from './utils.js';

const el = (id) => document.getElementById(id);
const app        = el('app');
const editorPane = document.querySelector('.editor-pane');
const listEl     = el('note-list');
const searchEl   = el('search');
const titleEl    = el('editor-title');
const bodyEl     = el('editor-body');
const dateEl     = el('editor-date');


let notes = [];          
let current = null;      
let searchTerm = '';
let saveTimer = null;            
let saveChain = Promise.resolve(); 

init();

async function init() {
  el('compose-btn').addEventListener('click', newNote);
  el('delete-btn').addEventListener('click', removeCurrent);
  el('back-btn').addEventListener('click', closeEditor);
  searchEl.addEventListener('input', onSearch);
  titleEl.addEventListener('input', onEdit);
  bodyEl.addEventListener('input', onEdit);
  listEl.addEventListener('click', onListClick);
  await loadNotes();
}

async function loadNotes() {
  notes = await fetchNotes();
  paintList();
}

function paintList() {
  const visible = searchTerm
    ? notes.filter((n) => `${n.title} ${n.body || ''}`.toLowerCase().includes(searchTerm))
    : notes;
  renderList(visible, current ? current.id : null, listEl);
}

function onSearch() {
  searchTerm = searchEl.value.toLowerCase().trim();
  paintList();
}

function onListClick(e) {
  const item = e.target.closest('.note-item');
  if (!item) return;
  const note = notes.find((n) => n.id === Number(item.dataset.id));
  if (note) openNote(note);
}


function openNote(note) {
  flushSave();                 
  current = { ...note };       
  titleEl.value = note.title || '';
  bodyEl.value = note.body || '';
  dateEl.textContent = formatDate(note.updated_at);
  showEditor();
  paintList();
}

function newNote() {
  flushSave();
  current = { id: null, title: '', body: '', updated_at: new Date().toISOString() };
  titleEl.value = '';
  bodyEl.value = '';
  dateEl.textContent = 'New note';
  showEditor();
  paintList();
  titleEl.focus();
}

function onEdit() {
  if (!current) return;
  current.title = titleEl.value;
  current.body = bodyEl.value;

  if (current.id != null) {
    const i = notes.findIndex((n) => n.id === current.id);
    if (i !== -1) notes[i] = { ...notes[i], title: current.title, body: current.body };
    paintList();
  }
  scheduleSave();
}

function scheduleSave() {
  clearTimeout(saveTimer);
  const note = current;                             
  saveTimer = setTimeout(() => enqueueSave(note), 500);
}

function flushSave() {
  clearTimeout(saveTimer);
  if (current) enqueueSave(current);
}

function enqueueSave(note) {
  saveChain = saveChain
    .then(() => persist(note))
    .catch((err) => console.error('Save failed:', err));
}

async function persist(note) {
  if (!note) return;
  const payload = { title: note.title, body: note.body };
  const isEmpty = !payload.title.trim() && !payload.body.trim();

  if (note.id == null) {
    if (isEmpty) return;                 
    const created = await createNote(payload); 
    note.id = created.id;               
  } else {
    await updateNote(note.id, payload);  
  }
  notes = await fetchNotes();
  paintList();
}

async function removeCurrent() {
  if (!current) return;
  clearTimeout(saveTimer);

  if (current.id == null) { closeEditor(); return; } 
  if (!confirm('Delete this note?')) return;

  const id = current.id;
  current = null;
  await deleteNote(id);                  
  notes = await fetchNotes();
  closeEditor();
}

function showEditor() {
  editorPane.classList.add('has-note');
  app.classList.add('show-editor');      
}

function closeEditor() {
  current = null;
  editorPane.classList.remove('has-note');
  app.classList.remove('show-editor');
  paintList();
}