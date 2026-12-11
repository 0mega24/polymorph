# Server and client

What runs where in a Next.js App Router app. A Vite app runs everything in the browser, so this page does
not apply to it.

## Which component is which

Every component group is either server-safe or a client component. The generated
[component index](../packages/polymorph/src/components/_index.md) lists the kind of each group.

- A server-safe component has no state and no browser code. It renders in a server component and adds no
  client JavaScript.
- A client component has `"use client"` in its source.

You do not mark anything yourself. Import both kinds in a server component and render them together. The
[Next.js step in getting started](./getting-started.md#nextjs-app-router) shows a `Card` (server-safe) that holds a
`Checkbox` (client).

## What a server component may pass to a client one

React serialises the props. So a server component may pass:

- Strings, numbers, booleans, plain objects and arrays.
- JSX as `children` or as a prop, for example `icon={<Icon name="search" />}`.

It may not pass functions. This includes event handlers such as `onClick` and `onValueChange`. Put the
handler in your own file that starts with `"use client"`, and render that file from the server component:

```tsx
// delete-button.tsx
"use client";

import { Button } from "@omega24/polymorph";

export function DeleteButton({ id }: { id: string }) {
  return (
    <Button variant="destructive" onClick={() => remove(id)}>
      Delete
    </Button>
  );
}
```

`remove` is yours. The server page passes only `id`, which is a string.

## Component defaults

`PolymorphProvider components={…}` gives default props. Server-safe components cannot read React context, so
they read an app-wide store that you set with `setComponentDefaults`. The rule for Next.js:

- Put the call in one module, for example `polymorph.config.ts`.
- Import that module in the root layout and in one client component.

The reason is that the server and the browser are two programs. Each must run the call. The full text, and the
limit for a nested `PolymorphProvider`, are in
[the package README](../packages/polymorph/README.md#component-defaults-and-server-components).

## Themes

- `ThemeScope` has no `"use client"`. It renders in a server component. It puts the preset CSS in a `<style>`
  tag that React moves to `<head>`.
- Everything in `@omega24/polymorph/preset` has no `"use client"` and no React runtime import, so it is
  server-safe. `decode`, `encode` and `toCss` work on the server.
- `applyPreset` is in the same module, but it reads `document`. Call it only in the browser, for example in an effect
  or an event handler of a client component.
- `PolymorphProvider` is a client component. Icon adapters such as `@omega24/polymorph/icons/lucide` are client modules.

See [theming.md](./theming.md) for the tasks.
