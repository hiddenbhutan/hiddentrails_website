"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

import { HikeCompleteScreen } from "@/components/app/hike-complete";
import { Phone } from "@/components/app/parts";
import { LiveScreen, LookScreen, RouteMapScreen, SosScreen } from "@/components/app/screens";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Look over the route",
    text: "Open the map before you go and see the whole line, with everything along it pinned where it stands.",
    details: [
      "Camps, lakes, passes, drinking water, bridges, viewpoints and heritage sites",
      "Tap a marker for its name, height and what you can see from there",
      "Switch between the standard map and satellite",
    ],
    label: "The route map for Druk Path, with markers for camps, lakes, viewpoints and heritage sites.",
    Screen: RouteMapScreen,
  },
  {
    title: "Follow it on the day",
    text: "Start the hike and your position moves along the line, with the next waypoint and how far it is at the top.",
    details: [
      "Distance, altitude, climb, pace and time to the summit as you walk",
      "A warning if you stray more than 100 m from the trail",
      "Keeps tracking in the background, and picks up again if the app closes",
      "Pause when you stop, or turn on eco mode to save battery",
    ],
    label: "Live navigation, 23.3 km along, with Janye Tsho 0.6 km ahead.",
    Screen: LiveScreen,
  },
  {
    title: "Put a name to the peak",
    text: "At a viewpoint, hold up your phone. The compass turns with you and says when the mountain is straight ahead.",
    details: [
      "Each peak’s height, distance and direction",
      "Whether sunrise or sunset lights it best, and in which months",
      "Dzongs and heritage sites in view, as well as mountains",
    ],
    label: "The compass screen: Jomolhari is ahead, 7,326 m, 39 km north-west.",
    Screen: LookScreen,
  },
  {
    title: "Get help in one tap",
    text: "The siren button stays on screen for the whole hike. It opens the numbers you need, ready to call.",
    details: [
      "Bhutan’s police (113), fire and rescue (110) and ambulance (112)",
      "The emergency contacts you saved in your profile",
      "Your last recorded position, to share once you have signal",
    ],
    label: "The emergency screen, listing police 113, fire and rescue 110 and ambulance 112.",
    Screen: SosScreen,
  },
  {
    title: "Finish, and keep the record",
    text: "End the hike and its stamp goes into your Passport, along with any badges you earned on the way.",
    details: [
      "Your distance, time, highest point and average pace",
      "Rate the trail and report its condition for the next hiker",
      "Share the hike as a picture, or write a post about it",
    ],
    label: "The finish screen for Druk Path, with the new stamp and the hike’s distance, time, peak elevation and pace.",
    Screen: HikeCompleteScreen,
  },
];

export function Walkthrough() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const li of list.current?.children ?? []) observer.observe(li);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hike" className="bg-forest-800 text-white">
      <div className="page band">
        <h2 className="title max-w-[14ch]">Then it walks with you.</h2>
        <p className="lead mt-5 text-white/85">
          Once you set off, the app follows your GPS position along the trek, whether it’s an
          afternoon climb or six days over the passes. Here is one hike on Druk Path, from the night
          before to the stamp at the end.
        </p>
        <div className="mt-12 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
          <ol ref={list} className="space-y-20 lg:space-y-0">
            {STEPS.map(({ title, text, details, label, Screen }, i) => (
              <li
                key={title}
                data-step={i}
                className={cn(
                  "transition-opacity duration-300 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center",
                  i !== active && "lg:opacity-75",
                )}
              >
                <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h3>
                <p className="lead mt-4 text-white/85">{text}</p>
                <ul className="mt-6 max-w-[34em] space-y-3">
                  {details.map((d) => (
                    <li key={d} className="flex gap-3">
                      <Check className="mt-1 size-5 shrink-0 text-coral" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
                <Phone label={label} className="mx-auto mt-8 [--s:0.74] lg:hidden">
                  <Screen />
                </Phone>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-[calc(var(--header)+(100vh-var(--header)-726px)/2)]">
              <Phone label={STEPS[active].label} className="[--s:0.84]">
                {STEPS.map(({ title, Screen }, i) => (
                  <div
                    key={title}
                    className={cn("absolute inset-0 transition-opacity duration-300", i === active ? "opacity-100" : "opacity-0")}
                  >
                    <Screen />
                  </div>
                ))}
              </Phone>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
