"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Binoculars, Castle, Mountain, Tent, WavesHorizontal, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { drukPath, metres } from "@/data";
import { pointAt, profilePaths } from "@/lib/profile";
import { cn } from "@/lib/utils";

const KIND: Record<string, [string, LucideIcon]> = {
  viewpoint: ["Viewpoint", Binoculars],
  campsite: ["Campsite", Tent],
  lake: ["Lake", WavesHorizontal],
  pass: ["Pass", Mountain],
  goenpa: ["Monastery", Castle],
  sacred_cave: ["Sacred cave", Castle],
};

/** Notes drawn from the app's own place and viewpoint records. */
const NOTES: Record<string, string> = {
  Drakarpo:
    "A sacred rocky hill above Shaba in Paro, with a meditation cave and a two-storey lhakhang. Marks in the rock along the path around it are believed to be Guru Rinpoche’s footprints and handprints.",
  "Jomolhari viewpoint, near Jidekha":
    "Jomolhari, 7,326 m, stands 45 km to the north-west. The app notes that sunrise lights the face you see from here, October to April.",
  Jangchulakha: "A campsite in the first third of the route, between the Jomolhari viewpoint and Tshokham.",
  "Goulung Ghan viewpoint on Druk Path":
    "Looks north-west to Jomolhari and to Goulung Ghan, 6,980 m, about 31 km away.",
  "Jigmelang Tsho": "One of the high lakes on the route. The app has a separate day climb to it from Thimphu.",
  "Janye Tsho": "A lake with a campsite beside it, at almost 4,000 m.",
  "Simkotra Tsho": "A lake just below the path, with a campsite close by.",
  Labana: "The pass before the long descent. Jomolhari is in view to the north-west, Tongshanjiabu to the north-east.",
  "Phajoding Complex":
    "Nine small temples and nine meditation huts spread along the ridge above Thimphu. The upper temples were built by Shakya Rinchen in 1748.",
};

const stops = drukPath.stops.filter((s) => NOTES[s.name] && KIND[s.type]);
const { line, area } = profilePaths(drukPath.profile, 1000, 300, 0, 60);

export function RouteExplorer() {
  const [i, setI] = useState(stops.findIndex((s) => s.name === "Labana"));
  const stop = stops[i];
  const [kind, Icon] = KIND[stop.type];
  const step = (by: number) => setI((i + by + stops.length) % stops.length);

  return (
    <section id="route" className="overflow-hidden bg-sky pt-[var(--band)]">
      <div className="page grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
        <div>
          <h2 className="title text-forest-900">Every lake, camp and temple, in walking order.</h2>
          <p className="lead mt-5 text-ink-soft">
            The app marks what you pass, and where. This is Druk Path from Paro to Thimphu. Pick a
            marker, or step along the route.
          </p>
        </div>
        <div className="lg:min-h-[17rem]">
          <div aria-live="polite">
            <p className="flex items-center gap-2 font-semibold text-ember">
              <Icon className="size-5" aria-hidden="true" /> {kind}, {metres(stop.m)} m
            </p>
            <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-forest-900">{stop.name}</h3>
            <p className="mt-3 min-h-[7.5rem] max-w-[34em] text-ink-soft sm:min-h-[5.5rem]">{NOTES[stop.name]}</p>
          </div>
          <div className="mt-3 flex gap-2">
            <Button size="icon" onClick={() => step(-1)} aria-label="Previous stop">
              <ArrowLeft />
            </Button>
            <Button size="icon" onClick={() => step(1)} aria-label="Next stop">
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
      <div className="relative mt-24 h-[240px] sm:h-[320px]">
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <path d={area} fill="#1b4332" />
          <path d={line} fill="none" stroke="#ff8162" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        </svg>
        {stops.map((s, n) => {
          const p = pointAt(drukPath.profile, s.km);
          const [label, Pin] = KIND[s.type];
          const on = n === i;
          const stem = n % 2 ? 62 : 22;
          return (
            <button
              key={s.name}
              type="button"
              aria-pressed={on}
              aria-label={`${s.name}, ${label.toLowerCase()}`}
              onClick={() => setI(n)}
              className={cn("absolute flex -translate-x-1/2 flex-col items-center", on && "z-10")}
              style={{ left: `clamp(22px, ${p.x * 100}%, 100% - 22px)`, bottom: `${20 + p.y * 80}%` }}
            >
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full border-2 transition-colors sm:size-10",
                  on ? "border-ember bg-ember text-white" : "border-forest-800 bg-paper text-forest-800 hover:bg-leaf",
                )}
              >
                <Pin className="size-4 sm:size-5" />
              </span>
              <span className={cn("w-0.5", on ? "bg-ember" : "bg-forest-800")} style={{ height: stem }} />
            </button>
          );
        })}
        <p className="page absolute inset-x-0 bottom-4 flex justify-between font-semibold text-white">
          <span>Paro</span>
          <span>Thimphu</span>
        </p>
      </div>
    </section>
  );
}
