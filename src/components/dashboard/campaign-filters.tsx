import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categoryConfig, channelConfig } from "@/constants/campaigns";
import type { Category, Channel } from "@/types/campaign";

interface CampaignFiltersProps {
  categoryFilter: Category | "all";
  channelFilter: Channel | "all";
  onCategoryChange: (value: Category | "all") => void;
  onChannelChange: (value: Channel | "all") => void;
}

export function CampaignFilters({
  categoryFilter,
  channelFilter,
  onCategoryChange,
  onChannelChange,
}: CampaignFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        value={categoryFilter}
        onValueChange={(value) => onCategoryChange(value as Category | "all")}
      >
        <SelectTrigger className="w-[220px] bg-white">
          <SelectValue placeholder="Filter op categorie" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Alle categorieen</SelectItem>
          {Object.entries(categoryConfig).map(([value, config]) => (
            <SelectItem key={value} value={value}>
              {config.uiLabel}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={channelFilter} onValueChange={(value) => onChannelChange(value as Channel | "all")}>
        <SelectTrigger className="w-[220px] bg-white">
          <SelectValue placeholder="Filter op kanaal" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Alle kanalen</SelectItem>
          {Object.entries(channelConfig).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
