import { t } from "i18next";
import { Dashboard } from "../../layout";
import { useGetOrdersHook } from "./hooks";
import { Card } from "@f/sections/cards/card";
import { DashboardFrame } from "@d/common/frame-content";
import { QRCode } from "../../../components/ui/qrcode";
import { QRCodeViewer } from "./qrcode-viewer";

export const DashboardSubscriptions = () => {
  const { data, error, isLoading } = useGetOrdersHook();

  return (
    <Dashboard>
      {/* start breadcrumb */}
      <Dashboard.Breadcrumb options={[{ name: t("subscriptions") }]} />

      {/* start page */}
      <Dashboard.Container>
        <Dashboard.Sidebar />
        <Dashboard.Content>
          <h3 className="text-2xl font-semibold mb-5">{t("subscriptions")}</h3>

          <DashboardFrame className="mb-5">
            {/* <DashboardFrame.Header>17 Oct, 2024</DashboardFrame.Header> */}
            <DashboardFrame.Content
              status={{ error, isLoading, success: data?.success || false }}
              className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]"
            >
              {data?.data?.data?.map((e) => (
                <Card
                  isDash
                  key={e.id}
                  item={e.card}
                  qrcode={<QRCodeViewer item={e.card_data} />}
                />
              ))}
            </DashboardFrame.Content>
          </DashboardFrame>
        </Dashboard.Content>
      </Dashboard.Container>
    </Dashboard>
  );
};
