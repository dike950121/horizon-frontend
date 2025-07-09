import { Menu } from "@/types/menu";

export const adminMenuData: Menu[] = [
  {
    id: 1,
    title: "Users",
    path: "/admin/users",
    newTab: false,
  },
  {
    id: 2,
    title: "KYC Approval",
    path: "/admin/kyc-approval",
    newTab: false,
  },
  {
    id: 3,
    title: "Risk Monitoring",
    path: "/admin/risk-monitoring",
    newTab: false,
  },
];
