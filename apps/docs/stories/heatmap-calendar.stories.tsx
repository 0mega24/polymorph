import { HeatmapCalendar } from "@omega24/polymorph/charts";
import type { HeatmapDay } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/HeatmapCalendar",
  component: HeatmapCalendar,
} satisfies Meta<typeof HeatmapCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

// A fixed pattern, so the picture is the same on every run. The first week starts on day 3.
const LEVELS: readonly HeatmapDay["level"][] = [0, 0, 1, 0, 3, 2, 0, 4, 1, 0, 2, 0, 0, 1, 3];

function makeWeeks(count: number): (HeatmapDay | null)[][] {
  return Array.from({ length: count }, (_week, week) =>
    Array.from({ length: 7 }, (_day, day) => {
      if (week === 0 && day < 3) {
        return null;
      }
      const level = LEVELS[(week * 7 + day) % LEVELS.length] ?? 0;
      return { level, label: `${level} contributions, week ${week + 1} day ${day + 1}` };
    }),
  );
}

export const Year: Story = {
  args: { label: "Contributions", weeks: makeWeeks(53), total: "1,204 contributions in 2026" },
};
export const TwentyWeeks: Story = {
  args: { label: "Contributions", weeks: makeWeeks(20), total: "412 contributions" },
};
export const LargeCells: Story = {
  args: { label: "Contributions", weeks: makeWeeks(20), className: "[--heatmap-cell:14px] [--heatmap-gap:3px]" },
};
export const NarrowContainer: Story = {
  args: { label: "Contributions", weeks: makeWeeks(53), total: "Scrolls inline" },
  decorators: [
    (Story) => (
      <div style={{ width: 240 }}>
        <Story />
      </div>
    ),
  ],
};
export const RightToLeft: Story = {
  args: { label: "المساهمات", weeks: makeWeeks(20), total: "٤١٢ مساهمة" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
