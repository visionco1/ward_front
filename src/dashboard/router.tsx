import {
  DashboardSettingsPage,
  DashboardSubscriptionsPage,
  DashboardPrivacyPolicyPage,
  DashboardTermsConditionPage,
  DashboardLogoutPage,
} from "./pages";

import { FiLogOut } from "react-icons/fi";
import { FiFileText } from "react-icons/fi";
import { TbSettings } from "react-icons/tb";
import { LiaBoxSolid } from "react-icons/lia";
import { RouteObject } from "react-router-dom";
import { PiHandshakeBold } from "react-icons/pi";

export type TDashboardRoute = RouteObject & {
  name?: string;
  parent?: TDashboardRoute;
  parents?: TDashboardRoute[];
  children?: TDashboardRoute[];
  icon?: (props: React.SVGAttributes<SVGElement>) => JSX.Element;
};

export const dashboardRouter: TDashboardRoute[] = [
  {
    id: "setting",
    path: "setting",
    name: "account setting",
    icon: TbSettings,
    element: <DashboardSettingsPage />,
  },
  {
    id: "subscriptions",
    path: "subscriptions",
    name: "subscriptions",
    icon: LiaBoxSolid,
    element: <DashboardSubscriptionsPage />,
  },
  {
    id: "terms-condition",
    path: "terms-condition",
    name: "terms & condition",
    icon: FiFileText,
    element: <DashboardTermsConditionPage />,
  },
  {
    id: "privacy-policy",
    path: "privacy-policy",
    name: "privacy policy",
    icon: PiHandshakeBold,
    element: <DashboardPrivacyPolicyPage />,
  },
  {
    path: " ",
    id: "logout",
    name: "logout",
    icon: FiLogOut,
  },
];
