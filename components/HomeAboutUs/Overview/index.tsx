import OverviewHero from "./OverviewHero";
import OverviewInfoCards from "./OverviewInfoCards";
import OverviewProcess from "./OverviewProcess";
import OverviewCTA from "./OverviewCTA";
import OverviewQuickLinks from "./OverviewQuickLinks";

const OverviewPage = () => {
  return (
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 min-h-screen">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content (2/3) */}
            <div className="lg:col-span-2 space-y-8">
              <OverviewHero />
              <OverviewInfoCards />
            </div>
            {/* Side Content (1/3) */}
            <div className="space-y-8">
              <OverviewQuickLinks />
            </div>
          </div>
          {/* Process and CTA below grid */}
          <OverviewProcess />
          <OverviewCTA />
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
