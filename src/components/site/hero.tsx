import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { Phone } from "@/components/app/parts";
import { LiveScreen, TrailDetail } from "@/components/app/screens";
import { Button } from "@/components/ui/button";
import { DRUK, drukPath, treks } from "@/data";
import { profilePaths } from "@/lib/profile";

const ridge = (name: string) => treks.find((t) => t.name === name)!.profile;

/** Three real elevation profiles, stacked as hills. */
const RIDGES = [
  { points: ridge("Snowman Trek"), h: 420, fill: "#cfe0d6" },
  { points: ridge("Dagala"), h: 320, fill: "#a9c9be" },
  { points: ridge("Gangtey Trail"), h: 250, fill: "#2f6b57" },
  { points: drukPath.profile, h: 170, fill: "#06251e" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[420px]">
        {RIDGES.map((r) => (
          <svg
            key={r.fill}
            viewBox={`0 0 1440 ${r.h}`}
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 w-full"
            style={{ height: r.h }}
          >
            <path d={profilePaths(r.points, 1440, r.h, 0, r.h * 0.35).area} fill={r.fill} />
          </svg>
        ))}
      </div>
      <div className="page relative grid gap-12 pt-12 lg:min-h-[min(860px,calc(100svh-var(--header)))] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8 lg:pt-20">
        <div className="lg:pb-72">
          <h1 className="hero-title text-forest-900">Know the trail before you walk it.</h1>
          <p className="lead mt-6 text-ink-soft">
            Hidden Trails is a trekking app for Bhutan. Read the climb on 76 treks, follow the route
            on a live map, and earn a stamp for every one you finish.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button asChild>
              <Link href="#download">Coming soon to iPhone and Android</Link>
            </Button>
            <Button asChild variant="link" size="inline">
              <Link href="#trails">
                See the app <ArrowDown />
              </Link>
            </Button>
          </div>
        </div>
        <div className="relative mx-auto -mb-28 flex w-full max-w-[560px] justify-center self-end lg:-mb-20">
          <Phone
            label="The app’s Druk Path page: 53.47 km, 3,389 m of climbing, 6 days, with an elevation profile peaking at 4,209 m and a Start Hike button."
            className="relative z-10 [--s:0.72] sm:[--s:0.82] lg:mr-auto"
          >
            <TrailDetail trek={DRUK} eager />
          </Phone>
          <Phone
            label="The app during a hike: the route on a map, the next waypoint 0.6 km ahead, and distance, altitude and pace."
            className="absolute! top-24 right-0 hidden [--s:0.74] sm:block"
          >
            <LiveScreen />
          </Phone>
        </div>
      </div>
    </section>
  );
}
