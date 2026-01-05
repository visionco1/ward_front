import { Dashboard } from "../../layout";
import { useDashboardPageDetailsHook } from "../../hooks";
import { DashboardFrame } from "@d/common/frame-content";
import { AccountFormSettings } from "./account-form";
import { useTranslation } from "react-i18next";

export const DashboardSettings = () => {
  const { t } = useTranslation();
  const { page } = useDashboardPageDetailsHook("setting");

  return (
    <Dashboard>
      {/* start breadcrumb */}
      <Dashboard.Breadcrumb options={[{ name: page?.name }]} />

      {/* start page */}
      <Dashboard.Container>
        <Dashboard.Sidebar />
        <Dashboard.Content className="grid gap-6">
          {/* start account setting */}
          <DashboardFrame>
            <DashboardFrame.Header>
              {t("account setting")}
            </DashboardFrame.Header>
            <DashboardFrame.Content>
              <AccountFormSettings />
            </DashboardFrame.Content>
          </DashboardFrame>
        </Dashboard.Content>
      </Dashboard.Container>
    </Dashboard>
  );
};
