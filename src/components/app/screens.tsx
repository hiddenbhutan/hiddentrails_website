import Image, { type StaticImageData } from "next/image";
import {
  BadgeCheck, Battery, Binoculars, Bookmark, CalendarDays, Castle, CheckCircle, ChevronDown, ChevronRight,
  Compass, CornerUpRight, Flag, Gauge, Landmark, Layers, LocateFixed, Map as MapIcon, MapPin,
  MapPinned, MapPinPlus, Mountain, Navigation, Pause, Phone as PhoneIcon, PlusCircle, Radio, Route, Ruler,
  Share2, Siren, Tent, Timer, TrendingUp, Clock, User, Users, WavesHorizontal, X, type LucideIcon,
} from "lucide-react";

import discovery from "@/assets/art/discovery.jpg";
import findTrail from "@/assets/art/find-trail.jpg";
import hills from "@/assets/art/login-light.jpg";
import { DRUK, drukPath, type Trek } from "@/data";
import { cn } from "@/lib/utils";

import { AppButton, ElevationChart, RoundButton, RouteMap, Screen, TopBar } from "./parts";

/* Trek detail (TrailDetailScreen) */

const HEROES: [StaticImageData, string][] = [
  [findTrail, "50% 34%"],
  [discovery, "50% 30%"],
  [hills, "50% 46%"],
];

