import type { Category, Channel, CampaignStatus } from "@/types/campaign";

export const seasonBoundaries = {
  start: "2026-08-01",
  end: "2027-05-23",
} as const;

export const categoryConfig: Record<
  Category,
  {
    uiLabel: string;
    description: string;
    colorClass: string;
    badgeClass: string;
  }
> = {
  high_priority: {
    uiLabel: "High priority",
    description: "Toplaag met tentpole events. Deze campagnes overschrijven andere lagen.",
    colorClass: "bg-red-600",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
  seasonal: {
    uiLabel: "Seasonal",
    description: "Middenlaag met seizoenscampagnes die gepland lopen over meerdere maanden.",
    colorClass: "bg-zinc-900",
    badgeClass: "bg-zinc-100 text-zinc-800 border-zinc-200",
  },
  fallback: {
    uiLabel: "Fallback",
    description: "Basiscampagne die altijd actief is tenzij een hogere laag dit overschrijft.",
    colorClass: "bg-zinc-400",
    badgeClass: "bg-zinc-100 text-zinc-600 border-zinc-200",
  },
};

export const channelConfig: Record<Channel, string> = {
  ajax_radio: "Ajax Radio",
  podcast_pre_roll: "Podcast pre-roll",
  shop_audio: "Shop audio",
  external_talpa: "Extern (Talpa)",
};

export const statusConfig: Record<CampaignStatus, string> = {
  active: "Actief",
  planned: "Gepland",
  in_production: "In productie",
};
