import { HomeFooter, HomeHeader } from "./home-navigation";
import {
  Hero,
  PlanningSteps,
  PlanningFeatures,
  GuestFeaturePreview,
  GuestExperience,
  PlanningBenefits,
  HomepageFaq,
  ClosingCallToAction,
} from "./home-sections";

export function HomePage() {
  return (
    <div className="home-theme bg-surface font-body-md text-body-md text-on-surface antialiased">
      <a href="#main" className="sr-only z-[60] rounded-lg bg-surface-container-lowest p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <HomeHeader />
      <main id="main" tabIndex={-1} className="w-full scroll-mt-20 bg-surface pt-20">
        <Hero />
        <PlanningSteps />
        <PlanningFeatures />
        <GuestFeaturePreview />
        <GuestExperience />
        <PlanningBenefits />
        <HomepageFaq />
        <ClosingCallToAction />
      </main>
      <HomeFooter />
    </div>
  );
}
