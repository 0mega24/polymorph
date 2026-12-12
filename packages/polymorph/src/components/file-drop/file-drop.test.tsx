// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { FileDrop } from "./file-drop.tsx";

afterEach(cleanup);

const zone = (container: HTMLElement): HTMLElement => {
  const root = container.querySelector<HTMLElement>("[data-slot=file-drop]");
  if (root === null) {
    throw new Error("no zone");
  }
  return root;
};

test("the input is named by the label and described by the hint", () => {
  render(<FileDrop name="cover" label="Drop images here" hint="PNG or JPG, up to 5 MB" accept="image/*" multiple />);
  const input = screen.getByLabelText("Drop images here");

  expect(input.getAttribute("type")).toBe("file");
  expect(input.getAttribute("name")).toBe("cover");
  expect(input.getAttribute("accept")).toBe("image/*");
  expect(input.hasAttribute("multiple")).toBe(true);
  expect(input.getAttribute("aria-describedby")).not.toBeNull();
  expect(input.getAttribute("aria-describedby")).toBe(screen.getByText("PNG or JPG, up to 5 MB").id);
});

test("no hint means no description", () => {
  render(<FileDrop label="Files" />);

  expect(screen.getByLabelText("Files").hasAttribute("aria-describedby")).toBe(false);
});

test("a change lists the file names and calls onFilesChange", () => {
  const onFilesChange = vi.fn<(files: File[]) => void>();
  const { container } = render(<FileDrop label="Files" onFilesChange={onFilesChange} />);
  const input = screen.getByLabelText("Files");
  const files = [new File(["a"], "a.png"), new File(["b"], "b.png")];
  Object.defineProperty(input, "files", { value: files, configurable: true });

  fireEvent.change(input);

  const list = container.querySelector("[data-slot=file-drop-list]");

  expect(onFilesChange).toHaveBeenCalledWith(files);
  expect(list?.textContent).toBe("a.pngb.png");
  expect(list?.parentElement).toBe(container);
  expect(screen.getByLabelText("Files")).toBe(input);
});

test("drag over sets data-dragging, leave and drop clear it", () => {
  const { container } = render(<FileDrop label="Files" />);
  const root = zone(container);

  fireEvent.dragEnter(root);

  expect(root.dataset["dragging"]).toBe("");

  fireEvent.dragLeave(root);

  expect(root.dataset["dragging"]).toBeUndefined();

  fireEvent.dragOver(root);

  expect(root.dataset["dragging"]).toBe("");

  fireEvent.drop(root);

  expect(root.dataset["dragging"]).toBeUndefined();
});

test("drop is not cancelled, so the browser fills the input", () => {
  const { container } = render(<FileDrop label="Files" />);

  expect(fireEvent.drop(zone(container))).toBe(true);
});

test("className goes on the root and disabled reaches the input", () => {
  const { container } = render(<FileDrop label="Files" className="extra" disabled />);

  expect(zone(container).className).toContain("extra");
  expect(screen.getByLabelText<HTMLInputElement>("Files").disabled).toBe(true);
});
