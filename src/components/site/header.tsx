"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

import mark from "@/assets/art/hidden-trails-mark.png";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NAV, SITE_NAME } from "@/lib/site";

export function Brand() {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-3 text-[1.1rem] font-extrabold tracking-tight">
      <Image src={mark} alt="" width={40} height={40} className="rounded-[10px]" loading="eager" />
      {SITE_NAME}
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-[var(--header)] border-b border-line bg-sky text-forest-900">
      <div className="page flex h-full items-center justify-between">
        <Brand />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem] font-semibold">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex min-h-11 items-center hover:text-ember">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Button asChild size="sm">
                <Link href="/#download">Coming soon</Link>
              </Button>
            </li>
          </ul>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="link" className="-mr-2 lg:hidden" aria-label="Open menu">
              <Menu className="size-6!" />
            </Button>
          </SheetTrigger>
          <SheetContent title="Menu">
            <nav aria-label="Mobile">
              <ul className="space-y-1 text-2xl font-bold tracking-tight text-forest-900">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <SheetClose asChild>
                      <Link href={n.href} className="flex min-h-13 items-center">
                        {n.label}
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <SheetClose asChild>
                <Button asChild className="mt-6 w-full">
                  <Link href="/#download">Coming soon</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
