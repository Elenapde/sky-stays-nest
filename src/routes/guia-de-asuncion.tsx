import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/i18n-head";

import {
  DiscoverExplore,
  DiscoverFeatured,
} from "@/components/guide/DiscoverAsuncion";
import {
  GuideBarrios,
  GuideCta,
  GuideHero,
  GuideMap,
} from "@/components/guide/GuideSections";
import { SiteFooter } from "@/components/sky/SiteFooter";
import { SiteHeader } from "@/components/sky/SiteHeader";
import { WhatsAppFab } from "@/components/sky/WhatsAppFab";

export const Route = createFileRoute("/guia-de-asuncion")({
  head: ({ match }) => pageHead(match.context.i18n.prefix, "guide", "/guia-de-asuncion"),
  component: GuidePage,
});

function GuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <GuideHero />
        <DiscoverFeatured />
        <DiscoverExplore />
        <GuideMap />
        <GuideBarrios />
        <GuideCta />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
