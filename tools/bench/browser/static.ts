// The "static" variant: the DOM of a polymorph case as plain React elements. Same tags, attributes and classes as
// polymorph, but no cn, variants, Radix or context at run time, so it is the practical floor of the markup.
import { createElement, Fragment } from "react";
import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";

const RENAMED: Readonly<Record<string, string>> = { class: "className", for: "htmlFor", tabindex: "tabIndex" };

// The type is narrower than ReactNode (which can hold a promise), so a map over children stays synchronous.
type Out = ReactElement | string | null;

function convert(node: Node): Out {
  if (node instanceof Text) {
    return node.data;
  }
  if (!(node instanceof Element)) {
    return null;
  }
  // Style strings stay out: React wants an object, and the polymorph cases have none. An empty value is a boolean.
  const props = [...node.attributes]
    .filter(({ name }) => name !== "style")
    .map(({ name, value }) => [RENAMED[name] ?? name, name !== "class" && value === "" ? true : value]);
  return createElement(
    node.localName,
    Object.fromEntries(props),
    ...[...node.childNodes].map((child) => convert(child)),
  );
}

export function staticTree(Part: () => ReactElement): ReactElement {
  const { body } = new DOMParser().parseFromString(renderToString(createElement(Part)), "text/html");
  return createElement(Fragment, null, ...[...body.childNodes].map((child) => convert(child)));
}
