# @omega24/polymorph

## 0.1.1

### Patch Changes

- The README says how to install from npm, and that an icon library is a separate install.

## 0.1.0

### Minor Changes

- c9041b4: New BarChart component: grouped or stacked bars by category (requests by day, usage by team). It draws on the server,
  names each series at the end of the last bar, marks a threshold in `signal` with a cap on the bars over it, and has a
  hidden data table for assistive tech. All text comes from props or `Intl`.
- 12d2955: Button has a `destructive` variant for an action that deletes or cannot be undone.
- 16fcb75: New `Calendar`: a month grid to pick one day or a range. Dates are `YYYY-MM-DD` strings. It takes `min`, `max`,
  `disabled`, `locale` and `weekStartsOn`, follows the APG date picker keys, and keeps its state in `value` or `defaultValue`.
- 6f88d74: New `ColorInput`: a native colour picker with a hex text field that stay in sync, and optional swatch suggestions.
- 2671ee1: New `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxGroup` and `ComboboxItem`: a searchable select. Type to
  filter, use the arrow keys and Enter to choose, or set `filter={false}` and filter the items in the app (async). The
  value is controlled (`value`, `onValueChange`); `name` posts it through a hidden input.
- 1418b5d: `Command` can work as a launcher. `typeToOpen` opens it when you type outside a field, and the key becomes the query.
  Type `>` to show only the `CommandItem`s with `action`. `onSecondarySelect` and `secondaryLabel` give an item a second
  action on Tab, with a hint on the active item.
- 4d7cf35: New `Command`, `CommandInput`, `CommandList`, `CommandGroup` and `CommandItem`: a command palette in a dialog (a sheet on
  phones). Type to filter, use the arrow keys and Enter to run an item, or render an item `asChild` on a link. `shortcut`
  (for example `"mod+k"`) toggles it; `keys` shows a shortcut hint on an item.
- bdde232: New `ContextMenu` parts (right-click, long-press or menu key), styled like `DropdownMenu`. Keep every action also in a
  visible control.
- 353b986: New CopyButton: a Button that copies `value` to the clipboard and shows `copiedLabel` for 2 seconds. A hidden status
  line reads the result to screen readers. All text comes from props.
- fd950ce: New `DatePicker`: a button that opens a `Calendar` in a popover to pick one day. It keeps its state in `value` or
  `defaultValue`, writes the ISO date to a hidden input when it has a `name`, and passes the other props to the trigger.
- 9502551: New `DateRangePicker`: a button that opens a range `Calendar` in a popover and closes on the second pick. It keeps
  its state in `value` or `defaultValue`, writes the two ISO dates to two hidden inputs when it has a `name` pair, and
  passes the other props to the trigger.
- ef49220: `DatedRow` takes `asChild`: pass a router link as the child, and the row renders its date, title, text and meta
  inside it.
- d23492f: New DescriptionList parts (`DescriptionList`, `DescriptionTerm`, `DescriptionDetails`) on `<dl>`, `<dt>` and `<dd>`.
  Terms sit beside their details on a wide container and stack on a narrow one. They render on the server.
- 61b4a62: Display mode for wallboards: `data-display` on `<html>` scales all `rem` sizes by `--pm-display-scale` (default 1.5),
  the `pixel-shift` utility moves an element a few pixels to spare the screen, and `data-display="night"` dims the page.
  It is CSS only, so there is no new import and the bundle does not change.
- 34de51c: Add `DragHandle`: a grip for a bottom `SheetContent` or a `DialogContent` in its sheet form. Drag or press it to move
  the sheet between snap points; a far drag or a fast flick down closes it.
- d6e6660: New `fieldProps(id, { description, error })`: the `htmlFor`, `id`, `aria-describedby` and `aria-invalid` of a label,
  a control, a description and an error, from one id. A `Field` also turns destructive when a descendant has
  `aria-invalid="true"`.
