"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import topo from "@/assets/art/topo.jpg";
import { Phone } from "@/components/app/parts";
import { TrailDetail } from "@/components/app/screens";
import { Button } from "@/components/ui/button";
import { km, treks } from "@/data";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Easy", "Moderate", "Hard", "Extreme", "Multi-day treks"];
const shown = (filter: string) => treks.filter((t) => filter === "All" || t.tags.includes(filter));

export function TrailFinder() {
  const [filter, setFilter] = useState("All");
  const [name, setName] = useState("Taktsang");
  const phone = useRef<HTMLDivElement>(null);
  const index = treks.findIndex((t) => t.name === name);
  const trek = treks[index];

  function pickFilter(next: string) {
    setFilter(next);
    const list = shown(next);
    if (!list.some((t) => t.name === name)) setName(list[0].name);
  }

  function pickTrek(next: string) {
    setName(next);
    // On small screens the phone sits below the list, so bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      phone.current?.scrollIntoView({ block: "center" });
    }
  }

  return (
    <section id="trails" className="relative bg-forest-950 text-white">
      <Image src={topo} alt="" fill sizes="50vw" className="object-cover opacity-35" />
      <div className="page relative grid gap-14 pt-40 pb-[var(--band)] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:pt-48">
        <div>
          <h2 className="title max-w-[13ch]">From a morning’s climb to 25 days out.</h2>
          <p className="lead mt-5 text-white/80">
            Filter by difficulty or length, then open a trek to see its distance, climb, season and
            full elevation profile. Try it with ten of the app’s 76 treks.
          </p>
          <div role="group" aria-label="Filter treks" className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <Button key={f} size="sm" variant="chip" aria-pressed={f === filter} onClick={() => pickFilter(f)}>
                {f}
              </Button>
            ))}
          </div>
          <ul className="mt-8 border-t border-white/20 lg:min-h-[580px]">
            {shown(filter).map((t) => (
              <li key={t.name} className="border-b border-white/20">
                <button
                  type="button"
                  aria-pressed={t.name === name}
                  onClick={() => pickTrek(t.name)}
                  className={cn(
                    "grid min-h-14 w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 py-3.5 text-left hover:text-leaf sm:grid-cols-[minmax(0,1fr)_7rem_6rem]",
                    t.name === name && "text-coral hover:text-coral",
                  )}
                >
                  <span className="text-xl font-bold tracking-tight sm:text-2xl">{t.name}</span>
                  <span className="hidden text-right text-white/75 sm:block">{t.time}</span>
                  <span className="text-right font-semibold tabular-nums">{km(t.km)} km</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div ref={phone} className="justify-self-center lg:sticky lg:top-[calc(var(--header)+24px)] lg:self-start">
          <p className="sr-only" aria-live="polite">
            Showing {trek.name}: {trek.difficulty}, {km(trek.km)} km, {trek.time}
          </p>
          <Phone
            className="[--s:0.78] xl:[--s:0.84]"
            label={`The app’s ${trek.name} page: ${trek.difficulty}, ${km(trek.km)} km, ${trek.gain} m of climbing, ${trek.time}, highest point ${trek.summit} m.`}
          >
            <TrailDetail trek={trek} art={index + 1} />
          </Phone>
        </div>
      </div>
    </section>
  );
}
