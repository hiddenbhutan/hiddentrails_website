import type { Metadata } from "next";

import { species } from "@/data/species";

export const metadata: Metadata = {
  title: "Credits",
  description: "Photographers and licences for the wildlife photos on the Hidden Trails website.",
  alternates: { canonical: "/credits" },
};

const link = "font-semibold text-forest-800 underline underline-offset-4 hover:text-ember";

export default function Credits() {
  return (
    <div className="page band max-w-[880px]">
      <h1 className="title text-forest-900">Credits</h1>
      <p className="lead mt-5 text-ink-soft">
        The wildlife photos come from Wikimedia Commons. They have been resized, and are cropped by
        the page layout. Each stays under its own licence.
      </p>
      <ul className="mt-10 border-t border-line">
        {Object.values(species).map((s) => (
          <li key={s.name} className="border-b border-line py-4">
            <a href={s.source} className={link}>
              {s.name}
            </a>
            <span className="block text-ink-soft">
              Photo by {s.author},{" "}
              <a href={s.licenseUrl} className={link}>
                {s.license}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