- 37d5040: Field parts (Field, FieldContent, FieldLabel, FieldDescription, FieldError, FieldSet, FieldLegend, FieldGroup) are
  server-safe (no `"use client"`). They read the app-wide defaults only: a nested `PolymorphProvider components` no
  longer changes them.
- d0fe176: New `FileDrop`: a zone to drop or pick files, built on the native file input. It takes `label`, `hint` and
  `onFilesChange`, and lists the chosen file names.
- 1149427: New `Freshness`: says how fresh live data is ("Live", "Updated · 4 seconds ago", "Stale · 3 minutes ago",
  "Reconnecting…"). It turns `signal` when the data is older than `staleAfter` and re-renders only when its text changes.
- 65b785f: New export `setIcons`: the app-wide icon set as a module value, the same pattern as `setComponentDefaults`.
  Breadcrumb, Spinner and NativeSelect are now server-safe (no `"use client"`). They read the app-wide icons and
  defaults only: a nested `PolymorphProvider` with `icons` or `components` no longer changes them. The root provider
  with `icons` calls `setIcons`.
- 77a209f: New `MapFrame` and `MapFrameOverlay` in `@omega24/polymorph/map-frame`: a themed Leaflet map that does not trap
  scrolling. It starts locked (the wheel and one finger scroll the page) and a button unlocks panning. Leaflet is an
  optional peer (`leaflet ^1.9.4`; TypeScript apps also need `@types/leaflet`); the app makes the layers and passes them in. Every text comes from a prop.
- 3180f64: New Meter: a native `<meter>` for usage ("7.2 of 10 GB"), styled in Chromium, Firefox and WebKit. `low`, `high` and
  `optimum` pick the colour. It renders on the server.
- b2522ab: New `MonthView` and `MonthViewEvent`: a month of events as an accessible table, with a server-safe render. Each
  `MonthViewEvent` goes in the cell of its `date`. It takes `maxEvents` and `renderMore`, and becomes an agenda on a narrow container.
- c9114ae: New `MultiSelect`: a searchable select for many values, built on the `Combobox` parts. The chosen values show as chips
  with a remove button; a pick toggles its value and keeps the list open, and Backspace in an empty query removes the
  last chip. The value is a controlled `string[]` (`value`, `onValueChange`); `name` posts one hidden input per value.
- 23727e1: Separator, AspectRatio, Label and Progress are native HTML and CSS, without Radix, and server-safe (no
  `"use client"`). The same props work, except `asChild`, which these four no longer take. AspectRatio uses CSS
  `aspect-ratio`; Progress keeps `role="progressbar"`, `data-state` and `getValueLabel`. They read the app-wide
  defaults only: a nested `PolymorphProvider components` no longer changes them. New type export: `ProgressProps`.
- 6752f72: New `NumberInput`: a number field with large step buttons (`decrementLabel` and `incrementLabel`) that ignores the mouse wheel.
- 12d2955: New `OrderedList` and `OrderedListItem`: rows the user puts in order with a move-up and a move-down button, or
  Alt+ArrowUp and Alt+ArrowDown. Focus stays on the moved row, and a polite status region says the app's `message`.
  The app keeps the order.
- d44e909: New `OtpInput`: a one-time-code field. One native input drawn as cells, with SMS autofill, a number pad and a
  `length` prop. Server-safe, no JavaScript.
- 44b9156: Dialog and Sheet take `backdrop` (`dim`, `blur`, `none`), `closeOnOutsideClick` and `closeOnEscape`. AlertDialog takes `backdrop`. Popover takes `closeOnOutsideClick` and `closeOnEscape`.
- 3ced047: Dialog and Sheet take `size` (`sm`, `md`, `lg`) and `fullScreen`. The default `md` keeps the old size.
- 12d2955: New Pagination parts. Each page is a link with `aria-current` on the current page, so they render on the server
  with no client JavaScript. `paginationRange(page, count)` gives the pages and gaps to show. `PaginationControl` keeps
  the page in client state (`page`, `defaultPage`, `onPageChange`) and renders each page as a button.
