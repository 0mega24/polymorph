export type FileEntry = { name: string; size: string; modified: string };

export const FOLDERS = [
  { path: "src", name: "src", children: ["components", "lib"] },
  { path: "docs", name: "docs", children: [] },
  { path: "public", name: "public", children: [] },
] as const;

// Folder path to its files. A path with no key is an empty folder.
export const FILES: Record<string, FileEntry[]> = {
  src: [
    { name: "index.ts", size: "1.2 KB", modified: "Today" },
    { name: "app.tsx", size: "4.8 KB", modified: "Yesterday" },
    { name: "styles.css", size: "2.1 KB", modified: "Mar 3" },
  ],
  "src/components": [
    { name: "button.tsx", size: "3.4 KB", modified: "Today" },
    { name: "dialog.tsx", size: "6.7 KB", modified: "Mar 9" },
  ],
  "src/lib": [{ name: "format.ts", size: "0.9 KB", modified: "Feb 27" }],
  docs: [
    { name: "guide.md", size: "12 KB", modified: "Mar 1" },
    { name: "changelog.md", size: "8.3 KB", modified: "Feb 20" },
  ],
};
