import { Button } from "@omega24/polymorph";
import { applyPreset, encode, randomConfig } from "@omega24/polymorph/preset";
import { useState } from "react";
import type { ReactElement } from "react";

function toggleDark(): void {
  const root = document.documentElement;
  const dark = !root.classList.contains("dark");
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
}

/** Shuffle the preset and flip dark mode, to show every screen re-theming live. */
export function ThemeControls(): ReactElement {
  const [code, setCode] = useState<string>();
  const shuffle = (): void => {
    const next = encode(randomConfig());
    applyPreset(next);
    setCode(next);
  };
  return (
    <div className="flex items-center gap-2">
      {code === undefined ? null : <code className="hidden text-xs text-muted-foreground large:inline">{code}</code>}
      <Button size="sm" variant="outline" onClick={shuffle}>
        Shuffle theme
      </Button>
      <Button size="sm" variant="ghost" onClick={toggleDark}>
        Dark
      </Button>
    </div>
  );
}
