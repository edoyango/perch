/** '2026-12-21' → '21 December 2026'. Returns '' for an empty value. */
export function formatDate(isoDate: string): string {
  if (!isoDate) return '';
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
