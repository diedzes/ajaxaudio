import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCampaignStats } from "@/lib/campaign-utils";
import type { Campaign } from "@/types/campaign";

interface SummaryCardsProps {
  campaigns: Campaign[];
}

export function SummaryCards({ campaigns }: SummaryCardsProps) {
  const stats = getCampaignStats(campaigns);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="rounded-2xl border-zinc-200/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-zinc-600">Actieve campagnes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-semibold text-zinc-950">{stats.activeCampaigns}</p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-zinc-200/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-zinc-600">Aankomende campagnes</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-semibold text-zinc-950">{stats.upcomingCampaigns}</p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-zinc-200/80">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-zinc-600">Campagnes in productie</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-semibold text-zinc-950">{stats.inProductionCampaigns}</p>
        </CardContent>
      </Card>
    </div>
  );
}
