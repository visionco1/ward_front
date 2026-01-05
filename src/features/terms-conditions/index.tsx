import { PageLayout } from "@layouts/layout";
import { Alert } from "@components/ui/alert";
import { useTermsConditionshook } from "./hook";
import { Section } from "@components/ui/section";
import { Loading } from "@components/ui/Loading";
import { Container } from "@components/ui/container";
import { Breadcrumb } from "@components/ui/breadcrumb";
import { useTranslation } from "react-i18next";

export const TermsConditions = () => {
  const { t } = useTranslation();
  const { data, error, isLoading } = useTermsConditionshook();

  if (!data?.success) return;

  return (
    <PageLayout>
      <Breadcrumb
        options={[
          {
            name: t("terms & condition"),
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
