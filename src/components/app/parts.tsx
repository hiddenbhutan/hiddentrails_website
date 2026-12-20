import { ArrowLeft, BatteryFull, Signal, Wifi, type LucideIcon } from "lucide-react";

import { drukPath } from "@/data";
import { profilePaths, type Point } from "@/lib/profile";
import { cn } from "@/lib/utils";

/** A phone showing one app screen. The screen is a picture to assistive tech, described by `label`. */
export function Phone({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className={cn("phone", className)}>
      <div className="phone-clip" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export function Screen({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("phone-screen overflow-hidden", className)}>
      {children}
      <div className="absolute inset-x-0 top-0 z-30 flex h-[47px] items-center justify-between px-8 text-[15px] font-semibold">
        <span>7:42</span>
        <span className="flex items-center gap-1.5">
          <Signal size={16} /> <Wifi size={16} /> <BatteryFull size={20} />
        </span>
      </div>
    </div>
  );
}

export function TopBar({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-[103px] items-center gap-3 border-b border-ink/8 bg-[#f4fbf4]/95 px-4 pt-[47px]">
      <ArrowLeft size={20} />
      <span className="a-h3 flex-1 truncate">{title}</span>
      {children}
    </div>
  );
}

export function RoundButton({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn("grid size-8 place-items-center rounded-full bg-panel text-forest-800", className)}>
      <Icon size={17} />
    </span>
  );
}

export function AppButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "a-label-lg flex h-[46px] items-center justify-center gap-2 rounded-xl bg-forest-800 text-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ElevationChart({
  points,
  summit,
  height = 72,
  at,
}: {
  points: Point[];
  summit: number;
  height?: number;
  at?: number;
}) {
  const w = 320;
  const { line, area } = profilePaths(points, w, height, 22, 4);
  const peak = points.reduce((a, b) => (b[1] > a[1] ? b : a));
  const end = points[points.length - 1][0];
  const left = Math.min(84, Math.max(14, (peak[0] / end) * 100));
  return (
    <div className="relative mt-2" style={{ height }}>
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="size-full">
        <path d={area} fill="#1b4332" opacity="0.16" />
        <path d={line} fill="none" stroke="#1b4332" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        {at !== undefined && (
          <line
            x1={at * w}
            x2={at * w}
            y1="14"
            y2={height}
            stroke="#a33d23"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      <span
        className="absolute top-0 -translate-x-1/2 rounded-sm bg-amber px-1.5 py-px text-[10px] font-bold whitespace-nowrap text-ink"
        style={{ left: `${left}%` }}
      >
        Peak {summit.toLocaleString("en")}m
      </span>
    </div>
  );
}

/* Contour lines, from the app's TopoBackground. */
const CONTOURS = [
  [40, 10, 0], [95, 16, 0.6], [145, 9, 1.3], [210, 20, 0.3], [290, 13, 1.8], [370, 22, 0.9],
  [455, 11, 2.2], [540, 17, 0.4], [620, 24, 1.5], [700, 14, 2.6], [780, 19, 0.8], [850, 12, 1.9],
].flatMap(([y, a, p]) => [[y, a * 2.2, p], [y + 22, a * 2, p + 0.25]]);

const contour = ([y, a, p]: number[]) =>
  Array.from({ length: 27 }, (_, i) => {
    const t = i / 26;
    const yy = y + a * Math.sin(t * Math.PI * 2 + p) + a * 0.5 * Math.sin(t * Math.PI * 5 + p * 2);
    return `${i ? "L" : "M"}${(t * 400).toFixed(0)} ${yy.toFixed(1)}`;
  }).join("");

/** Druk Path's recorded route over contour lines. `fit` is x, y and scale on the 390 x 844 screen. */
export function RouteMap({
  fit = [42, 190, 0.3],
  children,
}: {
  fit?: [number, number, number];
  children?: React.ReactNode;
}) {
  const [x, y, k] = fit;
  const d = drukPath.line
    .map(([px, py], i) => `${i ? "L" : "M"}${(x + px * k).toFixed(1)} ${(y + py * k).toFixed(1)}`)
    .join("");
  return (
    <svg viewBox="0 0 390 844" className="absolute inset-0 size-full">
      <rect width="390" height="844" fill="#dfeadf" />
      <g fill="none" stroke="#3f6653" strokeOpacity="0.2">
        {CONTOURS.map((c) => (
          <path key={c[0]} d={contour(c)} />
        ))}
      </g>
      <path d={d} fill="none" stroke="#fff" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#a33d23" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {children}
    </svg>
  );
}
