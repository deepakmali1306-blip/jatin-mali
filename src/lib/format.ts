const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Tiny inline formatter for content strings:
 *   **bold**  → <strong>
 *   *accent*  → <em>   (italic serif accent)
 * Everything else is escaped, so content can't inject markup.
 */
export function rich(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

/** 1 → "01" */
export const pad2 = (n: number) => String(n).padStart(2, '0');

/** "Places & Stays" → "places-stays" */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
