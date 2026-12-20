import { PenLine, Share2, Star, Users, X } from "lucide-react";

import { DRUK, metres, stamps } from "@/data";

import { AppButton, Screen } from "./parts";

const stamp = stamps.find((s) => s.trailName === "Druk Path")!;

/** The finish screen (HikeCompleteScreen). Distance, time and pace are example figures. */
export function HikeCompleteScreen() {
  const stats = [
    ["41.9 km", "Distance"],
    ["12h 48m", "Time"],
    [`${metres(DRUK.summit)} m`, "Peak elevation"],
    ["18'20\" /km", "Avg pace"],
  ];
  return (
    <Screen className="text-white">
      <div className="flex h-[103px] items-center justify-between bg-forest-800 px-5 pt-[47px]">
        <X size={20} />
        <span className="a-label text-coral">HIKE COMPLETE</span>
        <Share2 size={18} />
      </div>
      <div className="px-6 text-center text-ink">
        <div
          className="mx-auto mt-7 grid size-[148px] -rotate-3 place-items-center rounded-lg border-2 bg-[#f4fbf4] p-1"
          style={{ color: stamp.inkColor }}
        >
          <div className="flex size-full flex-col items-center justify-center gap-1 rounded border border-current/60 font-serif">
            <b className="text-[18px] leading-6">DRUK PATH</b>
            <i className="h-px w-3/5 bg-current/50" />
            <span className="text-[12px] tracking-wide">PARO · THIMPHU</span>
            <b className="text-[17px] tracking-wider">{metres(DRUK.summit)} m</b>
          </div>
        </div>
        <p className="a-small mt-5 text-ink-mute">“{stamp.title}” added to your passport</p>
        <p className="a-small mt-2 text-ink-soft">{stamp.story}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-xl bg-panel py-3">
              <p className="a-h2 text-forest-800">{value}</p>
              <p className="a-label-sm text-ink-mute">{label}</p>
            </div>
          ))}
        </div>
        <div className="a-label-lg mt-4 flex h-11 items-center justify-center gap-2 rounded-xl border border-forest-800/30 text-forest-800">
          <Star size={16} /> Rate This Trail
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 space-y-2 px-6 pb-8 text-ink">
        <AppButton>View my passport</AppButton>
        <AppButton className="bg-coral text-forest-900">Share this hike</AppButton>
        <p className="a-label flex items-center justify-center gap-1.5 pt-2 text-ink-mute">
          <PenLine size={14} /> Write about this hike
        </p>
        <p className="a-label flex items-center justify-center gap-1.5 pt-1 text-ink-mute">
          <Users size={14} /> Host a group hike on this trail
        </p>
      </div>
    </Screen>
  );
}
