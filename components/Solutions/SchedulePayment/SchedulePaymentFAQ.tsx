import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I set up a scheduled payment?",
    answer:
      "Setting up a scheduled payment is easy! Simply log into your account, navigate to the 'Schedule Payment' section, fill out the recipient details, specify the amount and currency, choose your preferred date and time, and confirm. You can set up both one-time and recurring payments with just a few clicks.",
  },
  {
    question: "Can I modify or cancel a scheduled payment?",
    answer:
      "Yes, absolutely! You can modify or cancel any scheduled payment before it's processed. Simply go to your 'Scheduled Payments' dashboard, find the payment you want to change, and use the edit or cancel options. You&apos;ll receive a confirmation email for any changes made.",
  },
  {
    question:
      "What happens if I don't have enough funds on the scheduled date?",
    answer:
      "If you don't have sufficient funds on the scheduled date, the payment will be automatically postponed and retried the next business day. You&apos;ll receive notifications about the failed attempt and can either add funds or cancel the payment. We&apos;ll retry up to 3 times before marking it as failed.",
  },
  {
    question: "Are there any fees for scheduled payments?",
    answer:
      "Scheduled payments use the same fee structure as regular transfers. There are no additional fees for scheduling. You&apos;ll see the exact fees before confirming your scheduled payment, so there are no surprises.",
  },
  {
    question: "How far in advance can I schedule a payment?",
    answer:
      "You can schedule payments up to 12 months in advance. For recurring payments, you can set them up to continue indefinitely or specify an end date. This flexibility allows you to plan your finances well ahead of time.",
  },
  {
    question: "Will I receive notifications about my scheduled payments?",
    answer:
      "Yes! You&apos;ll receive notifications when a payment is scheduled, 24 hours before processing, when it's successfully processed, and if there are any issues. You can customize your notification preferences in your account settings.",
  },
  {
    question: "Can I schedule payments to any country?",
    answer:
      "Yes, you can schedule payments to all 150+ countries we support. The same exchange rates and processing times apply to scheduled payments as regular transfers. Some countries may have specific requirements or restrictions.",
  },
  {
    question: "What if the recipient's information changes?",
    answer:
      "If you need to update recipient information, you can edit the scheduled payment up until it's processed. Simply go to your scheduled payments dashboard, select the payment, and update the recipient details. The changes will apply to all future occurrences of recurring payments.",
  },
  {
    question: "Is there a limit on how many scheduled payments I can have?",
    answer:
      "There's no limit on the number of scheduled payments you can set up. You can have multiple one-time and recurring payments running simultaneously. This is perfect for managing various financial obligations like rent, utilities, subscriptions, and family support.",
  },
  {
    question: "How secure are my scheduled payments?",
    answer:
      "Your scheduled payments are protected with bank-level security including 256-bit SSL encryption, multi-factor authentication, and real-time fraud monitoring. We never store your banking credentials, and all transactions are processed through secure, encrypted channels.",
  },
];

const SchedulePaymentFAQ = () => {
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
          Find answers to the most common questions about scheduled payments.
          Can&apos;t find what you&apos;re looking for? Contact our support
          team.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/40 dark:to-emerald-800/40 border-0 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-emerald-200 dark:hover:bg-emerald-800/60 transition-colors duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-1">
                        <HelpCircle className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-emerald-600 dark:text-emerald-400 transition-transform duration-300 ${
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
                        <div className="px-8 pb-6">
                          <div className="pl-12">
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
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

      {/* Contact Support Section */}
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
              Our support team is here to help you with any questions about
              scheduled payments. We&apos;re available 24/7 to assist you.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center gap-2 justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Live chat support</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Email support</span>
              </div>
              <div className="flex items-center gap-2 justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Phone support</span>
              </div>
            </div>
            <div className="mt-6">
              <button className="px-8 py-3 bg-white text-emerald-600 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-300">
                Contact Support
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};

export default SchedulePaymentFAQ;
