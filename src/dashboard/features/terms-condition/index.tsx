import { Dashboard } from "../../layout";
import { DashboardFrame } from "@d/common/frame-content";
import { useDashboardPageDetailsHook } from "../../hooks";
import { useTermsConditionshook } from "@f/terms-conditions/hook";
import { t } from "i18next";

export const DashboardTermsCondition = () => {
  const { data, error, isLoading } = useTermsConditionshook();
  const { page } = useDashboardPageDetailsHook("terms-condition");

  if (!data?.success) return;

  return (
    <Dashboard>
      {/* start breadcrumb */}
      <Dashboard.Breadcrumb options={[{ name: page?.name }]} />

      {/* start page */}
      <Dashboard.Container>
        <Dashboard.Sidebar />
        <Dashboard.Content>
          <DashboardFrame>
            <DashboardFrame.Header>{page?.name}</DashboardFrame.Header>
            <DashboardFrame.SmallHeader className="mx-0">
              {t("read our terms condition")}
            </DashboardFrame.SmallHeader>
            <DashboardFrame.Content
              status={{ error, isLoading, success: data?.success }}
            >
              <p
                className="text-sm font-medium text-gray-800 ckeditor"
                dangerouslySetInnerHTML={{ __html: data?.data?.content || "" }}
              />
            </DashboardFrame.Content>
          </DashboardFrame>
        </Dashboard.Content>
      </Dashboard.Container>
    </Dashboard>
  );
};
