import {
  BannerSection,
  AboutSection,
  CardsSection,
  ContactSection,
  RateSection,
} from "@f/sections";
import { PageLayout } from "@layouts/layout";
import { SidebarNav } from "@components/sidebar-nav";
import { Partners } from "@f/sections/partners";

export default () => {
  return (
    <>
      <SidebarNav />
      <PageLayout className="pt-0">
        <BannerSection />
        <AboutSection />
        <CardsSection />
        <Partners />
        <ContactSection />
        <RateSection />
      </PageLayout>
    </>
  );
};
