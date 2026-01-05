import { PageLayout } from "@layouts/layout";
import { Alert } from "@components/ui/alert";
import { usePrivacyPolicyhook } from "./hook";
import { Section } from "@components/ui/section";
import { Loading } from "@components/ui/Loading";
import { Container } from "@components/ui/container";
import { Breadcrumb } from "@components/ui/breadcrumb";
import { useTranslation } from "react-i18next";

export const PrivacyPolicy = () => {
  const { t } = useTranslation();
  const { data, error, isLoading } = usePrivacyPolicyhook();

  if (!data?.success) return;

  return (
    <PageLayout>
      <Breadcrumb
        options={[
          {
            name: t("privacy policy"),
          },
        ]}
      />

      <Section className="relative">
        {isLoading && <Loading />}
        {error && <Alert text={error} />}
        <Container>
          <div
            className="ckeditor"
            dangerouslySetInnerHTML={{ __html: data?.data?.content || "" }}
          />
        </Container>
      </Section>
    </PageLayout>
  );
};
