import { Menu } from "@/types/menu";

export const menuData: Menu[] = [
  {
    id: 1,
    title: "Rate Calculation",
    path: "/rate-calculation",
    newTab: false,
  },
  {
    id: 2,
    title: "Send money",
    // path: "/",
    newTab: true,
    submenu: [
      {
        id: 21,
        title: "Recepient Name",
        path: "/recipient-name",
        newTab: false,
      },
      {
        id: 22,
        title: "Amount ",
        path: "/amount",
        newTab: false,
      },
      {
        id: 23,
        title: "Payment/Delivery",
        path: "/payment-delivery",
        newTab: false,
      },
      {
        id: 24,
        title: "Track Payment",
        path: "/track-payment",
        newTab: false,
      },
    ],
  },
  {
    id: 3,
    title: "Receive Money",
    path: "/receive-money",
    newTab: false,
  },
  {
    id: 4,
    title: "Fraud Alert",
    path: "/fraud-alert",
    newTab: false,
  },
];

export const menuData1: Menu[] = [
  {
    id: 5,
    title: "Home About Us",
    // path: "/home",
    newTab: true,
    submenu: [
      {
        id: 51,
        title: "Overview",
        path: "/overview",
        newTab: false,
      },
      {
        id: 52,
        title: "Our Philosophy",
        path: "/our-philosophy",
        newTab: false,
      },
      {
        id: 53,
        title: "Our approach",
        path: "/our-approach",
        newTab: false,
      },
      {
        id: 54,
        title: "Global Communities",
        path: "/global-communities",
        newTab: false,
      },
      {
        id: 55,
        title: "Our Services",
        path: "/our-services",
        newTab: false,
      },
      {
        id: 56,
        title: "Careers",
        path: "/careers",
        newTab: false,
      },
      {
        id: 57,
        title: "Contact Us",
        path: "/contact-us",
        newTab: false,
      },
    ],
  },
  {
    id: 6,
    title: "Our Service",
    // path: "/our-service",
    newTab: true,
    submenu: [
      {
        id: 61,
        title: "Send Money",
        path: "/send-money",
        newTab: false,
      },
      {
        id: 62,
        title: "Receive Money",
        path: "/receive-money",
        newTab: false,
      },
      {
        id: 63,
        title: "Bill Payment",
        path: "/bill-payment",
        newTab: false,
      },
      {
        id: 64,
        title: "Merchant Services",
        path: "/merchant-services",
        newTab: false,
      },
      {
        id: 65,
        title: "Mobile and Online Transfer",
        path: "/mobile-and-online-transfer",
        newTab: false,
      },
      {
        id: 66,
        title: "Cash Pickup",
        path: "/cash-pickup",
        newTab: false,
      },
      {
        id: 67,
        title: "Bank Transfer",
        path: "/bank-transfer",
        newTab: false,
      },
      {
        id: 68,
        title: "Prepaid Card",
        path: "/prepaid-card",
        newTab: false,
      },
      {
        id: 69,
        title: "Currency Exchange",
        path: "/currency-exchange",
        newTab: false,
      },
    ],
  },
  {
    id: 7,
    title: "Solutions",
    // path: "/solutions",
    newTab: true,
    submenu: [
      {
        id: 71,
        title: "Pay Bill",
        path: "/solutions/pay-bill",
        newTab: false,
      },
      {
        id: 72,
        title: "Pay Groceries",
        path: "/solutions/pay-groceries",
        newTab: false,
      },
      {
        id: 73,
        title: "Schedule Payment",
        path: "/solutions/schedule-payment",
        newTab: false,
      },
      {
        id: 74,
        title: "Prepaid Card",
        path: "/solutions/prepaid-card",
        newTab: false,
      },
      {
        id: 75,
        title: "Get Rewarded",
        path: "/solutions/get-rewarded",
        newTab: false,
      },
      {
        id: 76,
        title: "Request a Call",
        path: "/solutions/request-a-call",
        newTab: false,
      },
      {
        id: 77,
        title: "File a Complaint",
        path: "/solutions/file-a-complaint",
        newTab: false,
      },
      {
        id: 78,
        title: "Compliance and Anti-Fraud",
        path: "/solutions/compliance-and-anti-fraud",
        newTab: false,
      },
      {
        id: 79,
        title: "Chat",
        path: "/solutions/chat",
        newTab: false,
      },
    ],
  },
  {
    id: 8,
    title: "Work With Us",
    // path: "/work-with-us",
    newTab: true,
    submenu: [
      {
        id: 81,
        title: "Personal",
        path: "/personal",
        newTab: false,
      },
      {
        id: 82,
        title: "Businesses",
        path: "/businesses",
        newTab: false,
      },
      {
        id: 83,
        title: "Become an Agent",
        path: "/become-an-agent",
        newTab: false,
      },
    ],
  },
  {
    id: 9,
    title: "Media",
    path: "/media",
    newTab: false,
  },
  {
    id: 10,
    title: "Track Transfers",
    path: "/transfer",
    newTab: false,
  },
];
