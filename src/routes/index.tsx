import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/i18n-head";

import {
  AsuncionGuide,
  Backing,
  CorporateLongStay,
  DirectBooking,
  ExperienceSection,
  FeaturedProperties,
  FinalCta,
  Hero,
  Locations,
  Reviews,
  RoomsAndSuites,
  ServicesSection,
  WhatIsSkyStays,
  YourTrip,
} from "@/components/home/HomeSections";
import { SiteFooter } from "@/components/sky/SiteFooter";
import { SiteHeader } from "@/components/sky/SiteHeader";
import { WhatsAppFab } from "@/components/sky/WhatsAppFab";
import { RiverHomeFeature } from "@/components/river/RiverExperience";

const description =
  "Departamentos equipados en Asunción con servicios hoteleros, check-in digital y atención 24/7. Reservá directo tu estadía en Villa Morra, Ycuá Satí o Recoleta.";

export const Route = createFileRoute("/")({
  head: ({ match }) => ({
    ...pageHead(match.context.i18n.prefix, "home", "/"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Sky Stays",
          description,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Asunción",
            addressCountry: "PY",
          },
          areaServed: ["Villa Morra", "Ycuá Satí", "Recoleta"],
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Check-in digital", value: true },
            { "@type": "LocationFeatureSpecification", name: "Atención 24/7", value: true },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <CorporateLongStay />
        <WhatIsSkyStays />
        <YourTrip />
        <RoomsAndSuites />
        <FeaturedProperties />
        <ExperienceSection />
        <ServicesSection />
        <Locations />
        <RiverHomeFeature />
        <Reviews />
        <DirectBooking />
        <AsuncionGuide />
        <Backing />
        <FinalCta />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
