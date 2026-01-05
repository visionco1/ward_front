import { Title } from "@components/title";
import { Container } from "@components/ui/container";
import { Slider } from "@components/ui/slider";
import { useTranslation } from "react-i18next";
import { getSettingsHook } from "@f/settings/hooks";
import { Image } from "@components/ui";

export const Partners = () => {
  const { t } = useTranslation();
  const settings = getSettingsHook((data) => data.data.data);

  return (
    <section id="partners" className="py-14 bg-four-color">
      <Container className="mb-10">
        <Title className="justify-items-center text-center">
          <Title.small>{t("partners")}</Title.small>
          <Title.big>{t("partners-title")}</Title.big>
          <Title.text className="max-w-[800px]">
            {t("partners-description")}
          </Title.text>
        </Title>
      </Container>

      <Container>
        <div className="mt-10 relative px-12 lg:px-20">
          <Slider
            speed={600}
            breakpoints={{
              640: {
                slidesPerView: 3,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 15,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 25,
              },
            }}
            spaceBetween={10}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            modules={["Autoplay", "Pagination"]}
            className="!static lg:max-w-[80%] m-auto mb-10"
            style={
              {
                "--swiper-pagination-bottom": "-50px",
              } as any
            }
          >
            {settings?.partners?.map((item) => (
              <div key={item.id} className="h-full">
                <div className="h-[124px] relative befor:content-[''] before:block before:absolute before:inset-0 text-[40px] before:bg-[#000]/60 rounded overflow-hidden hover:before:bg-transparent before:ease-in-out before:duration-300">
                  <Image
                    src={item.image}
                    alt={"client " + item.title}
                    width={190}
                    height={130}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-center text-lg capitalize-first">
                  {item.title}
                </h3>
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </section>
  );
};
