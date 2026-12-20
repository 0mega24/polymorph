# Page layout and colour: working notes

What the design exploration taught us. These are guidelines for building pages with Polymorph, not rules the code enforces.
For how the system works, see [design-system.md](./design-system.md).

## Where the looks come from

Each type and shape option is borrowed from an established design movement. Pick a combination, not a single movement: one movement alone tends to look like a pastiche.

| Movement                                | What we took                                                      | What we left                      |
| --------------------------------------- | ----------------------------------------------------------------- | --------------------------------- |
| Swiss / International Typographic Style | asymmetric grid, flush-left text, heavy rules, a label rail       | poster scale on every element     |
| Metro ("authentically digital")         | type as wayfinding, colour as whole regions, tiles                | live-tile motion, all-caps chrome |
| Tufte (information design)              | sidenotes, small multiples, sparklines, hairlines, no chartjunk   | strict book layout on app screens |
| Rams (functionalism)                    | quiet greys, one signal colour, round indicators, honest controls | product-photo realism             |
| Wabi-sabi                               | restraint, generous space, one element allowed off the grid       | texture, distress, organic shapes |
| Calm technology                         | the periphery: information is quiet until it needs attention      | ambient devices                   |

Ruled out after review: neo-brutalism (too cartoony), Material 3 Expressive (looks generated), Liquid Glass and Frutiger Aero (gloss), biophilic and solarpunk (nature imagery).

## Page layout

1. **Build pages from sections, not boxes.** A page is a stack of `Section`s. Each has one job: claim, proof, detail, voices, action. Most content sits straight on the section; use cards only for things that repeat (posts, plans, products).
2. **Rhythm:** about two plain sections, then one `alt` or `band` section. Inverted bands are for proof (numbers, quotes) and the final action. More than one band in a row loses its effect.
3. **Left-align by default.** Centred text is for short one-line moments only. Long headings wrap with `text-wrap: balance`, paragraphs with `pretty`.
4. **Measure:** body text about 55–70 characters per line (`Prose` handles this). In the `tufte` shape, prose takes 62% and sidenotes use the margin.
5. **Put the section label in a rail** (`SectionRail`) when the page is long or numbered (swiss). Shapes without a rail stack the label above the content.
6. **One element per page may break the grid** (staggered cards in wabi, or one element marked `data-offgrid`). More than one reads as a mistake.
7. **Hierarchy comes from size and weight, then space, then colour.** If a page needs colour to show what is important, the type scale is wrong.
8. **The hero:** one claim (`h1`), one sentence (`lead`), at most two actions (primary and ghost), and one piece of evidence (a product shot, a stat, art). Never a carousel.
9. **Phone and large screens have equal weight.**
   - Design each width, do not just stretch or squeeze the page.
   - Lay out with container queries (`Section` is a container), so a block also works in a narrow column of a wide page.
   - At 412px: single column, 44px targets, the most important action reachable with the thumb.
   - At 4K: the root font grows (up to 125%) and the wrap width keeps lines readable. Do not fill the extra width with more columns of text. For a wall-mounted screen, see display mode in `docs/theming.md`.
10. **Lists of dated things** (posts, work, changelog) are rows: date, title + one line, meta on the right. Use cards only when there is an image.
11. **Tile grids** (metro) need equal-height content. If item lengths vary a lot, use a rule-topped grid (swiss, tufte) instead.

## Page types (from the look lab)

| Page             | The part that matters                                                            | Pairs well with                   |
| ---------------- | -------------------------------------------------------------------------------- | --------------------------------- |
| Product landing  | hero evidence, one band of numbers, a short closing action                       | swiss or rams shape               |
| Personal site    | the first sentence, then "now", selected work and writing as rows                | wabi or tufte shape, a serif type |
| Blog index       | one featured post, filter chips, then rows by year                               | metro or tufte                    |
| Article          | measure, sidenotes, pull quote, a table with tabular figures                     | tufte shape and type              |
| Product page     | gallery, price, one clear add-to-cart, specs as a table                          | rams shape                        |
| Portfolio        | large art, short captions, one case study in a band                              | metro or swiss                    |
| Docs / changelog | three columns at wide sizes (nav, content, on-this-page), badges for change type | calm shape, mono labels           |
| Pricing          | three tiers, one featured, a comparison table, FAQ                               | rams or swiss                     |

## Colour

1. **Colour has jobs.** Each colour role in a palette does one job:
   - `background`, `foreground` and `muted` carry the page;
   - `primary` (the brand) marks the main action and current location;
   - `band` inverts a section;
   - `signal` means "needs attention now";
   - nothing else is coloured.
2. **Signal is scarce.** Use it for a blocker, an error or a live state, never for decoration. In the calm shape it is the only colour on the screen most of the time.
3. **A strong background needs matching ink.**
   - Mustard, lilac and pistachio backgrounds need a dark, slightly tinted text (cocoa, forest), not pure black.
   - Monochrome palettes (Klein blue, amber terminal) use the brand colour as the text colour and keep a second hue for `signal`.
4. **Bright accents are fills, not text.** A neon pink or safety orange fails contrast as text on a light page. Use it for buttons, bands and marks, with dark text on top. The generator darkens `primary` when it is also used as text.
5. **Dark-only palettes** (acid, amber, blueprint, plum) set `scheme: "dark"`. Do not invert them for light mode; pair them with a light palette instead.
6. **Fit the palette to the shape:**
   - metro needs a strong `primary`, because whole sections become that colour;
   - tufte wants paper and one red;
   - calm wants near-monochrome plus `signal`;
   - rams wants warm greys plus one orange;
   - swiss works with almost anything that has a dark ink for its bands.
7. **Charts:** use the `chart-*` colours for series and `signal` for the one point that matters. Label lines directly instead of using a legend (Tufte).
8. **Check every surface.** Text on background, card, band, alt section, filled tile and button. The generator checks the standard pairs. Custom surfaces in your own CSS are not checked.

## Avoid

- Gloss, glass, gradients on controls, drop shadows in flat shapes.
- Cartoon cues: thick black outlines with offset shadows, random rotations, emoji as icons.
- A different radius on every component. Shape sets one radius for controls and one for markers.
- Colour as the only signal (always add a word or a shape: "Blocked" plus the dot).
- Generic SaaS defaults: centred hero, three icon cards, a gradient blob. The look lab exists to get away from this.
