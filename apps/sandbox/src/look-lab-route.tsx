import { lazy, Suspense } from "react";
import type { ReactElement } from "react";

const LookLab = lazy(async () => {
  const lab = await import("./look-lab/look-lab.tsx");
  return { default: lab.LookLab };
});

export function LookLabRoute(): ReactElement {
  return (
    <Suspense>
      <LookLab />
    </Suspense>
  );
}
