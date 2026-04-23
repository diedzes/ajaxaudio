# Ajax Audio Campaign Dashboard (Prototype)

Klikbare demo-app voor interne presentatie van seizoensplanning voor audiocampagnes.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui
- Mock data (geen backend/auth)

## Starten

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (redirect naar `/dashboard`).

## Beschikbare pagina's

- `/dashboard` - seizoensoverzicht met 3 lagen, legenda, filters en aanvraagflow
- `/campaigns/[id]` - campagne detail + mock rapportage

## Wat is mock

De volgende onderdelen zijn volledig mock:

- Campagnedata in `src/data/mock-campaigns.ts`
- Rapportagecijfers (bereik, luisteraars, CPM, voortgang)
- Aanvraagflow in de modal (submit toont succesmelding, slaat niets op)

## Structuur

- `src/types/campaign.ts` - typed modellen (`Campaign`, `Category`, `Channel`)
- `src/constants/campaigns.ts` - categorie/kanaal/status labels en seizoen-constants
- `src/lib/campaign-utils.ts` - timeline- en filterlogica
- `src/components/dashboard/*` - modulaire dashboard UI componenten
- `src/app/dashboard/page.tsx` - dashboard route
- `src/app/campaigns/[id]/page.tsx` - detailroute

## Doorbouwen naar echte app

1. **Data laag vervangen**
   - Vervang `mockCampaigns` door API-calls (bijv. via Route Handlers of externe service).
   - Houd de types in `src/types/campaign.ts` als contract.
2. **Backend integratie**
   - Koppel de submit in `new-campaign-dialog.tsx` aan een endpoint.
   - Voeg validatie en foutafhandeling toe op serverniveau.
3. **Auth en rollen**
   - Voeg authenticatie toe (bijv. NextAuth of externe provider).
   - Introduceer rollen voor aanvragen/planning/rapportage.
4. **Echte rapportage**
   - Koppel metrics aan campaign IDs en periode.
   - Voeg live berekeningen toe voor bereik, CPM en voortgang.
