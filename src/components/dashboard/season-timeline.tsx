"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { categoryConfig } from "@/constants/campaigns";
import { buildMonthTicks, computePosition, getTodayMarkerPercent } from "@/lib/campaign-utils";
import { cn } from "@/lib/utils";
import type { Campaign, Category } from "@/types/campaign";

interface SeasonTimelineProps {
  campaigns: Campaign[];
}

const layerOrder: Category[] = ["high_priority", "seasonal", "fallback"];

export function SeasonTimeline({ campaigns }: SeasonTimelineProps) {
  const monthTicks = buildMonthTicks();
  const todayMarker = getTodayMarkerPercent();

  return (
    <Card className="rounded-2xl border-zinc-200/80 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950">Seizoensoverzicht</h2>
          <p className="text-sm text-zinc-600">1 augustus 2026 t/m 23 mei 2027</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">Legenda</p>
          <div className="mt-2 flex items-center gap-2">
            {layerOrder.map((category) => (
              <Badge
                key={category}
                variant="outline"
                className={cn("font-medium", categoryConfig[category].badgeClass)}
              >
                {categoryConfig[category].uiLabel}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-zinc-200 bg-zinc-50/80 p-3">
        <div className="relative h-8">
          {monthTicks.map((month) => (
            <div
              key={`${month.label}-${month.leftPercent}`}
              className="absolute top-0 -translate-x-1/2 text-xs font-medium text-zinc-500"
              style={{ left: `${month.leftPercent}%` }}
            >
              {month.label}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {layerOrder.map((layer) => {
          const layerCampaigns = campaigns.filter((campaign) => campaign.category === layer);

          return (
            <div key={layer} className="rounded-xl border border-zinc-200">
              <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-2">
                <p className="text-sm font-semibold text-zinc-700">{categoryConfig[layer].uiLabel}</p>
              </div>
              <div className="relative h-20 overflow-hidden bg-gradient-to-r from-zinc-100/50 via-white to-zinc-100/50 p-2">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(9,9,11,0.04)_1px,transparent_1px)] bg-[length:calc(100%/42)_100%]" />
                {todayMarker !== null && (
                  <div
                    className="absolute top-0 bottom-0 z-20 border-l-2 border-dashed border-red-500"
                    style={{ left: `${todayMarker}%` }}
                  >
                    <span className="absolute -top-1 left-2 rounded bg-red-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                      Vandaag
                    </span>
                  </div>
                )}

                {layerCampaigns.map((campaign) => {
                  const position = computePosition(campaign.startDate, campaign.endDate);

                  return (
                    <Link
                      key={campaign.id}
                      href={`/campaigns/${campaign.id}`}
                      className={cn(
                        "absolute top-5 z-10 h-10 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md",
                        categoryConfig[campaign.category].colorClass,
                        layer === "high_priority" && "z-30 ring-2 ring-red-200/80",
                        layer === "seasonal" && "z-20",
                        layer === "fallback" && "z-10 opacity-85",
                      )}
                      style={{
                        left: `${position.leftPercent}%`,
                        width: `${Math.max(position.widthPercent, 5)}%`,
                      }}
                    >
                      <span className="line-clamp-1">{campaign.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
