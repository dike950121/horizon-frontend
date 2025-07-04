import { Menu } from "@/types/menu";
import { Users, Shield, AlertTriangle } from "lucide-react";

export const adminMenuData: Menu[] = [
  {
    id: 1,
    icon: <Users />,
    title: "User Management",
    path: "/admin/users",
    newTab: false,
  },
  {
    id: 2,
    icon: <Shield />,
    title: "Manual KYC Approval",
    path: "/admin/kyc-approval",
    newTab: false,
  },
  {
    id: 3,
    icon: <AlertTriangle />,
    title: "Risk Monitoring",
    path: "/admin/risk-monitoring",
    newTab: false,
  },
];
