import { motion } from "framer-motion";
import { useGetCardsHook } from "./hook";
import { Title } from "@components/title";
import { CardDetails } from "./card-details";
import { Section } from "@components/ui/section";
import { Loading } from "@components/ui/Loading";
import { Container } from "@components/ui/container";
import { useTranslation } from "react-i18next";
import { Slider } from "@components/ui/slider";
import { SubscribeModal } from "./modal";

export const CardsSection = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useGetCardsHook();

  if (!data?.success) return;

  return (
    <Section id="cards" className="relative">
      {/* start title container */}
      <Container className="mb-10">
        <Title className="justify-items-center text-center">
          <Title.small>{t("cards")}</Title.small>
          <Title.big>{t("cards-title")}</Title.big>
          <Title.text className="max-w-[800px]">
            {t("cards-description")}
          </Title.text>
        </Title>
      </Container>

      {/* start content */}
      <Container className="relative">
        {isLoading && <Loading />}
        <motion.div
          viewport={{ once: true }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Slider
            speed={600}
            slidesPerView={1}
            spaceBetween={25}
            rewind={true}
            breakpoints={{
              500: {
                slidesPerView: 2,
              },
              767: {
                slidesPerView: 3,
              },
              1200: {
                slidesPerView: 4,
              },
            }}
            autoplay={{ delay: 5000, pauseOnMouseEnter: true }}
            modules={["Autoplay"]}
          >
            {data?.data?.map((e, i) => (
              <CardDetails key={i} item={e} />
            ))}
          </Slider>
        </motion.div>

        <SubscribeModal />
      </Container>
    </Section>
  );
};
