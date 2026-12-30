import HomeHero from "@/components/home/HomeHero";
import GoogleReviews from "@/components/home/GoogleReviews";
import HomeBenefits from "@/components/home/HomeBenefits";
import HomeProcess from "@/components/home/HomeProcess";
import ShowroomMap from "@/components/home/ShowroomMap";
import HomeTrust from "@/components/home/HomeTrust";
import Footer from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/shared/WhatsAppCTA";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Salgado Automotriz - Tu próximo auto empieza aquí",
  description:
    "Financiamiento claro, consignación y atención en el showroom de Puerto Montt.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <main className="min-w-0 flex-1 overflow-x-hidden bg-brand-bg">
        <div className="flex flex-col md:min-h-[100svh]">
          <HomeHero />
        </div>
        <GoogleReviews />
        <HomeBenefits />
        <HomeProcess />
        <ShowroomMap />
        <HomeTrust />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
