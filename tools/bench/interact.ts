// Fake user actions for the cases. They send the events a real click or key press sends, so Radix parts (pointerdown,
// mousedown) and native floor parts (click) both react. Each case uses one action for both versions.
export function find(root: ParentNode, selector: string, index = 0): HTMLElement {
  const element = root.querySelectorAll<HTMLElement>(selector)[index];
  if (element === undefined) {
    throw new Error(`no element ${selector}[${index}]`);
  }
  return element;
}

/** The action of a case: press the `index`-th element that matches `selector`. */
export const pressing =
  (selector: string, index = 0) =>
  (root: HTMLElement): void => {
    const element = find(root, selector, index);
    const init = { bubbles: true, cancelable: true, button: 0, isPrimary: true, pointerType: "mouse" };
    element.dispatchEvent(new PointerEvent("pointerdown", init));
    element.dispatchEvent(new MouseEvent("mousedown", init));
    element.dispatchEvent(new PointerEvent("pointerup", init));
    element.dispatchEvent(new MouseEvent("mouseup", init));
    element.click();
  };

// React flushes the update of a discrete event in a microtask, so each key waits for it like a real key press does.
export async function typing(root: HTMLElement): Promise<void> {
  const input = find(root, "input");
  if (!(input instanceof HTMLInputElement)) {
    throw new TypeError("not an input");
  }
  for (const char of "abcdefghij") {
    // The prototype setter skips React's value tracker, so a controlled input would see each change.
    Reflect.set(HTMLInputElement.prototype, "value", input.value + char, input);
    input.dispatchEvent(new InputEvent("input", { bubbles: true, data: char, inputType: "insertText" }));
    await Promise.resolve();
  }
}
