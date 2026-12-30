import { Artist } from "@/components/Artist";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { LanguageProvider } from "@/components/LanguageProvider";
import { RevealRoot } from "@/components/RevealRoot";
import { Salon } from "@/components/Salon";
import { ServiceMenu } from "@/components/ServiceMenu";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export default function Home() {
  return (
    <LanguageProvider>
      <RevealRoot />
      <SiteNav />
      <Hero />
      <ServiceMenu />
      <Gallery />
      <Artist />
      <Salon />
      <SiteFooter />
    </LanguageProvider>
  );
}
