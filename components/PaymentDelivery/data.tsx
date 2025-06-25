import {
  CreditCard,
  Wallet,
  Globe,
  Building,
  Zap,
  Clock,
  Truck,
  Calendar,
  Building2,
} from "lucide-react";

// Payment Methods Data
export const paymentMethods = [
  {
    id: "credit-card",
    name: "Credit Card",
    icon: <CreditCard className="w-6 h-6" />,
    description: "Pay with your credit or debit card",
    fee: "2.5%",
    features: ["Instant processing", "Widely accepted", "Secure encryption"],
  },
  {
    id: "bank-transfer",
    name: "Bank Transfer",
    icon: <Building2 className="w-6 h-6" />,
    description: "Direct transfer from your bank account",
    fee: "1%",
    features: ["Lower fees", "Higher limits", "Direct deposit"],
  },
  {
    id: "digital-wallet",
    name: "Digital Wallet",
    icon: <Wallet className="w-6 h-6" />,
    description: "Pay with your digital wallet",
    fee: "1.5%",
    features: ["Fast processing", "Mobile friendly", "Contactless"],
  },
];

// Delivery Options Data
export const deliveryOptions = [
  {
    id: "instant",
    name: "Instant Transfer",
    icon: <Zap className="w-6 h-6" />,
    description: "Money arrives immediately",
    deliveryTime: "Instant",
    security: "High",
    fee: 3.99,
    features: ["Immediate delivery", "24/7 availability", "Real-time tracking"],
  },
  {
    id: "express",
    name: "Express Delivery",
    icon: <Clock className="w-6 h-6" />,
    description: "Money arrives within 2-4 hours",
    deliveryTime: "2-4 hours",
    security: "High",
    fee: 2.49,
    features: [
      "Same day delivery",
      "Business hours only",
      "Email notifications",
    ],
  },
  {
    id: "standard",
    name: "Standard Delivery",
    icon: <Calendar className="w-6 h-6" />,
    description: "Money arrives in 1-2 business days",
    deliveryTime: "1-2 days",
    security: "Standard",
    fee: 0,
    features: ["Lowest cost", "Reliable delivery", "SMS notifications"],
  },
];

// Security Features
export const securityFeatures = [
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: "256-bit SSL Encryption",
    description: "Bank-level security for all transactions",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: "PCI DSS Compliant",
    description: "Meets highest security standards",
  },
  {
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
    title: "Real-time Monitoring",
    description: "24/7 fraud detection and prevention",
  },
];
