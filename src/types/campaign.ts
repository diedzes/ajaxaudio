export const categoryValues = ["high_priority", "seasonal", "fallback"] as const;
export type Category = (typeof categoryValues)[number];

export const channelValues = [
  "ajax_radio",
  "podcast_pre_roll",
  "shop_audio",
  "external_talpa",
] as const;
export type Channel = (typeof channelValues)[number];

export const statusValues = ["active", "planned", "in_production"] as const;
export type CampaignStatus = (typeof statusValues)[number];

export interface CampaignMetrics {
  reach: string;
  estimatedListeners: string;
  cpm: string;
  progressPercentage: number;
}

export interface Campaign {
  id: string;
  name: string;
  category: Category;
  startDate: string;
  endDate: string;
  channels: Channel[];
  status: CampaignStatus;
  brief: string;
  objective: string;
  requestedBy: string;
  report: CampaignMetrics;
}
