import type { Metadata } from "next";
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import { cta, story } from "@/content/landing";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Positioning } from "@/components/landing/Positioning";
import { ScrollStory } from "@/components/landing/ScrollStory";
import { StoryVisual } from "@/components/landing/StoryVisual";
import { Bento } from "@/components/landing/Bento";
import { NodeShowcase } from "@/components/landing/NodeShowcase";
import { DeveloperExperience } from "@/components/landing/DeveloperExperience";
import { Architecture } from "@/components/landing/Architecture";
import { Metrics } from "@/components/landing/Metrics";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";
import { ExecutionRail } from "@/components/landing/ExecutionRail";

/** Root route — title and description come from the root layout. */
export const metadata: Metadata = pageMetadata({ path: "/" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <div id="top" className="landing-root flex w-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <Hero />
        <Positioning />
        <ScrollStory
          content={story}
          visuals={{
            build: <StoryVisual stage="build" />,
            run: <StoryVisual stage="run" />,
            observe: <StoryVisual stage="observe" />,
          }}
        />
        <Bento />
        <NodeShowcase />
        <DeveloperExperience />
        <Architecture />
        <Metrics />
        <CTASection
          headline={cta.headline}
          sub={cta.sub}
          primaryLabel={cta.primary.label}
          primaryHref={cta.primary.href}
          secondaryLabel={cta.secondary.label}
          secondaryHref={cta.secondary.href}
        />
      </main>
      <Footer />
      <ExecutionRail />
    </div>
  );
}