- b72ac46: Specialised parts have their own imports, named for what they are: `@omega24/polymorph/inputs`, `/dates`, `/charts`,
  `/workspace` and `/site`. The main import keeps the core parts. To update, change the import path; no part changed.
- 14468ce: New `PasswordInput`: a password field with a show/hide toggle. It adds the `eye` and `eye-off` icon names, mapped in every icon adapter.
- 3b8078d: New `PasswordStrength`: a four-segment bar and a status text for a password score from 0 to 4. The app computes the score and sets the labels.
- 12d2955: New exports: `cn`, `variants`, `VariantProps` and `Slot`, to write your own parts the way Polymorph writes its own.
  See "Write your own part" in the README.
- 66a42f9: New RadialMeter component: a ring or 270 degree gauge for one value in a range (CPU, disk, memory). It draws on the
  server, picks its colour from `low`, `high` and `optimum` like `<Meter>`, and shows the value as text in the centre.
- 2fc0938: New RelativeTime component: "3 minutes ago" from an ISO date, with the full date as its `title`. It renders on the
  server with no client JavaScript. Set `locale` and `now` to fix the text.
- cf76da5: Add `useRovingFocus`: a roving tabindex for a vertical list. Arrows, Home, End and typeahead move the focus; one item
  takes Tab.
- cee88c9: New ScrollArea: a native scrolling box with a thin themed scrollbar. It is a focusable named region, so keyboards
  can scroll it. `orientation` is `vertical`, `horizontal` or `both`. It renders on the server.
