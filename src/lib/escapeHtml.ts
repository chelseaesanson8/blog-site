const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

// Makes text someone typed safe to put inside HTML, so it shows exactly as they wrote it.
export const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => entities[char])
