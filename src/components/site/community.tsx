import { Phone } from "@/components/app/parts";
import { GroupHikesScreen, TrailUpdateScreen } from "@/components/app/screens";

const POINTS = [
  ["Host a hike", "Choose the trail, pace, meeting point and how many can come. Others join from the app, and you see who is going."],
  ["Tell the next group", "Report the trail’s condition and how busy it is while you are still on it. The latest report shows on the trek’s page."],
  ["Share the day", "Post photos and notes, tag the trek, and like or comment on what other hikers share. Leave a review when you finish."],
];

export function Community() {
  return (
    <section id="community" className="band overflow-hidden bg-meadow">
      <div className="page grid items-center gap-16 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-24">
        <div className="order-2 flex justify-center gap-5 lg:order-1">
          <Phone
            label="The Group Hikes screen, with an example hike to Lungchutse: one of six places taken, five left."
            className="[--s:0.74]"
          >
            <GroupHikesScreen />
          </Phone>
          <Phone
            label="Logging a trail update: condition set to Good, crowd level set to Light."
            className="mt-20 hidden [--s:0.74] sm:block lg:hidden xl:block"
          >
            <TrailUpdateScreen />
          </Phone>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="title text-forest-900">Go together, or leave word for whoever’s next.</h2>
          <dl className="mt-10 space-y-7">
            {POINTS.map(([title, text]) => (
              <div key={title}>
                <dt className="text-xl font-extrabold tracking-tight text-forest-900">{title}</dt>
                <dd className="mt-1 max-w-[34em] text-ink-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
