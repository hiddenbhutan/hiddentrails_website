import type { MetadataRoute } from "next";

import { LEGAL_DRAFT } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/credits", ...(LEGAL_DRAFT ? [] : ["/privacy", "/terms"])];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
