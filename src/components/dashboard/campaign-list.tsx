import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { channelConfig, statusConfig } from "@/constants/campaigns";
import { formatDateRange } from "@/lib/campaign-utils";
import type { Campaign } from "@/types/campaign";

interface CampaignListProps {
  campaigns: Campaign[];
}

export function CampaignList({ campaigns }: CampaignListProps) {
  return (
    <Card className="rounded-2xl border-zinc-200/80">
      <CardHeader>
        <CardTitle className="text-lg">Campagnes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {campaigns.map((campaign) => (
          <Link
            key={campaign.id}
            href={`/campaigns/${campaign.id}`}
            className="block rounded-xl border border-zinc-200 p-4 transition-colors hover:border-red-300 hover:bg-red-50/30"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-zinc-950">{campaign.name}</p>
                <p className="text-sm text-zinc-600">{formatDateRange(campaign.startDate, campaign.endDate)}</p>
              </div>
              <Badge variant="outline">{statusConfig[campaign.status]}</Badge>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {campaign.channels.map((channel) => (
                <Badge key={channel} variant="secondary">
                  {channelConfig[channel]}
                </Badge>
              ))}
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
