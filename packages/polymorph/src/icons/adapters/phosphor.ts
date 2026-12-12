"use client";

// Per-icon subpaths: the package root's type declarations use extensionless paths that
// NodeNext resolution can't follow, and per-icon imports also keep bundles small.
import { ArrowLeftIcon } from "@phosphor-icons/react/ArrowLeft";
import { ArrowRightIcon } from "@phosphor-icons/react/ArrowRight";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/ArrowSquareOut";
import { CalendarBlankIcon } from "@phosphor-icons/react/CalendarBlank";
import { CaretDownIcon } from "@phosphor-icons/react/CaretDown";
import { CaretLeftIcon } from "@phosphor-icons/react/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/CaretRight";
import { CaretUpIcon } from "@phosphor-icons/react/CaretUp";
import { CheckIcon } from "@phosphor-icons/react/Check";
import { CheckCircleIcon } from "@phosphor-icons/react/CheckCircle";
import { CircleIcon } from "@phosphor-icons/react/Circle";
import { CircleNotchIcon } from "@phosphor-icons/react/CircleNotch";
import { CopyIcon } from "@phosphor-icons/react/Copy";
import { DotsSixVerticalIcon } from "@phosphor-icons/react/DotsSixVertical";
import { DotsThreeIcon } from "@phosphor-icons/react/DotsThree";
import { DotsThreeVerticalIcon } from "@phosphor-icons/react/DotsThreeVertical";
import { EyeIcon } from "@phosphor-icons/react/Eye";
import { EyeSlashIcon } from "@phosphor-icons/react/EyeSlash";
import { InfoIcon } from "@phosphor-icons/react/Info";
import { ListIcon } from "@phosphor-icons/react/List";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/MagnifyingGlass";
import { MinusIcon } from "@phosphor-icons/react/Minus";
import { PlusIcon } from "@phosphor-icons/react/Plus";
import { SidebarSimpleIcon } from "@phosphor-icons/react/SidebarSimple";
import { WarningIcon } from "@phosphor-icons/react/Warning";
import { XIcon } from "@phosphor-icons/react/X";
import { XCircleIcon } from "@phosphor-icons/react/XCircle";

import { createIconSet } from "../names.ts";

export const phosphor = createIconSet({
  check: CheckIcon,
  "chevron-down": CaretDownIcon,
  "chevron-up": CaretUpIcon,
  "chevron-left": CaretLeftIcon,
  "chevron-right": CaretRightIcon,
  close: XIcon,
  minus: MinusIcon,
  plus: PlusIcon,
  circle: CircleIcon,
  search: MagnifyingGlassIcon,
  "more-horizontal": DotsThreeIcon,
  "more-vertical": DotsThreeVerticalIcon,
  loader: CircleNotchIcon,
  "grip-vertical": DotsSixVerticalIcon,
  "panel-left": SidebarSimpleIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-right": ArrowRightIcon,
  copy: CopyIcon,
  "external-link": ArrowSquareOutIcon,
  calendar: CalendarBlankIcon,
  info: InfoIcon,
  warning: WarningIcon,
  error: XCircleIcon,
  success: CheckCircleIcon,
  menu: ListIcon,
  eye: EyeIcon,
  "eye-off": EyeSlashIcon,
});
