import { PageMeta } from "@/components/site/PageMeta";
import { WholesaleTerms, WhyGrid, FaqPreview } from "@/components/site/sections/HomeInfo";
import { HowItWorks } from "@/components/site/sections/Story";

export default function Wholesale() {
  return (
    <>
      <PageMeta path="/wholesale" />
      <WholesaleTerms page />
      <HowItWorks />
      <WhyGrid />
      <FaqPreview />
    </>
  );
}
