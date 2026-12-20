"use client";

import { useEffect, useRef, useState } from "react";

import { Phone } from "@/components/app/parts";
import { LiveScreen, LookScreen, RouteMapScreen, SosScreen } from "@/components/app/screens";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Look over the route",
    text: "Open the map before you go. Camps, lakes, passes, viewpoints and heritage sites are pinned where they stand, and you can switch to satellite.",
    label: "The route map for Druk Path, with markers for camps, lakes, viewpoints and heritage sites.",
    Screen: RouteMapScreen,
  },
  {
    title: "Follow it on the day",
    text: "Start the hike and your position moves along the line. You see the next waypoint, distance, altitude, climb and pace. Stray from the trail and the app tells you. Eco mode slows GPS to save battery.",
    label: "Live navigation, 23.3 km along, with Janye Tsho 0.6 km ahead.",
    Screen: LiveScreen,
  },
  {
    title: "Put a name to the peak",
    text: "At a viewpoint, hold up your phone. The compass turns with you and says when the mountain is straight ahead, with its height, distance and best light.",
    label: "The compass screen: Jomolhari is ahead, 7,326 m, 39 km north-west.",
    Screen: LookScreen,
  },
  {
    title: "Get help in one tap",
    text: "The siren button opens Bhutan’s police, fire and ambulance numbers and your own emergency contacts, ready to call. Your last GPS position is there to share once you have signal.",
    label: "The emergency screen, listing police 113, fire and rescue 110 and ambulance 112.",
    Screen: SosScreen,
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
        <div className="mt-12 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
          <ol ref={list} className="space-y-20 lg:space-y-0">
            {STEPS.map(({ title, text, label, Screen }, i) => (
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
