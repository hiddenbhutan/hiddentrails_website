import Image from "next/image";

import { species, type Species } from "@/data/species";
import { cn } from "@/lib/utils";

function Plate({ s, className, sizes, ratio }: { s: Species; className?: string; sizes: string; ratio: string }) {
  return (
    <figure className={className}>
      <div className={cn("relative overflow-hidden bg-sand", ratio)}>
        <Image src={s.photo} alt={s.name} fill sizes={sizes} placeholder="blur" className="object-cover" />
      </div>
      <figcaption className="mt-4">
        <span className="block text-xl font-extrabold tracking-tight text-forest-900">{s.name}</span>
        <span className="block text-ink-mute italic">{s.latin}</span>
        <span className="mt-2 block text-ink-soft">{s.note}</span>
        <span className="mt-1 block font-semibold text-ember">
          {s.status}
          <span className="font-normal text-ink-soft"> · {s.months}</span>
        </span>
      </figcaption>
    </figure>
  );
}

const THIRD = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export function Nature() {
  return (
    <section id="nature" className="band bg-paper">
      <div className="page grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5 lg:self-center lg:pr-6">
          <h2 className="title text-forest-900">Know who else uses the path.</h2>
          <p className="lead mt-5 text-ink-soft">
            Each trek lists the birds, animals and plants recorded near it, with the months to look
            for them. Open one to read how it looks and sounds, where it lives, and the folklore
            around it.
          </p>
          <p className="lead mt-4 text-ink-soft">
            Where an animal could be dangerous, the app says so on the trek’s page. Seen something
            yourself? Log the sighting without leaving your hike.
          </p>
        </div>
        <Plate s={species.monal} ratio="aspect-square" sizes="(min-width: 1024px) 58vw, 100vw" className="sm:col-span-2 lg:col-span-7" />
        <Plate s={species.crane} ratio="aspect-[4/5]" sizes={THIRD} className="lg:col-span-4" />
        <Plate s={species.redPanda} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw" className="lg:col-span-8" />
        <Plate s={species.ibisbill} ratio="aspect-[3/2]" sizes={THIRD} className="lg:col-span-5" />
        <Plate s={species.heron} ratio="aspect-[4/5] lg:aspect-square" sizes={THIRD} className="lg:col-span-4" />
        <Plate s={species.raven} ratio="aspect-[4/5]" sizes={THIRD} className="lg:col-span-3" />
      </div>
    </section>
  );
}
