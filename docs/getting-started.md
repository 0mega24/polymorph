# Getting started

Build a first screen with Polymorph in Vite or Next.js (App Router). The steps match the smoke apps in
[tools/smoke/templates](../tools/smoke/templates). `make smoke` installs the packed package into them.

Needs React 19 and Tailwind CSS 4.3+.

## Vite

1. Create the app and add Tailwind with its Vite plugin.

   ```sh
   pnpm create vite@latest my-app --template react-ts
   cd my-app
   pnpm add tailwindcss @tailwindcss/vite
   ```

2. Add the plugin to `vite.config.ts`.

   ```ts
   import tailwindcss from "@tailwindcss/vite";
   import react from "@vitejs/plugin-react";
   import { defineConfig } from "vite";

   export default defineConfig({ plugins: [react(), tailwindcss()] });
   ```

3. Replace the content of `src/index.css` with the Tailwind import.

   ```css
   @import "tailwindcss";
   ```

4. Install Polymorph and an icon library, and run `init`.

   ```sh
   pnpm add @omega24/polymorph lucide-react
   pnpm exec polymorph init
   ```

   `init` adds two imports after `@import "tailwindcss";` in your main CSS file. It writes `polymorph.css`
   next to it with the default theme.

5. Add the viewport tag to `index.html`. Copy it from the
   [package README](../packages/polymorph/README.md#install).

6. Render a component in `src/main.tsx`.

   ```tsx
   import { Button, PolymorphProvider } from "@omega24/polymorph";
   import { lucide } from "@omega24/polymorph/icons/lucide";
   import { createRoot } from "react-dom/client";

   import "./index.css";

   createRoot(document.querySelector("#root")!).render(
     <PolymorphProvider icons={lucide}>
       <Button variant="outline">Save</Button>
     </PolymorphProvider>,
   );
   ```

7. Run `pnpm dev`.

## Next.js (App Router)

1. Create the app. Answer yes to TypeScript, Tailwind and the App Router.

   ```sh
   pnpm create next-app@latest my-app
   cd my-app
   ```

2. Install Polymorph and run `init`.

   ```sh
   pnpm add @omega24/polymorph
   pnpm exec polymorph init
   ```

   `init` edits the CSS file that has `@import "tailwindcss";`. In the smoke app this is `app/globals.css`.

3. Add the viewport tag. Copy it from the [package README](../packages/polymorph/README.md#install). In the
   App Router, put it in a `viewport` export in `app/layout.tsx` or in a `<meta>` tag in `<head>`.

4. Keep `app/layout.tsx` as the smoke app has it. It imports the CSS file once.

   ```tsx
   import type { ReactNode } from "react";

   import "./globals.css";

   export default function RootLayout({ children }: { children: ReactNode }) {
     return (
       <html lang="en">
         <body>{children}</body>
       </html>
     );
   }
   ```

5. Write a page. This is a server component. It renders the client `Checkbox` and the server-safe
   components in one tree.

   ```tsx
   // app/page.tsx
   import { Badge, Button, Card, Checkbox, ThemeScope } from "@omega24/polymorph";
   import { decode } from "@omega24/polymorph/preset";

   export default function Page() {
     return (
       <ThemeScope preset="aOtf7KZr2Cdk">
         <Card>
           <Badge>New</Badge>
           <Checkbox aria-label="Agree" />
           <Button>Style: {decode("aOtf7KZr2Cdk")?.style}</Button>
         </Card>
       </ThemeScope>
     );
   }
   ```

6. Run `pnpm dev`.

What runs on the server and what in the browser: [server-and-client.md](./server-and-client.md).

## Where PolymorphProvider goes

Put one `PolymorphProvider` at the root of the app. It is optional. It does two jobs:

- `icons` sets the icon library. Without it, components use the built-in glyphs.
- `components` sets default props for each component. See
  [Component defaults](../packages/polymorph/README.md#component-defaults-and-server-components).

In the smoke Vite app the provider wraps the whole tree, as in step 6 above. In Next.js, the rules for
defaults are in [server-and-client.md](./server-and-client.md#component-defaults).

## Next

- Pick a look: [theming.md](./theming.md).
- Copy a screen: [recipes.md](./recipes.md).
