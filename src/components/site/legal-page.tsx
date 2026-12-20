import { LEGAL_DATE, LEGAL_DRAFT, type LegalSection } from "@/lib/legal";

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="page band max-w-[820px]">
      <h1 className="title text-forest-900">{title}</h1>
      <p className="mt-4 text-ink-soft">Last updated: {LEGAL_DATE}</p>
      {LEGAL_DRAFT && (
        <p className="mt-6 border-l-4 border-ember bg-panel px-5 py-4 font-semibold">
          This is a draft for review. It is not in force yet.
        </p>
      )}
      <p className="lead mt-6 text-ink-soft">{intro}</p>
      <nav aria-label="On this page" className="mt-10 border-y border-line py-5">
        <ul className="gap-x-10 sm:columns-2">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="inline-block py-1.5 font-semibold text-forest-800 underline-offset-4 hover:text-ember hover:underline"
              >
                {s.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
          <h2 className="text-2xl font-bold text-forest-900">{s.heading}</h2>
          {s.body.map((b, i) =>
            typeof b === "string" ? (
              <p key={i} className="mt-4 leading-relaxed">
                {b}
              </p>
            ) : (
              <ul key={i} className="mt-4 list-disc space-y-2.5 pl-6 leading-relaxed marker:text-ember">
                {b.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}
    </div>
  );
}
