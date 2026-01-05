import { t } from "i18next";
import { PageLayout } from "@layouts/layout";
import { useServiceProvidersHook } from "./hook";
import { Section } from "@components/ui/section";
import { Container } from "@components/ui/container";
import { Breadcrumb } from "@components/ui/breadcrumb";
import { CardServiceProviders } from "@f/service-providers/card";

export const ServiceProviders = () => {
  const { data } = useServiceProvidersHook();

  return (
    <PageLayout>
      <Breadcrumb
        options={[
          {
            name: data?.data?.category || "",
          },
          {
            name: t("service providers"),
          },
        ]}
      />

      <Section className="relative">
        <Container>
          <div className="grid gap-5 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {data?.data?.service?.map((e) => (
              <CardServiceProviders key={e.id} item={e} />
            ))}
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
};
