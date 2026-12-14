import { PageMeta } from "@/components/site/PageMeta";
import { Hero } from "@/components/site/sections/Hero";
import { Collections, MostLoved, HomePicks } from "@/components/site/sections/HomeProducts";
import {
  TrustBar,
  AboutBrand,
  WholesaleTerms,
  WhyGrid,
  ReviewsPreview,
  FaqPreview,
  FactoryVisit,
} from "@/components/site/sections/HomeInfo";
import { HowItWorks, CtaBand } from "@/components/site/sections/Story";

export default function Home() {
  return (
    <>
      <PageMeta path="/" />
      <Hero />
      <TrustBar />
      <AboutBrand />
      <Collections />
      <MostLoved />
      <HomePicks />
      <WholesaleTerms />
      <WhyGrid />
      <HowItWorks />
      <FactoryVisit />
      <ReviewsPreview />
      <FaqPreview />
      <CtaBand />
    </>
  );
}
