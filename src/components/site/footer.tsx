import Link from "next/link";

import { NAV } from "@/lib/site";

import { Brand } from "./header";

export function SiteFooter() {
  return (
    <footer className="bg-forest-950 text-white">
      <div className="page grid gap-10 py-14 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Brand />
          <p className="mt-4 max-w-[26em] text-white/75">
            Discover Bhutan’s trails, sacred places and hidden corners, one step at a time.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 font-semibold">
            {[...NAV, { href: "/#download", label: "Coming soon" }, { href: "/credits", label: "Credits" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex min-h-11 items-center hover:text-coral">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="page pb-10 text-[0.95rem] leading-relaxed text-white/70">
        Screens are drawn from the app’s own design and trek data, with illustrations in place of
        trail photos. Figures on the hiking screens are examples. Check conditions with a licensed
        guide before you set out.
      </p>
    </footer>
  );
}
