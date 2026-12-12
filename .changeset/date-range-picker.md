---
"@omega24/polymorph": minor
---

New `DateRangePicker`: a button that opens a range `Calendar` in a popover and closes on the second pick. It keeps
its state in `value` or `defaultValue`, writes the two ISO dates to two hidden inputs when it has a `name` pair, and
passes the other props to the trigger.