- 72c03cf: The scroll containers of Table and CodeBlock are named regions (`role="region"`). Table takes a required
  `scrollLabel` (the region's name; `aria-label` still names the `<table>`). CodeBlock requires `aria-label` or
  `aria-labelledby`. New type export: `CodeBlockProps`.
- 12d2955: Button, Item and AppShell (and their parts) are server components: no client JavaScript in a Next.js app. They read
  app-wide defaults from `setComponentDefaults`. A nested `PolymorphProvider components` no longer changes them.
- 12d2955: 20 display components (Card, Badge, Heading, Alert, Table, …) are server components: no client JavaScript in a
  Next.js app. They read app-wide defaults from the new `setComponentDefaults` (the root `PolymorphProvider` calls
  it). Spinner and NativeSelect read them too. A nested `PolymorphProvider components` no longer changes these
  22 components.
- 321f688: SiteHeader is server-safe and ships no client JavaScript. The nav renders once: inline on wide headers, and on narrow
  headers the menu button shows it as a native popover panel (`popover` attribute). The Radix sheet menu is now an
  opt-in part: pass `menu={<SiteHeaderSheetMenu label="Menu">{links}</SiteHeaderSheetMenu>}`. The menu button is a
  plain button that opens the nav popover; the sheet's dialog and title appear only with `SiteHeaderSheetMenu`.
- 93af3a3: New `Pane` (a bordered region with a title line), `HeatmapCalendar` (weeks by days of levels 0-4 as an accessible
  table) and `StatusBar` (a one-line bar with chip, tabs and hints). All three render on the server with no client
  JavaScript.
- 33ae979: `Skeleton` has a `variant` prop. `variant="stale"` shows its children (the last value) dimmed, with no pulse; the
  default `loading` is unchanged.
- c1f12cb: Sparkline now suits live dashboards: `null` points break the line, `domain` fixes the scale, `band` draws a min/max area,
  `threshold` marks a limit and redraws the part above it in the signal colour, and `tone` sets the colour. New
  `sparklineVariants` recipe.
- 06e7039: New `Splitter`: two panes with a draggable, keyboard-operable divider (APG window splitter). It stacks the panes on narrow containers.
- 8f15447: New Status: a calm status dot with a required word for service, VM and host rows. Six states (`ok`, `warn`, `down`,
  `unknown`, `off`, `pending`) differ in shape and colour. `iconOnly` hides the word visually but keeps it for screen
  readers. Server-component safe.
- f84ec2d: New Steps and StepsItem: a numbered progress list for a multi-step flow. Each item is `done`, `current` or `todo`;
  the current label has `aria-current="step"`, and `asChild` makes the label a link. It renders on the server.
- 12d2955: Table parts for data. `TableSortHead` is a column header with one link for each sort direction and `aria-sort` on
  the sorted column, so the server sorts and the page keeps no state. `TableSelectCell` holds a row checkbox (`head`
  for "select all"). `Table stickyHeader` keeps the header row in view while the rows scroll. The app keeps the data.
- c95a1c9: `Table` has a `size` prop: `sm` is a compact table with a lower header and less cell padding. New recipe stories show a
  meter with trend text and thresholds, service tiles, a compact monitoring table and a section header with an action.
- a0e467e: New `Tag`: a Badge-look chip with an optional remove button (`onRemove` and `removeLabel`).
- ca1c124: New `TagsInput`: a controlled field that turns typed text into removable `Tag` chips, with suggestions and one hidden input per tag for forms.
- a69fa2a: New TimeSeries component: a line chart of values over time (CPU, memory, temperature, network). It draws on the server,
  labels each line at its end, marks a threshold, and has a hover and keyboard cursor. All text comes from props or `Intl`.
- e580767: New `Tree` and `TreeItem`: a tree view (APG) with roving focus, Right and Left to open, close and walk levels (swapped
  in RTL), and optional single selection through `value` and `onValueChange`.
- 12d2955: Recipes use an own variant helper instead of `tailwind-variants` (about 5.9 KB gzip less in an app). Calls stay
  the same; `extend` and the `tailwind-variants` recipe fields and types are removed. See "Migration" in the README.

### Patch Changes

- 39c6456: TileGrid `columns` works in any parent. Before, it gave one column unless a parent was a CSS container. A tile is
  never narrower than `min`.

  DatedList: the detail of a row gets its own column on the right when there is room, as documented. Before, it always
  stayed under the title.

- 12d2955: The license is now Apache-2.0 (was MIT). Parts derived from shadcn/ui keep their MIT notice in `NOTICE`, which the
  package now ships.
- f1881f7: AppShellNav keeps its space at the top on screens without a notch.
- 2e3555a: `Calendar` (and the date pickers) without a value open on the day nearest to today inside `min` and `max`, not on a
  month where no day can be picked.
- 3192da6: Card headers and RadialMeter no longer overflow a container narrower than their content.
- 12d2955: Docs and tests: `Input type="date"` and `NativeSelect` inside a `Field` (label, description, invalid state, native
  validation) are the date and select controls for admin forms. No new part.
- 661ec71: OtpInput cells, the ScrollArea scrollbar and the pending Status dot follow a nested dark or themed part of the page.
- 12d2955: A nested `PolymorphProvider` keeps the parent's `icons` and `dir` when it does not set them. A provider below a
  provider without `components` no longer sets the app-wide defaults.
- 07cf4f0: A nested Dialog, Sheet or AlertDialog no longer dims the page a second time.
- 12d2955: `asChild` uses an own Slot with the same merge rules as Radix Slot. Components that use no Radix primitive
  (Button, Badge, Heading, the layout primitives, …) no longer bundle `@radix-ui/react-slot`.
- 9dc4fd2: `DatePicker` and `DateRangePicker` take `container`, like `PopoverContent`: the element that the popover is portalled
  into, so a scoped theme reaches it.
- 9f81df0: `Sparkline` draws long series (200,000 points) without a stack overflow, and treats `NaN` and `Infinity` in
  `points`, `band` and `threshold` as missed samples, so one bad value no longer breaks the whole line.
