import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { categoryConfig, channelConfig, statusConfig } from "@/constants/campaigns";
import { mockCampaigns } from "@/data/mock-campaigns";
import { formatDateRange } from "@/lib/campaign-utils";

interface CampaignDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CampaignDetailPage({ params }: CampaignDetailPageProps) {
  const { id } = await params;
  const campaign = mockCampaigns.find((item) => item.id === id);

  if (!campaign) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-8">
      <main className="mx-auto w-full max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-500">Campagne detail</p>
            <h1 className="text-3xl font-bold text-zinc-950">{campaign.name}</h1>
          </div>
          <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>
            Terug naar dashboard
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Campagne status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className={categoryConfig[campaign.category].badgeClass}>
                  {categoryConfig[campaign.category].uiLabel}
                </Badge>
                <Badge variant="outline">{statusConfig[campaign.status]}</Badge>
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-600">Periode</p>
                <p className="text-zinc-950">{formatDateRange(campaign.startDate, campaign.endDate)}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-600">Kanalen</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {campaign.channels.map((channel) => (
                    <Badge key={channel} variant="secondary">
                      {channelConfig[channel]}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-zinc-600">Korte briefing</p>
                <p className="text-zinc-900">{campaign.brief}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-red-100 bg-white">
            <CardHeader>
              <CardTitle>Rapportage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-zinc-600">Bereik</p>
                <p className="text-lg font-semibold text-zinc-950">{campaign.report.reach}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-600">Geschatte luisteraars</p>
                <p className="text-lg font-semibold text-zinc-950">
                  {campaign.report.estimatedListeners}
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-600">CPM indicatie</p>
                <p className="text-lg font-semibold text-zinc-950">{campaign.report.cpm}</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-zinc-600">Voortgang</p>
                <Progress value={campaign.report.progressPercentage} className="h-2.5" />
                <p className="mt-2 text-xs text-zinc-500">{campaign.report.progressPercentage}% gereed</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