export function TrailDetail({ trek, art = 0, eager }: { trek: Trek; art?: number; eager?: boolean }) {
  const [src, position] = HEROES[art % HEROES.length];
  const metrics: [LucideIcon, string, string][] = [
    [Route, String(trek.km), "km distance"],
    [TrendingUp, `+${trek.gain}`, "m elevation"],
    [Clock, trek.time, "duration"],
  ];
  const tiles = [
    trek.heritage > 0 && ([Landmark, "Heritage & culture", `${trek.heritage} sites`] as const),
    trek.peaks > 0 && ([Binoculars, "What you'll see", `${trek.peaks} snow peaks`] as const),
    ([Flag, "Best season", trek.season ?? "All year"] as const),
  ].filter((t) => t !== false);
  return (
    <Screen>
      <TopBar title={trek.name}>
        <RoundButton icon={Bookmark} />
        <RoundButton icon={Share2} />
      </TopBar>
      <div className="pt-[103px]">
        <div className="relative h-[210px]">
          <Image
            src={src}
            alt=""
            fill
            sizes="384px"
            loading={eager ? "eager" : "lazy"}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </div>
        <div className="space-y-3 px-4 pt-3">
          <div className="flex items-center justify-between">
            <span className="a-label text-ink-soft">{trek.tags.filter((t) => t !== trek.difficulty).join(" · ")}</span>
            <span className="a-label rounded-full bg-sand px-2 py-0.5 text-ink-soft">{trek.difficulty}</span>
          </div>
          <div className="a-shadow flex gap-1 rounded-2xl bg-panel p-2">
            {metrics.map(([Icon, value, label]) => (
              <div key={label} className="flex flex-1 flex-col items-center gap-0.5 rounded-xl bg-white py-2">
                <Icon size={18} className="text-forest-800" />
                <span className="a-h3 mt-0.5 font-bold whitespace-nowrap">{value}</span>
                <span className="a-label-sm whitespace-nowrap text-ink-mute uppercase">{label}</span>
              </div>
            ))}
          </div>
          <div className="a-shadow rounded-2xl bg-panel p-4 pb-3">
            <div className="flex items-center gap-1">
              <TrendingUp size={18} className="text-forest-800" />
              <span className="a-h3 flex-1 font-bold">Elevation Profile</span>
              <ChevronRight size={16} className="text-ink-mute" />
            </div>
            <ElevationChart points={trek.profile} summit={trek.summit} height={84} />
          </div>
          <p className="a-label-sm pt-1 text-ink-soft uppercase">Discover along the route</p>
          <div className="flex gap-2">
            {tiles.map(([Icon, title, meta]) => (
              <div key={title} className="a-shadow w-[168px] shrink-0 space-y-1 rounded-2xl bg-panel p-4">
                <span className="mb-1 grid size-9 place-items-center rounded-full bg-forest-800/10 text-forest-800">
                  <Icon size={20} />
                </span>
                <p className="a-label-lg truncate font-bold">{title}</p>
                <p className="a-label-sm truncate text-forest-800">{meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-[#f4fbf4]/95 px-4 pt-3 pb-7 shadow-[0_-4px_16px_rgb(0_0_0/0.06)]">
        <span className="grid size-[52px] place-items-center rounded-xl bg-[#dde4dd] text-forest-900">
          <MapIcon size={20} />
        </span>
        <AppButton className="h-[52px] flex-1">
          <Navigation size={18} className="text-mist" /> Start Hike
        </AppButton>
      </div>
    </Screen>
  );
}

/* Route map (TrailMapScreen) */

const MARKER: Record<string, [LucideIcon, string, string]> = {
  campsite: [Tent, "#274e45", "#fff"],
  lake: [WavesHorizontal, "#274e45", "#fff"],
  pass: [Mountain, "#274e45", "#fff"],
  viewpoint: [Binoculars, "#1b4332", "#ff8162"],
  goenpa: [Castle, "#a33d23", "#b8860b"],
  sacred_cave: [Castle, "#a33d23", "#b8860b"],
};

function Markers({ fit: [x, y, k], size = 14 }: { fit: [number, number, number]; size?: number }) {
  return drukPath.stops
    .filter((s) => MARKER[s.type])
    .map((s) => {
      const [Icon, fill, ring] = MARKER[s.type];
      const [cx, cy] = [x + s.xy[0] * k, y + s.xy[1] * k];
      return (
        <g key={s.name}>
          <circle cx={cx} cy={cy} r={size} fill={fill} stroke={ring} strokeWidth="2" />
          <Icon x={cx - size / 2} y={cy - size / 2} width={size} height={size} color="#fff" />
        </g>
      );
    });
}

const WIDE: [number, number, number] = [32, 190, 0.315];

export function RouteMapScreen() {
  return (
    <Screen>
      <RouteMap fit={WIDE}>
        <Markers fit={WIDE} />
      </RouteMap>
      <TopBar title="Druk Path" />
      <MapTools top={119} />
      <div className="a-shadow-md absolute top-[575px] left-6 w-[230px] rounded-xl bg-white p-3">
        <p className="a-label-sm text-ember">HERITAGE SITE</p>
        <p className="a-label mt-0.5">Phajoding Complex</p>
        <p className="a-small mt-0.5 text-ink-mute">3,629m elevation</p>
      </div>
      <div className="a-label-sm a-shadow-md absolute inset-x-6 bottom-9 flex justify-around rounded-xl bg-white py-2.5">
        {[["Route", "#a33d23"], ["Along the way", "#274e45"], ["Heritage", "#b8860b"]].map(([l, c]) => (
          <span key={l} className="flex items-center gap-1.5">
            <i className="size-2 rounded-full" style={{ background: c }} />
            {l}
          </span>
        ))}
      </div>
    </Screen>
  );
}

function MapTools({ top }: { top: number }) {
  return (
    <div className="absolute right-4 z-10 space-y-1.5" style={{ top }}>
      <RoundButton icon={LocateFixed} className="a-shadow-md size-10 bg-white text-ink" />
      <RoundButton icon={Layers} className="a-shadow-md size-10 bg-white text-ink" />
      <RoundButton icon={Compass} className="a-shadow-md size-10 bg-forest-800 text-white" />
    </div>
  );
}

/* "Look for it" compass (LookDirectionSheet) */

function BottomSheet({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="absolute inset-0 z-20 bg-[#07140d]/45" />
      <div className="absolute inset-x-0 bottom-0 z-30 rounded-t-3xl bg-[#f4fbf4] px-5 pt-5 pb-9">{children}</div>
    </>
  );
}

const DIAL = 130;
const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [+(DIAL + r * Math.sin(a)).toFixed(1), +(DIAL - r * Math.cos(a)).toFixed(1)];
};

export function LookScreen() {
  const target = 315; // Jomolhari lies to the north-west of this viewpoint
  const [a, b] = [polar(108, target - 22.5), polar(108, target + 22.5)];
  return (
    <Screen>
      <RouteMap fit={WIDE} />
      <TopBar title="Druk Path" />
      <BottomSheet>
        <div className="flex items-center gap-2">
          <Compass size={18} className="text-forest-800" />
          <div className="flex-1">
            <p className="a-h3">Look for it</p>
            <p className="a-small text-ink-mute">From Goulung Ghan viewpoint on Druk Path</p>
          </div>
          <X size={20} />
        </div>
        <div className="a-label-sm mt-4 flex gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-forest-800 px-3 py-2 text-white">
            <Mountain size={12} /> Jomolhari
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-2">
            <Mountain size={12} className="text-forest-800" /> Goulung Ghan
          </span>
        </div>
        <svg viewBox="0 0 260 260" className="mx-auto mt-5 size-[260px]">
          <g transform={`rotate(${-target} ${DIAL} ${DIAL})`}>
            <circle cx={DIAL} cy={DIAL} r="124" fill="#fff" stroke="rgb(22 29 25 / 0.16)" strokeWidth="2" />
            <path
              d={`M${DIAL} ${DIAL}L${a[0]} ${a[1]}A108 108 0 0 1 ${b[0]} ${b[1]}Z`}
              fill="#2d6a4f24"
              stroke="#2d6a4f"
              strokeWidth="1.5"
            />
            {Array.from({ length: 24 }, (_, i) => i * 15).map((deg) => {
              const major = deg % 90 === 0;
              const [p, q] = [polar(124, deg), polar(major ? 112 : 118, deg)];
              return (
                <line key={deg} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={major ? "#161d19" : "#717973"} strokeWidth={major ? 2 : 1} />
              );
            })}
            {["N", "E", "S", "W"].map((l, i) => {
              const [x, y] = polar(98, i * 90);
              return (
                <text key={l} x={x} y={y + 6} transform={`rotate(${i * 90} ${x} ${y})`} textAnchor="middle" fontSize="16" fontWeight="700" fill={l === "N" ? "#a33d23" : "#161d19"}>
                  {l}
                </text>
              );
            })}
          </g>
          <path d="M120 4h20l-10 18z" fill="#2d6a4f" />
          <circle cx={DIAL} cy={DIAL} r="4" fill="#161d19" />
        </svg>
        <p className="a-h2 mt-5 text-center">Jomolhari is ahead</p>
        <p className="a-body mt-1 text-center text-ink-soft">Jomolhari · 7,326 m · 39 km NW</p>
        <p className="a-small mt-4 text-center text-ink-mute">Sunrise light · Oct–Apr</p>
      </BottomSheet>
    </Screen>
  );
}

/* Live navigation */

/** The hiker in the example, just short of Janye Tsho, centred in the visible map. */
const here = drukPath.line[94];
const CLOSE: [number, number, number] = [185 - here[0] * 0.8, 330 - here[1] * 0.8, 0.8];

export function LiveScreen() {
  const [x, y, k] = CLOSE;
  const [hx, hy] = [x + here[0] * k, y + here[1] * k];
  const peeks = [["Distance", "23.3", "/ 41.9 km"], ["Summit ETA", "1h 30m", "At current pace"]];
  return (
    <Screen>
      <RouteMap fit={CLOSE}>
        <Markers fit={CLOSE} size={16} />
        <circle cx={hx} cy={hy} r="26" fill="#2f6b57" opacity="0.22" />
        <circle cx={hx} cy={hy} r="10" fill="#2f6b57" stroke="#fff" strokeWidth="3.5" />
      </RouteMap>
      <div className="absolute inset-x-0 top-0 z-20 flex h-[103px] items-center gap-3 bg-[#f4fbf4]/95 px-4 pt-[47px]">
        <div className="flex-1">
          <p className="a-h3">Active Navigation</p>
          <p className="a-label-sm flex items-center gap-1.5 text-ink-soft">
            <i className="size-[7px] rounded-full bg-[#2d6a4f]" /> GPS lock • ±5m
          </p>
        </div>
        <RoundButton icon={Battery} className="text-ink-soft" />
        <RoundButton icon={Siren} className="size-[38px] bg-ember text-white" />
      </div>
      <div className="absolute inset-x-0 top-[103px] z-20 flex h-[68px] items-center gap-2.5 bg-forest-800 px-4">
        <span className="grid size-8 place-items-center rounded-lg bg-white/15 text-[#a5d0b9]">
          <CornerUpRight size={16} />
        </span>
        <div className="flex-1">
          <p className="a-label-sm text-[#a5d0b9]">UPCOMING WAYPOINT</p>
          <p className="a-h3 text-white">Janye Tsho</p>
        </div>
        <p className="text-leaf">
          <span className="a-stat">0.6</span> <span className="a-label">km</span>
        </p>
      </div>
      <MapTools top={183} />
      <div className="absolute inset-x-0 bottom-0 z-20 space-y-2 bg-[#f4fbf4]/95 px-4 pt-3 pb-8 shadow-[0_-4px_16px_rgb(0_0_0/0.06)]">
        <div className="a-shadow rounded-xl bg-white p-2">
          <ElevationChart points={drukPath.profile} summit={DRUK.summit} height={66} at={0.556} />
        </div>
        <div className="flex gap-2">
          {peeks.map(([l, v, s], i) => (
            <div key={l} className="a-shadow flex-1 rounded-xl bg-[#eef6ee] p-3">
              <p className="a-label-sm flex justify-between text-ink-soft uppercase">
                {l} {i ? <Timer size={14} className="text-ember" /> : <Ruler size={14} className="text-forest-800" />}
              </p>
              <p className="a-stat mt-1">{v}</p>
              <p className="a-small text-ink-soft">{s}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          {([[Mountain, "Altitude", "3,994"], [TrendingUp, "Gain", "+1,740"], [Gauge, "Pace", "18'20\""]] as const).map(([Icon, l, v]) => (
            <div key={l} className="a-shadow flex-1 rounded-xl bg-[#eef6ee] p-2.5">
              <p className="a-label-sm flex items-center gap-1 text-ink-soft uppercase">
                <Icon size={11} /> {l}
              </p>
              <p className="a-h3 mt-1 font-bold">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand">
            <i className="block h-full w-[56%] rounded-full bg-forest-800" />
          </span>
          <span className="a-label-sm text-ink-soft">56%</span>
          <ChevronDown size={16} className="text-ink-soft" />
        </div>
        <div className="a-label flex gap-2">
          <span className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-sand font-bold">
            <Pause size={15} /> Pause
          </span>
          <span className="grid size-11 place-items-center rounded-xl bg-sand text-forest-800">
            <MapPinPlus size={17} />
          </span>
          <span className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest-800 text-white">
            <BadgeCheck size={15} className="text-leaf" /> Finish
          </span>
        </div>
      </div>
    </Screen>
  );
}

/* Emergency SOS */

export function SosScreen() {
  return (
    <Screen>
      <RouteMap fit={CLOSE} />
      <BottomSheet>
        <div className="flex items-center justify-between">
          <p className="a-h2">Emergency SOS</p>
          <X size={20} />
        </div>
        <AppButton className="mt-4 bg-danger">Send SOS Alert</AppButton>
        <p className="a-label-sm mt-5 text-ink-mute">NATIONAL EMERGENCY NUMBERS</p>
        {[
          ["Police", "Accidents, crime, general emergencies", "113"],
          ["Fire & Rescue", "Fire and rescue services", "110"],
          ["Ambulance", "Medical emergencies", "112"],
        ].map(([name, text, number]) => (
          <div key={number} className="flex items-center gap-2 border-b border-ink/8 py-2.5">
            <RoundButton icon={Siren} className="bg-sand text-danger" />
            <div className="flex-1">
              <p className="a-label-lg">{name}</p>
              <p className="a-small text-ink-mute">{text}</p>
            </div>
            <span className="a-h3 text-danger">{number}</span>
            <PhoneIcon size={18} className="text-danger" />
          </div>
        ))}
        <p className="a-label-sm mt-5 text-ink-mute">NO SIGNAL? SHARE YOUR LOCATION</p>
        <div className="mt-2 flex gap-2 rounded-xl bg-sand p-4">
          <MapPin size={18} className="text-ink-mute" />
          <div>
            <p className="a-small text-ink-soft">Last recorded 7:41 — 27.51024, 89.53110</p>
            <p className="a-label mt-1 text-forest-800">Share this location</p>
          </div>
        </div>
        <p className="a-label-sm mt-5 text-ink-mute">YOUR EMERGENCY CONTACTS</p>
        <div className="a-label mt-2 flex h-11 items-center justify-center rounded-xl border border-ink/16 text-forest-800">
          Add an emergency contact
        </div>
      </BottomSheet>
    </Screen>
  );
}

/* Trail update, logged mid-hike */

const Chips = ({ items, on }: { items: string[]; on: number }) => (
  <div className="a-label flex gap-2">
    {items.map((l, i) => (
      <span
        key={l}
        className={cn("flex-1 rounded-xl border py-2 text-center", i === on ? "border-ember bg-ember text-white" : "border-ink/10")}
      >
        {l}
      </span>
    ))}
  </div>
);

export function TrailUpdateScreen() {
  return (
    <Screen>
      <RouteMap fit={CLOSE} />
      <BottomSheet>
        <div className="mb-5 flex items-center justify-between">
          <p className="a-h2">Log to this hike</p>
          <X size={20} />
        </div>
        <Chips items={["Bird", "Wildlife", "Plant", "Update"]} on={3} />
        <p className="a-label-sm mt-5 mb-2 text-ink-mute">Trail condition</p>
        <Chips items={["Excellent", "Good", "Fair", "Poor"]} on={1} />
        <p className="a-label-sm mt-5 mb-2 text-ink-mute">Crowd level</p>
        <Chips items={["Empty", "Light", "Moderate", "Busy"]} on={1} />
        <p className="a-label mt-5 mb-2">Notes (optional)</p>
        <div className="a-body rounded-xl bg-sand px-4 py-3 text-ink-mute">Anything hikers behind you should know</div>
        <AppButton className="mt-5">Log trail update</AppButton>
      </BottomSheet>
    </Screen>
  );
}

/* Group hikes */

const TABS: [LucideIcon, string][] = [
  [Mountain, "Home"], [MapIcon, "Trails"], [Users, "Community"], [Tent, "Hikes"], [User, "Profile"],
];

export function GroupHikesScreen() {
  return (
    <Screen>
      <div className="px-6 pt-[59px]">
        <p className="a-h1">Group Hikes</p>
        <p className="a-label-sm mt-3 flex items-center gap-2 rounded-xl bg-forest-800/10 px-3 py-2.5 text-forest-800">
          <Radio size={13} className="shrink-0" /> Every hike here is hosted by a fellow trekker in this community
        </p>
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-forest-800 p-4 text-white">
          <PlusCircle size={22} />
          <div>
            <p className="a-label-lg">Host / Organise a Trek</p>
            <p className="a-small text-white/75">Set your pace, capacity &amp; meeting point</p>
          </div>
        </div>
        <div className="a-label-sm mt-4 flex gap-2 whitespace-nowrap">
          <span className="rounded-full bg-forest-800 px-3 py-2 text-white">All Hikes</span>
          <span className="rounded-full border border-ink/12 bg-white px-3 py-2">Beginner-Friendly</span>
          <span className="rounded-full border border-ink/12 bg-white px-3 py-2">Fast &amp; Fitness</span>
        </div>
        <p className="a-h3 mt-5 flex items-center gap-1.5">
          <CalendarDays size={18} className="text-ember" /> Upcoming Group Treks
        </p>
        <div className="a-shadow-md mt-3 overflow-hidden rounded-2xl bg-white">
          <div className="relative h-[168px]">
            <Image src={discovery} alt="" fill sizes="384px" className="object-cover" style={{ objectPosition: "50% 28%" }} />
            <span className="absolute inset-0 bg-[#07140d]/40" />
            <span className="a-label-sm absolute top-2 right-2 flex items-center gap-1 rounded-full bg-[#d8ebdf] px-2 py-1 text-[#2d6a4f]">
              <CheckCircle size={12} /> Hosting
            </span>
            <div className="absolute bottom-3 left-4 text-white">
              <p className="a-label-sm opacity-90">Sat, 9 Jan · 07:00</p>
              <p className="a-h3">Ridge walk to Lungchutse</p>
            </div>
          </div>
          <div className="space-y-2.5 p-4">
            <span className="a-label-sm inline-flex items-center gap-1 rounded-full bg-ember/14 px-2 py-1 text-ember">
              <MapPinned size={12} /> On: Lungchutse
            </span>
            <p className="a-small flex items-center gap-1.5 text-ink-soft">
              <MapPin size={13} /> Dochula, by the chortens
            </p>
            <div className="flex gap-2 text-center">
              {[["1/6", "POD SIZE"], ["5", "SPOTS LEFT"]].map(([v, l]) => (
                <div key={l} className="flex-1 rounded-xl bg-panel py-2.5">
                  <p className="a-h3">{v}</p>
                  <p className="a-label-sm text-ink-mute">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-4 flex h-[68px] items-center justify-around rounded-[28px] bg-white/95 shadow-[0_8px_20px_rgb(7_20_13/0.18)]">
        {TABS.map(([Icon, l]) => (
          <span key={l} className={cn("a-label-sm flex flex-col items-center gap-1", l === "Hikes" ? "text-forest-800" : "text-ink-mute")}>
            <Icon size={22} /> {l}
          </span>
        ))}
      </div>
    </Screen>
  );
}
