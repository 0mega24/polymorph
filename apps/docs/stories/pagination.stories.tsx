import {
  Pagination,
  PaginationContent,
  PaginationControl,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  paginationRange,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement } from "react";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  args: { "aria-label": "Pages" },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

type LinksProps = { page: number; count: number; previous?: string; next?: string; more?: string };

// The server form: every page is a link; the current one has aria-current, the missing ends have no href.
function Links({ page, count, previous = "Previous", next = "Next", more = "More pages" }: LinksProps): ReactElement {
  return (
    <PaginationContent>
      <PaginationItem>
        {page > 1 ? (
          <PaginationPrevious href={`#page-${page - 1}`}>{previous}</PaginationPrevious>
        ) : (
          <PaginationPrevious aria-disabled="true">{previous}</PaginationPrevious>
        )}
      </PaginationItem>
      {paginationRange(page, count).map((item) =>
        typeof item === "string" ? (
          <PaginationItem key={item}>
            <PaginationEllipsis label={more} />
          </PaginationItem>
        ) : (
          <PaginationItem key={item}>
            <PaginationLink href={`#page-${item}`} isActive={item === page}>
              {item}
            </PaginationLink>
          </PaginationItem>
        ),
      )}
      <PaginationItem>
        {page < count ? (
          <PaginationNext href={`#page-${page + 1}`}>{next}</PaginationNext>
        ) : (
          <PaginationNext aria-disabled="true">{next}</PaginationNext>
        )}
      </PaginationItem>
    </PaginationContent>
  );
}

export const Default: Story = {
  render: (args) => (
    <Pagination {...args}>
      <Links page={5} count={10} />
    </Pagination>
  ),
};

export const FirstPage: Story = {
  render: (args) => (
    <Pagination {...args}>
      <Links page={1} count={3} />
    </Pagination>
  ),
};

export const WithState: Story = {
  render: (args) => (
    <PaginationControl
      aria-label={args["aria-label"]}
      count={12}
      defaultPage={4}
      labels={{ previous: "Previous", next: "Next", more: "More pages" }}
    />
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Pagination {...args}>
      <Links page={4812} count={10_000} previous="Previous results page" next="Next results page" />
    </Pagination>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Pagination {...args}>
        <Links page={5} count={10} previous="السابق" next="التالي" more="صفحات أخرى" />
      </Pagination>
    </div>
  ),
};
