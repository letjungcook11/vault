export function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }
  
  export function formatDate(value) {
    if (!value) return '';
    const d = value.includes('T')
      ? new Date(value)
      : new Date(value.replace(' ', 'T') + 'Z');
    if (isNaN(d)) return '';
    return d.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  }