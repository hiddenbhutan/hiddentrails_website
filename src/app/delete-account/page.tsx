import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { DELETE_ACCOUNT } from "@/data/delete-account";

export const metadata: Metadata = {
  title: "Delete your account",
  description: "How to delete your Hidden Trails account, and what happens to your information.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccount() {
  return (
    <LegalPage
      title="Delete your account"
      intro="You can delete your Hidden Trails account, and the information linked to it, at any time."
      sections={DELETE_ACCOUNT}
    />
  );
}
