import type { ReactElement } from "react";

import { Features } from "./features.tsx";
import { Hero } from "./hero.tsx";
import { Pricing, Testimonials } from "./social.tsx";
import { Themes } from "./themes.tsx";

export function Landing(): ReactElement {
  return (
    <div className="-m-4">
      <Hero />
      <Features />
      <Themes />
      <Testimonials />
      <Pricing />
    </div>
  );
}
