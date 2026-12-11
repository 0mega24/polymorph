"use client";

import { useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { paginationRange } from "./pagination-range.ts";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination.tsx";

export type PaginationControlProps = Omit<ComponentProps<"nav">, "children"> & {
  /** The number of pages. */
  count: number;
  /** The current page (from 1), when the app keeps the state. */
  page?: number;
  /** The first page when the control keeps its own state. */
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** The visible text of the arrows and the screen-reader text of the ellipsis. */
  labels: { previous: string; next: string; more: string };
};

type PageButtonProps = ComponentProps<"button"> & { target: number; go: (page: number) => void };

// Takes the link's classes and aria-current through asChild.
function PageButton({ target, go, ...props }: PageButtonProps): ReactElement {
  return (
    <button
      type="button"
      onClick={() => {
        go(target);
      }}
      {...props}
    />
  );
}

/**
 * Pagination with client state: each page is a button. For pages that are URLs, use the `Pagination` parts with
 * links; they need no client JavaScript.
 */
export function PaginationControl({
  count,
  page,
  defaultPage = 1,
  onPageChange,
  labels,
  ...props
}: PaginationControlProps): ReactElement {
  const [ownPage, setOwnPage] = useState(defaultPage);
  const current = page ?? ownPage;
  const go = (next: number): void => {
    setOwnPage(next);
    onPageChange?.(next);
  };
  return (
    <Pagination {...props}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious asChild>
            <PageButton target={current - 1} go={go} disabled={current <= 1}>
              {labels.previous}
            </PageButton>
          </PaginationPrevious>
        </PaginationItem>
        {paginationRange(current, count).map((item) => (
          <PaginationItem key={item}>
            {typeof item === "string" ? (
              <PaginationEllipsis label={labels.more} />
            ) : (
              <PaginationLink asChild isActive={item === current}>
                <PageButton target={item} go={go}>
                  {item}
                </PageButton>
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext asChild>
            <PageButton target={current + 1} go={go} disabled={current >= count}>
              {labels.next}
            </PageButton>
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
