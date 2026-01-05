import { motion } from "framer-motion";
import { Image } from "@components/ui";
import { Title } from "@components/title";
import aboutImg from "@assets/img/about.jpg";
import { Section } from "@components/ui/section";
import { Container } from "@components/ui/container";
import { IoIosCheckmarkCircle } from "react-icons/io";
import dotsArrowLine from "@assets/img/icons/dots-arrow-line.svg";
import { IconsContainer } from "@components/icons-container";
import { useTranslation } from "react-i18next";
import { useFetchAboutHook } from "./hook";

export const AboutSection = () => {
  const { t } = useTranslation();
  const { data } = useFetchAboutHook();
  return (
    <Section id="about" className="bg-primary/[0.08] relative overflow-hidden">
      {/* start fixed icons */}
      <IconsContainer />

      {/* start title container */}
      <Container className="mb-10">
        <Title className="lg:grid-cols-2 gap-5">
          <Title.small className="max-h-8">{t("about us")}</Title.small>
          <Title.big className="max-w-[300px]">{t("about-title")}</Title.big>
          <Title.text className="lg:col-[2/3] lg:row-[1/3] self-center relative">
            <span
              className="[&_*]:text-sm"
              dangerouslySetInnerHTML={{ __html: data?.data?.content || "" }}
            />
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              }}
            >
              <Image
                src={dotsArrowLine}
                className="absolute top-2/3 -right-14"
              />
            </motion.span>
          </Title.text>
        </Title>
      </Container>

      {/* start content */}
      <Container>
        <div className="grid sm:grid-cols-2 gap-5">
          <TimelineSection />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1 }}
            viewport={{ once: true }}
            className="max-lg:flex max-lg:items-center max-lg:row-[1]"
          >
            <Image
              src={aboutImg}
              className="w-full h-auto rounded-3xl border-e-8 border-primary"
            />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

const sections = [
  {
    id: 1,
    title: "Hospitals",
    text: "Gucci brings its heritage, creativity and innovation collections. Gucci heritage.",
  },
  {
    id: 2,
    title: "Pharmacies",
    text: "Gucci brings its heritage, creativity and innovation collections.",
  },
  {
    id: 3,
    title: "Clinics",
    text: "Gucci brings its heritage, creativity and innovation collections. Gucci.",
  },
];

export default function TimelineSection() {
  return (
    <div className="mt-12 flex flex-col space-y-12 relative">
      {sections.map((section, index) => (
        <div key={section.id} className="flex items-start gap-4">
          {/* start tick icon */}
          <div className="relative">
            <motion.div
              viewport={{ once: true }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: index * 0.4 }}
              className="bg-white p-1.5 rounded-full shadow-lg"
            >
              <IoIosCheckmarkCircle className="text-4xl text-primary" />
            </motion.div>

            {/* start line */}
            {index !== sections.length - 1 && (
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "80px" }}
                transition={{ duration: 0.4, delay: index * 0.4 + 0.3 }}
                viewport={{ once: true }}
                className="absolute left-1/2 top-full w-0.5 bg-primary -translate-x-1/2"
              />
            )}
          </div>

          {/* start content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.4 }}
            viewport={{ once: true }}
            className="max-w-[300px]"
          >
            <h3 className="text-2xl font-medium text-gray-800">
              {section.title}
            </h3>
            <p className="text-gray-500">{section.text}</p>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
