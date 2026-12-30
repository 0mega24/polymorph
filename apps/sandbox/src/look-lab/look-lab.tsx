import { Button, ThemeScope, Toggle, ToggleGroup, ToggleGroupItem } from "@omega24/polymorph";
import { Eyebrow, TileGrid } from "@omega24/polymorph/site";
import { useCallback, useEffect, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { COLORS, PAGES, PRESETS, SHAPES, TYPES, VIEWS, keysOf, lookCode, patchFor, readHash, toHash } from "./data.ts";
import type { LabState, Look, PageKey } from "./data.ts";
import { PAGE_COMPONENTS } from "./pages/index.ts";

const pick = <T extends string>(keys: readonly T[], fallback: T): T =>
  keys[Math.floor(Math.random() * keys.length)] ?? fallback;

/** A single-choice row of chips; ignores the empty value Radix sends when the chosen chip is pressed again. */
type Field = "page" | "type" | "shape" | "color" | "view";
type SwitcherProps = { readonly state: LabState; readonly set: (patch: Partial<LabState>) => void };

function Choice({
  field,
  label,
  state,
  set,
  children,
}: SwitcherProps & { readonly field: Field; readonly label: string; readonly children: ReactNode }): ReactElement {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <Eyebrow className="w-16 flex-none">{label}</Eyebrow>
      <ToggleGroup
        type="single"
        variant="chip"
        size="sm"
        value={state[field]}
        aria-label={label}
        onValueChange={(next) => {
          set(patchFor(field, next));
        }}
      >
        {children}
      </ToggleGroup>
    </div>
  );
}

