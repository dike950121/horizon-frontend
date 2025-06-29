import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, HelpCircle, Gift, Star } from "lucide-react";

const faqs = [
  {
    question: "How do I join the rewards program?",
    answer:
      "Joining is automatic! When you create a Horizon account, you're automatically enrolled in our rewards program. Start earning points on your very first money transfer.",
  },
  {
    question: "How many points do I earn per transfer?",
    answer:
      "Points earned depend on your tier: Bronze (1 point per $1), Silver (1.5 points per $1), Gold (2 points per $1), and Platinum (3 points per $1). Special bonuses apply on weekends and holidays.",
  },
  {
    question: "Do my points expire?",
    answer:
      "No! Your points never expire. You can save them up and redeem them whenever you want. There's no time pressure to use your rewards.",
  },
  {
    question: "What can I redeem my points for?",
    answer:
      "You can redeem points for cashback, gift cards, shopping discounts, travel rewards, dining & entertainment, and transfer fee credits. We offer flexible redemption options to suit your needs.",
  },
  {
    question: "How do I advance to higher tiers?",
    answer:
      "Tiers are based on your monthly transfer volume: Bronze ($0+), Silver ($1,000+), Gold ($5,000+), and Platinum ($10,000+). Higher tiers earn more points and unlock exclusive benefits.",
  },
  {
    question: "Can I transfer points to another account?",
    answer:
      "Currently, points are non-transferable between accounts. However, you can use your points to send money transfers to family and friends, effectively sharing the benefits.",
  },
  {
    question: "Are there any fees for the rewards program?",
    answer:
      "No fees! The rewards program is completely free to join and use. You only pay the standard transfer fees, and you earn points on every dollar transferred.",
  },
  {
    question: "How long does redemption take?",
    answer:
      "Most redemptions are instant! Cashback appears in your account immediately, gift cards are delivered via email instantly, and partner rewards are processed within seconds.",
  },
  {
    question: "Can I earn points on international transfers?",
    answer:
      "Yes! You earn points on all money transfers, including international ones. The same point rates apply regardless of the destination country.",
  },
  {
    question: "What happens if I cancel a transfer?",
    answer:
      "If you cancel a transfer before it's processed, any points earned will be deducted from your account. Once a transfer is completed, points cannot be reversed.",
  },
  {
    question: "Do referral bonuses count toward tier advancement?",
    answer:
      "Referral bonuses count as points earned and contribute to your overall points balance, but they don't directly affect your monthly transfer volume for tier advancement.",
  },
  {
    question: "How do I track my points and tier progress?",
    answer:
      "You can track everything in your account dashboard or mobile app. View your current points balance, tier status, redemption history, and progress toward the next tier.",
  },
  {
    question: "How do I check my rewards balance?",
    answer:
      "You can check your rewards balance anytime in your account dashboard. Simply log in and navigate to the 'Rewards' section to see your current points, tier status, and available rewards.",
  },
  {
    question: "What happens if I don't use my points?",
    answer:
      "Your points don&apos;t expire as long as you&apos;re an active user. However, we recommend using them regularly to maximize your benefits and savings.",
  },
];

const GetRewardedFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Find answers to common questions about our rewards program. Can&apos;t
          find what you&apos;re looking for? Contact our support team.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                        <HelpCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white leading-relaxed">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-emerald-600 dark:text-emerald-400 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 ml-12">
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Support Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 border-0 shadow-2xl rounded-2xl overflow-hidden">
          <CardContent className="p-8 text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-4">
              <HelpCircle className="w-8 h-8" />
              <h3 className="text-2xl font-bold">Still Have Questions?</h3>
            </div>
            <p className="text-lg mb-6 opacity-90">
              Our support team is here to help 24/7. Get in touch with us for
              personalized assistance with your rewards account.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-emerald-600 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-200">
                Contact Support
              </button>
              <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-emerald-600 transition-colors duration-200">
                View Help Center
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default GetRewardedFAQ;
