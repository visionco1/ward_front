import { cn } from "@utils/utils";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LoadingPage } from "@components/ui/loading-page";
import { QueryProvider } from "@services/providers/query-provider";
import { useSettingSite, SettingsSiteProvider } from "@f/settings";

import "@style/index.scss";
import "@services/lang/i18n";
import { SEOHelmetProvider } from "@f/settings/seo";
import { ResetScrollOnRouterChange } from "@hooks/ScrollToTop";
import { Chat } from "@f/chat";

export const MainLayout = () => {
  ResetScrollOnRouterChange();
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <Suspense fallback={<LoadingPage />}>
      <QueryProvider>
        <SettingsSiteProvider>
          <SEOHelmetProvider>
            <Navbar />
            <Outlet />
            <Footer />
            <Chat />
            <Toaster position="bottom-center" />
          </SEOHelmetProvider>
        </SettingsSiteProvider>
      </QueryProvider>
    </Suspense>
  );
};

export const PageLayout = ({ navbar, className, ...props }: TPageLayout) => {
  const { updateState } = useSettingSite();
  useEffect(() => {
    if (navbar) updateState({ navbar });
  }, [navbar]);
  return (
    <main className={cn("relative pt-[--top-space]", className)} {...props} />
  );
};

type TSettingSite = { navbar?: "default" | "white" };
type TPageLayout = React.HTMLAttributes<HTMLElement> & TSettingSite;
