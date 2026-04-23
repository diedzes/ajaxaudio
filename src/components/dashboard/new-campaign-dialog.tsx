"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { categoryConfig, channelConfig } from "@/constants/campaigns";
import type { Category, Channel } from "@/types/campaign";

export function NewCampaignDialog() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<Category>("seasonal");
  const [channels, setChannels] = useState<Channel[]>(["ajax_radio"]);
  const [needsNewCommercial, setNeedsNewCommercial] = useState("ja");
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleChannel = (channel: Channel) => {
    setChannels((prev) =>
      prev.includes(channel) ? prev.filter((current) => current !== channel) : [...prev, channel],
    );
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: send payload to API endpoint when backend is available.
    setShowSuccess(true);
    window.setTimeout(() => {
      setOpen(false);
      setShowSuccess(false);
    }, 1200);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="bg-red-600 text-white hover:bg-red-700" />}>
        Nieuwe campagne aanvragen
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Nieuwe campagne aanvragen</DialogTitle>
          <DialogDescription>
            Vul de briefing in. De aanvraag wordt na indienen door planning beoordeeld.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="campaignName">Campagnenaam</Label>
              <Input id="campaignName" required placeholder="Bijv. Winter retail push" />
            </div>
            <div className="space-y-2">
              <Label>Categorie</Label>
              <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(categoryConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      {config.uiLabel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-zinc-500">{categoryConfig[category].description}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startDate">Startdatum</Label>
              <Input id="startDate" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Einddatum</Label>
              <Input id="endDate" type="date" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Kanalen</Label>
            <div className="grid gap-2 rounded-lg border border-zinc-200 p-3 md:grid-cols-2">
              {Object.entries(channelConfig).map(([value, label]) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-transparent p-2 hover:border-zinc-200 hover:bg-zinc-50"
                >
                  <input
                    type="checkbox"
                    className="size-4 accent-red-600"
                    checked={channels.includes(value as Channel)}
                    onChange={() => toggleChannel(value as Channel)}
                  />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="objective">Doelstelling</Label>
              <Input id="objective" required placeholder="Bijv. ticketverkoop verhogen" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requestedBy">Aangevraagd door</Label>
              <Input id="requestedBy" required placeholder="Naam / afdeling" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="briefing">Opmerkingen / briefing</Label>
            <Textarea
              id="briefing"
              rows={4}
              placeholder="Korte context, boodschap, timing of extra wensen."
            />
          </div>

          <div className="space-y-2">
            <Label>Nieuwe commercial nodig?</Label>
            <Select
              value={needsNewCommercial}
              onValueChange={(value) => setNeedsNewCommercial(value ?? "ja")}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ja">Ja</SelectItem>
                <SelectItem value="nee">Nee</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {showSuccess && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
              Campagne succesvol aangevraagd
            </div>
          )}

          <DialogFooter>
            <Button type="submit" className="bg-red-600 text-white hover:bg-red-700">
              Aanvraag indienen
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
