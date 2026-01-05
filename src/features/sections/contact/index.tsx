import { FromContact } from "./from";
import { motion } from "framer-motion";
import { Title } from "@components/title";
import { Section } from "@components/ui/section";
import { ContactInformation } from "./information";
import { Container } from "@components/ui/container";
import { useTranslation } from "react-i18next";

export const ContactSection = () => {
  const { t } = useTranslation();
  return (
    <Section id="contact" className="bg-primary/[0.08] relative">
      {/* start title container */}
      <Container className="mb-10">
        <Title className="justify-items-center text-center">
          <Title.big>{t("contact-title")}</Title.big>
          <Title.text className="max-w-[800px]">
            {t("contact-description")}
          </Title.text>
        </Title>
      </Container>

      {/* start content */}
      <Container className="!max-w-[1100px]">
        <motion.div
          viewport={{ once: true }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="p-7 rounded-2xl bg-white grid md:grid-cols-[auto_1fr] gap-7"
        >
          {/* start contact information */}
          <ContactInformation />

          {/* start contact from */}
          <FromContact />
        </motion.div>
      </Container>
    </Section>
  );
};
