import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { PRIVACY } from "@/data/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What the Hidden Trails app and website collect, why, who sees it, and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Hidden Trails records where you walk, so you should know exactly what happens to that. This policy covers the app and this website."
      sections={PRIVACY}
    />
  );
}
