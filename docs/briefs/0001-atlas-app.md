# 0001: Atlas, a demo app that works

**Goal.** A visitor opens Atlas, makes a task, moves it, changes the theme and sends the link. Everything they did is
still there after a reload, on a phone and on a desktop.

**Why.** The gallery shows parts. Nothing showed them working together in an app, under any theme.

**What it does**

- Board: five columns. Add, edit, delete with undo, search. Move a task by its handle with a finger, a mouse or the
  arrow keys.
- Dashboard: the numbers, the table and the team list come from the same tasks.
- Theme: a panel with live controls. The whole look is one code, kept in the address (`?theme=<code>`), so a link
  shows the same theme to someone else.
- Tasks and theme stay in the browser (`localStorage`). There is no server.

**Not like this.** No drag library, no state library, no router. No part that exists only for the demo: a gap found here
is fixed in the package.

**Finish line.** `e2e/atlas.spec.ts` makes, edits, moves, deletes and reloads on Chromium; the Atlas stories pass the
device matrix.
