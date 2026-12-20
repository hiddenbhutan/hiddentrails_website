import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/credits", "/privacy", "/terms", "/delete-account"];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
