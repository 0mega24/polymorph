import type { ReactElement } from "react";

import { profiles } from "../../../e2e/devices.ts";

// Phones and a 1440p screen side by side, so review always sees both forms at once.
const FRAMES = ["Pixel 8", "iPhone 15", "1440p"].flatMap((name) => profiles.filter((profile) => profile.name === name));

/** The current story rendered in Pixel 8, iPhone 15 and 1440p frames. `globals` is passed to each frame. */
export function ParityBoard({ storyId, globals }: { storyId: string; globals: string }): ReactElement {
  return (
    <div className="flex flex-wrap items-start gap-6 p-4">
      {FRAMES.map((profile) => {
        const scale = profile.touch ? 0.6 : 0.3;
        return (
          <figure key={profile.name} className="grid gap-1 text-xs">
            <figcaption>
              {profile.name} · {profile.width}×{profile.height}
            </figcaption>
            <div
              className="overflow-hidden rounded-md border"
              style={{ width: profile.width * scale, height: profile.height * scale }}
            >
              <iframe
                title={profile.name}
                // oxlint-disable-next-line react/iframe-missing-sandbox -- frames load this Storybook's own stories, which need scripts and same-origin module loading
                sandbox="allow-scripts allow-same-origin"
                src={`iframe.html?id=${storyId}&viewMode=story&globals=${globals}`}
                style={{
                  width: profile.width,
                  height: profile.height,
                  transform: `scale(${scale})`,
                  transformOrigin: "0 0",
                }}
              />
            </div>
          </figure>
        );
      })}
    </div>
  );
}
