import { ICON_NAMES, Icon, IconProvider } from "@omega24/polymorph";
import type { IconSet } from "@omega24/polymorph";
import { heroicons } from "@omega24/polymorph/icons/heroicons";
import { hugeicons } from "@omega24/polymorph/icons/hugeicons";
import { lucide } from "@omega24/polymorph/icons/lucide";
import { phosphor } from "@omega24/polymorph/icons/phosphor";
import { radix } from "@omega24/polymorph/icons/radix";
import { remix } from "@omega24/polymorph/icons/remix";
import { tabler } from "@omega24/polymorph/icons/tabler";
import type { Meta, StoryObj } from "@storybook/react-vite";

const LIBRARIES: Record<string, IconSet> = {
  builtin: {},
  lucide,
  tabler,
  phosphor,
  heroicons,
  radix,
  hugeicons,
  remix,
};

function IconGrid() {
  return (
    <div className="grid gap-6">
      {Object.entries(LIBRARIES).map(([library, icons]) => (
        <section key={library} className="grid gap-2">
          <h2 className="text-sm">{library}</h2>
          <IconProvider icons={icons}>
            <div className="flex flex-wrap gap-3 text-2xl">
              {ICON_NAMES.map((name) => (
                <span key={name} title={name} className="rounded-md border p-1.5">
                  <Icon name={name} />
                </span>
              ))}
            </div>
          </IconProvider>
        </section>
      ))}
    </div>
  );
}

const meta = { title: "Theme/Icons", component: IconGrid } satisfies Meta<typeof IconGrid>;
export default meta;
export const AllLibraries: StoryObj<typeof meta> = {};
