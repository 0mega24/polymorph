// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { CopyButton } from "./copy-button.tsx";

const COPIED_MS = 2000;
const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  vi.useFakeTimers();
  writeText.mockReset();
  writeText.mockResolvedValue();
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

async function click(button: HTMLElement): Promise<void> {
  await act(async () => {
    await Promise.resolve(fireEvent.click(button));
  });
}

function Example(props: Partial<React.ComponentProps<typeof CopyButton>>) {
  return <CopyButton value="sk_live_123" label="Copy key" copiedLabel="Copied" {...props} />;
}

test("writes the value and shows the copied label until the timer ends", async () => {
  render(<Example />);
  const button = screen.getByRole("button");
  const status = screen.getByRole("status");

  await click(button);

  expect(writeText).toHaveBeenCalledWith("sk_live_123");
  expect(button.textContent).toBe("Copied");
  expect(button.dataset["state"]).toBe("copied");
  expect(status.textContent).toBe("Copied");

  await act(async () => {
    await vi.advanceTimersByTimeAsync(COPIED_MS);
  });

  expect(button.textContent).toBe("Copy key");
  expect(button.dataset["state"]).toBe("idle");
  expect(status.textContent).toBe("");
});

test("a second click restarts the timer", async () => {
  render(<Example />);
  const button = screen.getByRole("button");

  await click(button);
  await act(async () => {
    await vi.advanceTimersByTimeAsync(COPIED_MS - 500);
  });
  await click(button);
  await act(async () => {
    await vi.advanceTimersByTimeAsync(COPIED_MS - 500);
  });

  expect(button.dataset["state"]).toBe("copied");
});

test("a rejected write stays idle and does not throw", async () => {
  writeText.mockRejectedValue(new Error("denied"));
  render(<Example />);

  await click(screen.getByRole("button"));

  expect(screen.getByRole("button").dataset["state"]).toBe("idle");
});

test("a missing clipboard stays idle", async () => {
  Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
  render(<Example />);

  await click(screen.getByRole("button"));

  expect(screen.getByRole("button").dataset["state"]).toBe("idle");
});

test("the app onClick runs first and preventDefault stops the copy", async () => {
  const onClick = vi.fn<(event: React.MouseEvent) => void>((event) => {
    event.preventDefault();
  });
  render(<Example onClick={onClick} />);

  await click(screen.getByRole("button"));

  expect(onClick).toHaveBeenCalledWith(expect.anything());
  expect(writeText).not.toHaveBeenCalled();
});

test("unmounting while copied logs no warning", async () => {
  const error = vi.spyOn(console, "error").mockReturnValue();
  const { unmount } = render(<Example />);

  await click(screen.getByRole("button"));
  unmount();
  await act(async () => {
    await vi.advanceTimersByTimeAsync(COPIED_MS);
  });

  expect(error).not.toHaveBeenCalled();
});

test("is type=button by default and the app can override it", () => {
  render(<Example />);

  expect(screen.getByRole("button").getAttribute("type")).toBe("button");

  cleanup();
  render(<Example type="submit" />);

  expect(screen.getByRole("button").getAttribute("type")).toBe("submit");
});

test("variant and size reach the button, and both parts have a slot", () => {
  render(<Example variant="outline" size="sm" />);
  const button = screen.getByRole("button");

  expect(button.dataset["slot"]).toBe("copy-button");
  expect(button.dataset["variant"]).toBe("outline");
  expect(button.className).toContain("h-8");
  expect(screen.getByRole("status").dataset["slot"]).toBe("copy-button-status");
});
