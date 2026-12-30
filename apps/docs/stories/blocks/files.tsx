import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Icon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omega24/polymorph";
import { FileDrop } from "@omega24/polymorph/inputs";
import { Splitter, Tree, TreeItem } from "@omega24/polymorph/workspace";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "../in-story.tsx";
import { FILES, FOLDERS } from "./files-data.ts";
import type { FileEntry } from "./files-data.ts";
import { BlockCard } from "./shared.tsx";

function FolderTree({ value, onValueChange }: { value: string; onValueChange: (value: string) => void }): ReactElement {
  return (
    <Tree aria-label="Folders" value={value} onValueChange={onValueChange}>
      {FOLDERS.map((folder) => (
        <TreeItem key={folder.path} value={folder.path} label={folder.name} defaultExpanded={folder.path === "src"}>
          {folder.children.length > 0
            ? folder.children.map((child) => <TreeItem key={child} value={`${folder.path}/${child}`} label={child} />)
            : undefined}
        </TreeItem>
      ))}
    </Tree>
  );
}

function Path({ path }: { path: string }): ReactElement {
  const parts = path.split("/");
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {parts.map((part, index) => (
          <BreadcrumbItem key={part}>
            {index > 0 ? <BreadcrumbSeparator /> : null}
            {index === parts.length - 1 ? <BreadcrumbPage>{part}</BreadcrumbPage> : part}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function RowMenu({ name, container, onDelete }: RowProps): ReactElement {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={`Actions for ${name}`}>
          <Icon name="more-horizontal" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" container={container}>
        <DropdownMenuItem>Open</DropdownMenuItem>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Download</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={onDelete}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type RowProps = { name: string; container: HTMLElement; onDelete: () => void };

function FileRow({
  file,
  container,
  onDelete,
}: {
  file: FileEntry;
  container: HTMLElement;
  onDelete: () => void;
}): ReactElement {
  return (
    <ContextMenu modal={false}>
      <ContextMenuTrigger asChild>
        <TableRow>
          <TableCell>{file.name}</TableCell>
          <TableCell>{file.size}</TableCell>
          <TableCell>{file.modified}</TableCell>
          <TableCell className="text-end">
            <RowMenu name={file.name} container={container} onDelete={onDelete} />
          </TableCell>
        </TableRow>
      </ContextMenuTrigger>
      <ContextMenuContent container={container}>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Download</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive" onSelect={onDelete}>
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

type FileTableProps = { path: string; files: FileEntry[]; onDelete: (name: string) => void };

function FileTable({ path, files, onDelete }: FileTableProps): ReactElement {
  if (files.length === 0) {
    return <p className="text-sm text-muted-foreground">This folder is empty.</p>;
  }
  return (
    <InStory>
      {(container) => (
        <Table scrollLabel={`Files in ${path}`}>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Modified</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {files.map((file) => (
              <FileRow
                key={file.name}
                file={file}
                container={container}
                onDelete={() => {
                  onDelete(file.name);
                }}
              />
            ))}
          </TableBody>
        </Table>
      )}
    </InStory>
  );
}

export function FilesBlock(): ReactElement {
  const [path, setPath] = useState("src");
  const [files, setFiles] = useState(FILES);
  const remove = (name: string): void => {
    setFiles((all) => ({ ...all, [path]: (all[path] ?? []).filter((file) => file.name !== name) }));
  };
  // The demo lists the picked files in the open folder; a real app uploads them and shows Progress.
  const add = (picked: File[]): void => {
    const entries = picked.map((file) => ({
      name: file.name,
      size: `${Math.ceil(file.size / 1024)} KB`,
      modified: "Now",
    }));
    setFiles((all) => ({ ...all, [path]: [...(all[path] ?? []), ...entries] }));
  };
  return (
    <BlockCard title="Files" description="Browse, rename and remove project files.">
      <Splitter label="Resize folders" paneLabels={["Folders", "Files"]} defaultSize={30} className="h-96">
        <FolderTree value={path} onValueChange={setPath} />
        <div className="grid content-start gap-3 p-2">
          <Path path={path} />
          <FileTable path={path} files={files[path] ?? []} onDelete={remove} />
          <FileDrop
            name="files"
            multiple
            label={`Drop files into ${path}`}
            hint="Or click to pick"
            onFilesChange={add}
          />
        </div>
      </Splitter>
    </BlockCard>
  );
}
