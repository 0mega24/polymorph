import type { ReactElement } from "react";

import type { PageKey } from "../data.ts";
import { Article } from "./article.tsx";
import { Blog } from "./blog.tsx";
import { Docs } from "./docs.tsx";
import { Landing } from "./landing.tsx";
import { Personal } from "./personal.tsx";
import { Portfolio } from "./portfolio.tsx";
import { Pricing } from "./pricing.tsx";
import { Product } from "./product.tsx";

export const PAGE_COMPONENTS: Record<PageKey, () => ReactElement> = {
  landing: Landing,
  personal: Personal,
  blog: Blog,
  article: Article,
  product: Product,
  portfolio: Portfolio,
  docs: Docs,
  pricing: Pricing,
};
