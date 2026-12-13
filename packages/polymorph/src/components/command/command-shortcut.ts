/** `"mod+k"` is Ctrl or Meta plus K; `ctrl`, `meta`, `alt` and `shift` name one modifier. The modifiers match exactly. */
export function matchesShortcut(event: KeyboardEvent, shortcut: string): boolean {
  const parts = shortcut.toLowerCase().split("+");
  const key = parts.pop();
  const has = (name: string): boolean => parts.includes(name);
  const command = has("mod")
    ? event.ctrlKey || event.metaKey
    : event.ctrlKey === has("ctrl") && event.metaKey === has("meta");
  return event.key.toLowerCase() === key && command && event.altKey === has("alt") && event.shiftKey === has("shift");
}
