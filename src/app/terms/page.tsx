import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { TERMS } from "@/data/terms";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms for using the Hidden Trails app and website, including safety on the trail.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="Please read the two sections on safety and SOS before you use the app on a trail."
      sections={TERMS}
    />
  );
}
