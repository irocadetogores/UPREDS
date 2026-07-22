import { cn } from "@/lib/utils";

export type NetworkId = "INSTAGRAM" | "FACEBOOK" | "X" | "LINKEDIN" | "TIKTOK" | "YOUTUBE";

export const NETWORK_LABELS: Record<NetworkId, string> = {
  INSTAGRAM: "Instagram",
  FACEBOOK: "Facebook",
  X: "X (Twitter)",
  LINKEDIN: "LinkedIn",
  TIKTOK: "TikTok",
  YOUTUBE: "YouTube",
};

const NETWORK_COLORS: Record<NetworkId, string> = {
  INSTAGRAM: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  FACEBOOK: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  X: "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100",
  LINKEDIN: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  TIKTOK: "bg-neutral-200 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-100",
  YOUTUBE: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const NETWORK_INITIAL: Record<NetworkId, string> = {
  INSTAGRAM: "IG",
  FACEBOOK: "FB",
  X: "X",
  LINKEDIN: "IN",
  TIKTOK: "TT",
  YOUTUBE: "YT",
};

export function NetworkBadge({ network, className }: { network: NetworkId; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        NETWORK_COLORS[network],
        className
      )}
    >
      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/60 text-[9px] font-bold dark:bg-black/20">
        {NETWORK_INITIAL[network]}
      </span>
      {NETWORK_LABELS[network]}
    </span>
  );
}
