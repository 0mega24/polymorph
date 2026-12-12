// Floor fixtures: the least HTML that does each job, as the baseline for the polymorph parts.
// Each export renders one realistic instance of its case. These parts have no JS at run time.
// What the floor leaves out compared with polymorph:
//  - presets and themes (a few custom properties in floor.css instead of the preset engine)
//  - variants and sizes (one look for each part), the `asChild`/Slot API, `className` merging
//  - RTL and logical-property care, touch-size rules for coarse pointers, density modes
//  - the Provider (icons, defaults, direction), data-slot hooks, and the responsive sheet/drawer dialog
//  - Radix extras: controlled/uncontrolled state props, animated presence, focus-scope options
// What stays equal: native role, accessible name, state and keyboard (the browser gives them).
import { useId } from "react";
import type { ReactElement } from "react";

export function FloorButton(): ReactElement {
  return (
    <button type="button" className="pf-button">
      Save changes
    </button>
  );
}

export function FloorBadge(): ReactElement {
  return <span className="pf-badge">New</span>;
}

export function FloorCard(): ReactElement {
  return (
    <section className="pf-card">
      <header className="pf-card-header">
        <h3>Monthly report</h3>
        <p>Revenue and traffic for May.</p>
      </header>
      <div className="pf-card-content">Revenue grew by 12 percent.</div>
    </section>
  );
}

export function FloorItem(): ReactElement {
  return (
    <div className="pf-item">
      <div className="pf-item-media" aria-hidden="true">
        A
      </div>
      <div className="pf-item-content">
        <p className="pf-item-title">Ada Lovelace</p>
        <p className="pf-item-description">Last seen two hours ago.</p>
      </div>
      <button type="button" className="pf-button">
        Open
      </button>
    </div>
  );
}

export function FloorField(): ReactElement {
  const id = useId();
  return (
    <div className="pf-field">
      <label htmlFor={id}>Email</label>
      <input id={id} type="text" className="pf-input" aria-describedby={`${id}-d`} />
      <p id={`${id}-d`} className="pf-description">
        We never share it.
      </p>
    </div>
  );
}

export function FloorCheckbox(): ReactElement {
  return <input type="checkbox" className="pf-checkbox" aria-label="Accept the terms" />;
}

// A native checkbox with role=switch exposes its checked state, so aria-checked would only repeat it.
export function FloorSwitch(): ReactElement {
  // eslint-disable-next-line jsx-a11y/role-has-required-aria-props
  return <input type="checkbox" role="switch" className="pf-switch" aria-label="Airplane mode" />;
}

const ITEMS = ["Is it accessible?", "Is it styled?", "Is it animated?"] as const;

// `name` makes the details elements exclusive: one open at a time, like Radix type="single".
export function FloorAccordion(): ReactElement {
  const name = useId();
  return (
    <div className="pf-accordion">
      {ITEMS.map((title) => (
        <details key={title} name={name}>
          <summary>{title}</summary>
          <p>Yes. It follows the native details pattern.</p>
        </details>
      ))}
    </div>
  );
}

// The invoker attributes open the modal dialog with no JS. React does not type them yet.
const OPEN_DIALOG = { command: "show-modal" };

export function FloorDialog(): ReactElement {
  const id = useId();
  return (
    <>
      <button type="button" className="pf-button" {...OPEN_DIALOG} {...{ commandfor: id }}>
        Edit profile
      </button>
      <dialog id={id} className="pf-dialog" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`}>
        <h2 id={`${id}-t`}>Edit profile</h2>
        <p id={`${id}-d`}>Change your name.</p>
        <form method="dialog">
          <button type="submit" className="pf-button">
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
