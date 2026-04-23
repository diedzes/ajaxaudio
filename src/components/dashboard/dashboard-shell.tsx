"use client";

import { useMemo, useState } from "react";

import { CampaignFilters } from "@/components/dashboard/campaign-filters";
import { CampaignList } from "@/components/dashboard/campaign-list";
import { NewCampaignDialog } from "@/components/dashboard/new-campaign-dialog";
import { SeasonTimeline } from "@/components/dashboard/season-timeline";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { mockCampaigns } from "@/data/mock-campaigns";
import { matchesFilters } from "@/lib/campaign-utils";
import type { Category, Channel } from "@/types/campaign";

export function DashboardShell() {
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all");
  const [channelFilter, setChannelFilter] = useState<Channel | "all">("all");

  const filteredCampaigns = useMemo(
    () =>
      mockCampaigns.filter((campaign) =>
        matchesFilters(campaign, categoryFilter, channelFilter),
      ),
    [categoryFilter, channelFilter],
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100/60">
      <main className="mx-auto w-full max-w-[1280px] space-y-6 px-6 py-8 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-zinc-950">Ajax Audio Campaign Dashboard</h1>
            <p className="text-sm text-zinc-600">
              Seizoensplanning met drie lagen: High priority, Seasonal en Fallback.
            </p>
          </div>
          <NewCampaignDialog />
        </header>

        <SummaryCards campaigns={filteredCampaigns} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <CampaignFilters
            categoryFilter={categoryFilter}
            channelFilter={channelFilter}
            onCategoryChange={setCategoryFilter}
            onChannelChange={setChannelFilter}
          />
        </div>

        <SeasonTimeline campaigns={filteredCampaigns} />
        <CampaignList campaigns={filteredCampaigns} />
      </main>
    </div>
  );
}
