import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I get started with bill payments?",
    answer:
      "Getting started is easy! Simply create an account, add your payment method, and search for your bill provider. Enter your account number and amount, then confirm your payment. Most payments are processed instantly.",
  },
  {
    question: "What types of bills can I pay?",
    answer:
      "You can pay a wide variety of bills including electricity, water, gas, internet, phone, cable TV, insurance, credit cards, loans, and many more. We support over 15,000 providers across 100+ countries.",
  },
  {
    question: "How secure are my payments?",
    answer:
      "Your payments are protected with bank-level encryption and security measures. We're PCI DSS compliant and use advanced fraud detection systems. Your financial information is never stored on our servers.",
  },
  {
    question: "What are the fees for bill payments?",
    answer:
      "Our fees are transparent and competitive. Most domestic bill payments have a flat fee of $1.99, while international payments may have additional currency conversion fees. We'll always show you the total cost before you confirm.",
  },
  {
    question: "How long does it take for payments to be processed?",
    answer:
      "Most bill payments are processed within 1-2 business days. You&apos;ll receive real-time confirmation for all transactions.",
  },
  {
    question: "Can I set up recurring payments?",
    answer:
      "Yes! You can set up auto-pay for regular bills like utilities, subscriptions, and loans. Choose your frequency (monthly, quarterly, etc.) and we'll automatically process your payments on the due date.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept credit cards, debit cards, bank transfers, and digital wallets. We also support local payment methods in different countries for your convenience.",
  },
  {
    question: "What if I make a payment error?",
    answer:
      "If you notice an error immediately, contact our support team within 24 hours. We'll work with the provider to correct the issue. For most cases, we can process refunds or corrections quickly.",
  },
  {
    question: "Is there a mobile app available?",
    answer:
      "Yes! Our mobile app is available for both iOS and Android devices. You can pay bills, track payments, set up auto-pay, and manage your account on the go with the same security and features as our web platform.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "Our customer support team is available 24/7. You can reach us through live chat, email, or phone. We also have comprehensive help articles and video tutorials in our support center.",
  },
  {
    question: "Can I pay bills from different countries?",
    answer:
      "Absolutely! Our global platform supports bill payments in over 100 countries. We offer competitive exchange rates and local payment methods to make international bill payments seamless and cost-effective.",
  },
  {
    question: "What if I don't have enough funds?",
    answer:
      "If you don&apos;t have sufficient funds, the payment will be automatically postponed and retried the next business day.",
  },
];

const PayBillFAQ = () => {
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
          Find answers to common questions about our bill payment service.
          Can&apos;t find what you&apos;re looking for? Contact our support
          team.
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
              personalized assistance.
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

export default PayBillFAQ;
