"use client";

import {
  Alert02Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowUp01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  CircleIcon,
  Copy01Icon,
  DragDropVerticalIcon,
  InformationCircleIcon,
  LinkSquare02Icon,
  Loading03Icon,
  Menu01Icon,
  MinusSignIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  PlusSignIcon,
  Search01Icon,
  SidebarLeftIcon,
  Tick02Icon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import { createElement } from "react";
import type { ReactElement } from "react";

import { createIconSet } from "../names.ts";
import type { IconComponent } from "../names.ts";

// Hugeicons ships icon data plus one renderer component, so each entry wraps the renderer.
// Each wrapper is created once at module load, so its identity is stable across renders.
function hi(icon: IconSvgElement): IconComponent {
  function Hugeicon(props: { className?: string; "aria-hidden"?: boolean | "true" }): ReactElement {
    return createElement(HugeiconsIcon, { icon, ...props });
  }
  return Hugeicon;
}

export const hugeicons = createIconSet({
  check: hi(Tick02Icon),
  "chevron-down": hi(ArrowDown01Icon),
  "chevron-up": hi(ArrowUp01Icon),
  "chevron-left": hi(ArrowLeft01Icon),
  "chevron-right": hi(ArrowRight01Icon),
  close: hi(Cancel01Icon),
  minus: hi(MinusSignIcon),
  plus: hi(PlusSignIcon),
  circle: hi(CircleIcon),
  search: hi(Search01Icon),
  "more-horizontal": hi(MoreHorizontalIcon),
  "more-vertical": hi(MoreVerticalIcon),
  loader: hi(Loading03Icon),
  "grip-vertical": hi(DragDropVerticalIcon),
  "panel-left": hi(SidebarLeftIcon),
  "arrow-left": hi(ArrowLeft02Icon),
  "arrow-right": hi(ArrowRight02Icon),
  copy: hi(Copy01Icon),
  "external-link": hi(LinkSquare02Icon),
  calendar: hi(Calendar03Icon),
  info: hi(InformationCircleIcon),
  warning: hi(Alert02Icon),
  error: hi(CancelCircleIcon),
  success: hi(CheckmarkCircle02Icon),
  menu: hi(Menu01Icon),
  eye: hi(ViewIcon),
  "eye-off": hi(ViewOffIcon),
});
