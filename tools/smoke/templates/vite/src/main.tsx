import { Button, PolymorphProvider, ThemeScope } from "@omega24/polymorph";
import { lucide } from "@omega24/polymorph/icons/lucide";
import { decode } from "@omega24/polymorph/preset";
import { createRoot } from "react-dom/client";

import "./index.css";

const style = decode("aOtf7KZr2Cdk")?.style ?? "unknown";
const root = document.querySelector("#root");
if (root) {
  createRoot(root).render(
    <PolymorphProvider icons={lucide}>
      <ThemeScope preset="aOtf7KZr2Cdk">
        <Button>Style: {style}</Button>
      </ThemeScope>
    </PolymorphProvider>,
  );
}