function Switcher({ state, set }: SwitcherProps): ReactElement {
  const shuffle = (): void => {
    set({
      type: pick(keysOf(TYPES), "swiss"),
      shape: pick(keysOf(SHAPES), "swiss"),
      color: pick(keysOf(COLORS), "paper"),
      view: "page",
    });
  };
  return (
    <div className="sticky top-0 z-50 grid gap-2 border-b bg-background px-4 py-3 text-foreground">
      <Choice field="page" label="Page" state={state} set={set}>
        {keysOf(PAGES).map((key) => (
          <ToggleGroupItem key={key} value={key}>
            {PAGES[key]}
          </ToggleGroupItem>
        ))}
      </Choice>
      <Choice field="type" label="Type" state={state} set={set}>
        {keysOf(TYPES).map((key) => (
          <ToggleGroupItem key={key} value={key}>
            {TYPES[key][0]}
          </ToggleGroupItem>
        ))}
      </Choice>
      <Choice field="shape" label="Shape" state={state} set={set}>
        {keysOf(SHAPES).map((key) => (
          <ToggleGroupItem key={key} value={key}>
            {SHAPES[key][0]}
          </ToggleGroupItem>
        ))}
      </Choice>
      <Choice field="color" label="Colour" state={state} set={set}>
        {keysOf(COLORS).map((key) => (
          <ToggleGroupItem key={key} value={key} className="gap-1.5">
            <span
              aria-hidden="true"
              className="size-3.5 rounded-marker"
              style={{ background: `linear-gradient(135deg, ${COLORS[key][1]} 0 50%, ${COLORS[key][2]} 50%)` }}
            />
            {COLORS[key][0]}
          </ToggleGroupItem>
        ))}
      </Choice>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Eyebrow className="w-16 flex-none">View</Eyebrow>
        <ToggleGroup
          type="single"
          variant="chip"
          size="sm"
          value={state.view}
          aria-label="View"
          onValueChange={(view) => {
            set(patchFor("view", view));
          }}
        >
          {keysOf(VIEWS).map((key) => (
            <ToggleGroupItem key={key} value={key}>
              {VIEWS[key]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button size="sm" variant="outline" onClick={shuffle}>
          Shuffle
        </Button>
        <Toggle
          size="sm"
          variant="outline"
          pressed={state.phone}
          onPressedChange={(phone) => {
            set({ phone });
          }}
        >
          Phone width
        </Toggle>
        <Eyebrow className="ms-3 hidden expanded:block">Earlier</Eyebrow>
        {Object.entries(PRESETS).map(([name, look]) => (
          <Button
            key={name}
            size="sm"
            variant="outline"
            title={`Earlier look ${name}`}
            onClick={() => {
              set({ ...look, view: "page" });
            }}
          >
            {name}
          </Button>
        ))}
        <span className="flex-1 text-sm text-muted-foreground">
          <b className="text-foreground">{TYPES[state.type][0]}</b> type: {TYPES[state.type][1]} ·{" "}
          <b className="text-foreground">{SHAPES[state.shape][0]}</b> shape: {SHAPES[state.shape][1]} ·{" "}
          <b className="text-foreground">{COLORS[state.color][0]}</b>
        </span>
      </div>
    </div>
  );
}

const SCOPE = "light @container bg-background font-sans leading-normal text-foreground antialiased overflow-clip";

function Site({
  look,
  page,
  className = "",
}: {
  readonly look: Look;
  readonly page: PageKey;
  readonly className?: string;
}): ReactElement {
  const Page = PAGE_COMPONENTS[page];
  return (
    <ThemeScope preset={lookCode(look)} className={`${SCOPE} ${className}`} progress={62}>
      <Page />
    </ThemeScope>
  );
}

function Cell({
  look,
  page,
  caption,
  onOpen,
}: {
  readonly look: Look;
  readonly page: PageKey;
  readonly caption: ReactNode;
  readonly onOpen: (look: Look) => void;
}): ReactElement {
  return (
    <div className="grid gap-2">
      <div className="group relative h-60 overflow-hidden rounded-md bg-black outline-1 outline-border focus-within:outline-2 focus-within:outline-foreground hover:outline-2 hover:outline-foreground">
        <div inert>
          <Site look={look} page={page} className="pointer-events-none min-h-250 w-7xl origin-top-left scale-35" />
        </div>
        <button
          type="button"
          className="absolute inset-0 cursor-pointer"
          aria-label={`Open ${lookCode(look)}`}
          onClick={() => {
            onOpen(look);
          }}
        />
      </div>
      <span className="text-sm text-muted-foreground">{caption}</span>
    </div>
  );
}

const head = (key: string, content: ReactNode): ReactElement => (
  <div key={key} className="col-span-full border-t pt-2 text-sm text-muted-foreground first:border-0 first:pt-0">
    {content}
  </div>
);

function Matrix({ state, open }: { readonly state: LabState; readonly open: (look: Look) => void }): ReactElement {
  const cells: ReactElement[] = [];
  if (state.view === "perm") {
    for (const shape of keysOf(SHAPES)) {
      cells.push(
        head(
          shape,
          <>
            <b className="text-foreground">{SHAPES[shape][0]}</b> shape · {SHAPES[shape][1]} — {PAGES[state.page]},{" "}
            {COLORS[state.color][0]}
          </>,
        ),
      );
      for (const type of keysOf(TYPES)) {
        cells.push(
          <Cell
            key={`${shape}/${type}`}
            look={{ type, shape, color: state.color }}
            page={state.page}
            onOpen={open}
            caption={
              <>
                <b className="text-foreground">{TYPES[type][0]}</b> type ×{" "}
                <b className="text-foreground">{SHAPES[shape][0]}</b> shape
              </>
            }
          />,
        );
      }
    }
  } else {
    cells.push(
      head(
        "palettes",
        <>
          <b className="text-foreground">{TYPES[state.type][0]}</b> type ×{" "}
          <b className="text-foreground">{SHAPES[state.shape][0]}</b> shape in every palette — {PAGES[state.page]}
        </>,
      ),
    );
    for (const color of keysOf(COLORS)) {
      cells.push(
        <Cell
          key={color}
          look={{ type: state.type, shape: state.shape, color }}
          page={state.page}
          onOpen={open}
          caption={<b className="text-foreground">{COLORS[color][0]}</b>}
        />,
      );
    }
  }
  return (
    <TileGrid min="lg" className="gap-x-4 gap-y-5 p-5">
      {cells}
    </TileGrid>
  );
}

/** The look lab: one demo site in every type × shape × palette, built only from Polymorph. Route: /look-lab. */
export function LookLab(): ReactElement {
  const [state, setState] = useState<LabState>(() => readHash(globalThis.location.hash));
  const set = useCallback((patch: Partial<LabState>): void => {
    setState((previous) => ({ ...previous, ...patch }));
  }, []);

  useEffect(() => {
    globalThis.history.replaceState(null, "", toHash(state));
  }, [state]);
  useEffect(() => {
    const onHash = (): void => {
      setState((previous) => ({ ...readHash(globalThis.location.hash), phone: previous.phone }));
    };
    globalThis.addEventListener("hashchange", onHash);
    return () => {
      globalThis.removeEventListener("hashchange", onHash);
    };
  }, []);

  const open = (look: Look): void => {
    set({ ...look, view: "page" });
    globalThis.scrollTo(0, 0);
  };

  return (
    <div className="min-h-svh bg-muted">
      <Switcher state={state} set={set} />
      {state.view === "page" ? (
        <div className={state.phone ? "py-6" : ""}>
          <Site
            look={state}
            page={state.page}
            className={`min-h-svh ${state.phone ? "mx-auto min-h-0 max-w-103 ring-1 ring-border" : ""}`}
          />
        </div>
      ) : (
        <Matrix state={state} open={open} />
      )}
    </div>
  );
}
