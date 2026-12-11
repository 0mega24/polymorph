// The theming section of the README: its images come from these stories (`make screenshots`) and its code blocks
// from the `readme:` regions (`make readme`), so the README code type-checks and cannot drift.
import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Progress,
  setComponentDefaults,
  ThemeScope,
  variants,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { presets } from "../../../e2e/presets.ts";

const meta = { title: "Theme/Showcase" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const codeOf = (name: string): string => {
  const code = presets[name];
  if (code === undefined) {
    throw new Error(`No preset named ${name} in e2e/presets.ts.`);
  }
  return code;
};

function Sample() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Billed monthly</CardDescription>
        <CardAction>
          <Badge>New</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-3">
        <Progress value={62} aria-label="Seats used" />
        <Input aria-label="Invite by email" placeholder="name@example.com" />
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Invite</Button>
      </CardFooter>
    </Card>
  );
}

// #region readme:presets
function Themed({ code }: { code: string }) {
  return (
    <ThemeScope preset={code} className="bg-background p-4 text-foreground">
      <Sample />
    </ThemeScope>
  );
}
// #endregion readme:presets

const GRID = ["Default", "Warm red", "Sharp compact", "Round comfortable", "Vivid green", "Cool triadic"];

export const Presets: Story = {
  render: () => (
    <div className="grid w-225 max-w-full grid-cols-1 gap-4 min-[640px]:grid-cols-3">
      {GRID.map((name) => (
        <div key={name} className="grid content-start gap-2">
          <Themed code={codeOf(name)} />
          <p className="text-center text-sm text-muted-foreground">{name}</p>
        </div>
      ))}
    </div>
  ),
};

// #region readme:light-dark
function Themes({ code }: { code: string }) {
  return (
    <>
      <ThemeScope preset={code} className="light bg-background p-4 text-foreground">
        <Sample />
      </ThemeScope>
      <ThemeScope preset={code} className="dark bg-background p-4 text-foreground">
        <Sample />
      </ThemeScope>
    </>
  );
}
// #endregion readme:light-dark

export const LightAndDark: Story = {
  render: () => (
    <div className="grid w-225 max-w-full grid-cols-1 gap-4 min-[640px]:grid-cols-2">
      <Themes code={codeOf("Warm red")} />
    </div>
  ),
};

// #region readme:nested
function Page({ inner }: { inner: string }) {
  return (
    <main className="grid gap-4 bg-background p-4 text-foreground">
      <Sample />
      <ThemeScope preset={inner} className="rounded-lg bg-background p-4 text-foreground">
        <Sample />
      </ThemeScope>
    </main>
  );
}
// #endregion readme:nested

export const Nested: Story = {
  render: () => (
    <div className="w-100 max-w-full">
      <Page inner={codeOf("Cool triadic")} />
    </div>
  ),
};

function ButtonRow() {
  return (
    <div className="flex w-110 max-w-full flex-wrap items-center gap-3">
      <Button>Save</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}

// #region readme:defaults
// Call once at start-up: every Button gets these props.
function setupDefaults() {
  setComponentDefaults({ Button: { size: "lg", className: "rounded-full uppercase" } });
}
// #endregion readme:defaults

export const Buttons: Story = { render: () => <ButtonRow /> };

export const ButtonsWithDefaults: Story = {
  // The defaults are one module-level store, so the story resets it for the stories after it.
  beforeEach: () => {
    setupDefaults();
    return () => {
      setComponentDefaults({});
    };
  },
  render: () => <ButtonRow />,
};

// #region readme:variant
const pill = variants({
  base: "rounded-full px-6 font-semibold shadow-md",
  variants: { tone: { brand: "", soft: "bg-accent text-accent-foreground hover:bg-accent/80" } },
  defaultVariants: { tone: "brand" },
});

function PillButtons() {
  return (
    <>
      <Button className={pill()}>Save</Button>
      <Button className={pill({ tone: "soft" })}>Later</Button>
    </>
  );
}
// #endregion readme:variant

export const Variant: Story = {
  render: () => (
    <div className="grid w-110 max-w-full gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="w-14 text-sm text-muted-foreground">Before</span>
        <Button>Save</Button>
        <Button variant="outline">Later</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="w-14 text-sm text-muted-foreground">After</span>
        <PillButtons />
      </div>
    </div>
  ),
};
