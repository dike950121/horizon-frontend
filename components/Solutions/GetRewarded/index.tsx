import GetRewardedHero from "./GetRewardedHero";
import GetRewardedFeatures from "./GetRewardedFeatures";
import GetRewardedPrograms from "./GetRewardedPrograms";
import GetRewardedEarn from "./GetRewardedEarn";
import GetRewardedRedeem from "./GetRewardedRedeem";
import GetRewardedLeaderboard from "./GetRewardedLeaderboard";
import GetRewardedTestimonials from "./GetRewardedTestimonials";
import GetRewardedFAQ from "./GetRewardedFAQ";
import GetRewardedCTA from "./GetRewardedCTA";

const GetRewardedPage = () => {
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
          <GetRewardedHero />
          <GetRewardedFeatures />
          <GetRewardedPrograms />
          <GetRewardedEarn />
          <GetRewardedRedeem />
          <GetRewardedLeaderboard />
          <GetRewardedTestimonials />
          <GetRewardedFAQ />
          <GetRewardedCTA />
        </div>
      </div>
    </div>
  );
};

export default GetRewardedPage;
