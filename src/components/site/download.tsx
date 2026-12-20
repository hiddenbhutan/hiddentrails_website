import Image from "next/image";

import waterfall from "@/assets/art/discovery.jpg";

export function Download() {
  return (
    <section id="download" className="bg-forest-900 text-white">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center py-[var(--band)] pr-[var(--gutter)] pl-[max(var(--gutter),calc((100vw-var(--page))/2))]">
          <h2 className="title max-w-[11ch]">Coming soon to your phone.</h2>
          <p className="lead mt-5 max-w-[28em] text-white/80">
            We are finishing Hidden Trails for iPhone and Android. Download links will appear here on
            the day it opens.
          </p>
          <ul className="mt-9 flex flex-wrap gap-3">
            {["App Store", "Google Play"].map((store) => (
              <li key={store} className="min-w-44 rounded-[var(--radius-md)] border border-white/35 px-5 py-3">
                <span className="block text-sm text-white/75">Coming soon</span>
                <span className="block text-lg font-bold">{store}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-[420px] lg:h-auto lg:min-h-[640px]">
          <Image
            src={waterfall}
            alt="Illustration of a waterfall between two cliffside monasteries, with prayer flags strung across the valley"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
      </div>
    </section>
  );
}
