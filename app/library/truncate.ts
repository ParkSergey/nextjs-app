export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  const lastSpace = text.slice(0, maxLength + 1).lastIndexOf(' ');
  const cut =
    lastSpace > 0 ? text.slice(0, lastSpace) : text.slice(0, maxLength);

  return `${cut.trimEnd()}…`;
}
