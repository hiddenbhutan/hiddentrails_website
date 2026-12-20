"use client";

import { createElement, useState } from "react";
import {
  Bird, Building2, Castle, Crown, Flag, Flame, Flower2, Footprints, Landmark, Mountain, MountainSnow,
  PawPrint, Sparkles, Stamp as StampIcon, Waves, Wheat, type LucideIcon,
} from "lucide-react";

import { stamps, type Stamp } from "@/data";
import { cn } from "@/lib/utils";

/* Same motif, ink and rarity rules as the app (features/passport/utils/motifIcons.ts). */
const MOTIF: Record<string, LucideIcon> = {
  tiger: PawPrint, "snow-lion": PawPrint, migoi: Footprints, garp: Footprints, crane: Bird, owl: Bird,
  jomolhari: MountainSnow, "gangkar-peak": MountainSnow, "blue-poppy": Flower2, lakes: Waves, bridge: Waves,
  "hot-spring": Flame, druk: Flame, dzong: Castle, goenpa: Landmark, "cliff-temple": Landmark, chorten: Landmark,
  dakini: Sparkles, "prayer-flags": Flag, "raven-crown": Crown, "layap-hat": Mountain, farmhouse: Building2, rice: Wheat,
};
const RARITY = ["common", "uncommon", "rare", "legendary"];
const ELEMENT: Record<string, string> = {
  sky: "Blue ink for sky: high snows and passes.",
  wind: "Slate ink for wind: ridges and prayer flags.",
  fire: "Red ink for fire: temples, dzongs and sacred sites.",
  water: "Green ink for water: lakes, rivers and bridges.",
  earth: "Ochre ink for earth: villages, valleys and forest.",
};

function Seal({ stamp, className }: { stamp: Stamp; className?: string }) {
  return (
    <span
      className={cn("relative grid aspect-square w-full place-items-center rounded-full border-[3px] border-current", className)}
      style={{ color: stamp.inkColor }}
    >
      <span className="absolute inset-[5%] rounded-full border border-dashed border-current opacity-70" />
      {createElement(MOTIF[stamp.motif] ?? StampIcon, { className: "size-[40%]", strokeWidth: 1.75 })}
      <span className="absolute bottom-[13%] flex gap-[3px]">
        {RARITY.slice(0, RARITY.indexOf(stamp.rarity) + 1).map((r) => (
          <i key={r} className="size-1 rounded-full bg-current" />
        ))}
      </span>
    </span>
  );
}

const tilt = (i: number) => ((i * 37) % 17) - 8;

export function Passport() {
  const [selected, setSelected] = useState(stamps[0]);
  return (
    <section id="passport" className="band bg-sky">
      <div className="page">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
          <h2 className="title text-forest-900">A stamp for every trek you finish.</h2>
          <p className="lead text-ink-soft">
            All 76 treks have their own seal and story in your Passport. These are 24 of them. Pick
            one to read it.
          </p>
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <ul className="order-2 grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-6 sm:gap-x-6 sm:gap-y-8 lg:order-1">
            {stamps.map((s, i) => (
              <li key={s.trailName} style={{ rotate: `${tilt(i)}deg` }}>
                <button
                  type="button"
                  aria-pressed={s === selected}
                  aria-label={s.title}
                  onClick={() => setSelected(s)}
                  className="block w-full rounded-full transition-[background-color,scale] hover:scale-105 hover:bg-white focus-visible:rounded-full aria-pressed:bg-white"
                >
                  <Seal stamp={s} />
                </button>
              </li>
            ))}
          </ul>
          <div aria-live="polite" className="order-1 lg:order-2 lg:min-h-[30rem]">
            <div key={selected.trailName} className="press w-36 -rotate-6 lg:w-52">
              <Seal stamp={selected} className="border-[5px]" />
            </div>
            <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-forest-900">{selected.title}</h3>
            <p className="mt-1 font-semibold text-ember capitalize">{selected.rarity}</p>
            <p className="mt-3 min-h-[4.8em] text-ink-soft lg:min-h-0">{selected.story}</p>
            <p className="mt-3 text-[0.95rem] text-ink-mute">{ELEMENT[selected.element]}</p>
          </div>
        </div>
        <div className="mt-16 grid gap-x-16 gap-y-3 border-t border-line pt-8 lg:grid-cols-2">
          <p className="text-2xl leading-snug font-extrabold tracking-tight text-forest-900">
            Badges and achievements build up alongside.
          </p>
          <p className="text-ink-soft">
            Climb the height of Everest over several treks, cross your first pass and call “Lha
            gyalo!”, reach all three high lakes of Haa, or walk in all four seasons. You can turn any
            stamp you earn into a picture to share.
          </p>
        </div>
      </div>
    </section>
  );
}
