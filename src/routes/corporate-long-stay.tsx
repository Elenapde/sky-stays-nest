import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/i18n-head";

import {
  CorporateBeneficios,
  CorporateCta,
  CorporateDuraciones,
  CorporateEspacios,
  CorporateHero,
  CorporateModalidades,
} from "@/components/corporate/CorporateSections";
import { SiteFooter } from "@/components/sky/SiteFooter";
import { SiteHeader } from "@/components/sky/SiteHeader";
import { WhatsAppFab } from "@/components/sky/WhatsAppFab";

export const Route = createFileRoute("/corporate-long-stay")({
  head: ({ match }) => pageHead(match.context.i18n.prefix, "corporate", "/corporate-long-stay"),
  component: CorporatePage,
});

function CorporatePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <CorporateHero />
        <CorporateModalidades />
        <CorporateDuraciones />
        <CorporateBeneficios />
        <CorporateEspacios />
        <CorporateCta />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
