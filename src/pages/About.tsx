import { PageMeta } from "@/components/site/PageMeta";
import { AboutPage } from "@/components/site/sections/InfoPages";
import { FaqPreview } from "@/components/site/sections/HomeInfo";

export default function About() {
  return (
    <>
      <PageMeta path="/about" />
      <AboutPage />
      <FaqPreview />
    </>
  );
}
