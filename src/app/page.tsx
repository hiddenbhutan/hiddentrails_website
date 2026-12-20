import type { Metadata } from "next";

import { Community } from "@/components/site/community";
import { Download } from "@/components/site/download";
import { Hero } from "@/components/site/hero";
import { Nature } from "@/components/site/nature";
import { Passport } from "@/components/site/passport";
import { RouteExplorer } from "@/components/site/route-explorer";
import { TrailFinder } from "@/components/site/trail-finder";
import { Walkthrough } from "@/components/site/walkthrough";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <TrailFinder />
      <RouteExplorer />
      <Walkthrough />
      <Nature />
      <Community />
      <Passport />
      <Download />
    </>
  );
}
