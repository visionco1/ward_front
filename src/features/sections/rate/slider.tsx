import { CardRate } from "./card";
import { useGetRatesHook } from "./hook";
import { Slider } from "@components/ui/slider";
import { Loading } from "@components/ui/Loading";

export const SliderRate = () => {
  const { data, isLoading } = useGetRatesHook();
  return (
    <div className="mt-10 relative min-h-28">
      {isLoading && <Loading />}
      <Slider
        slidesPerView={1}
        spaceBetween={10}
        speed={600}
        navigation={true}
        rewind={true}
        modules={["Autoplay", "Navigation"]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 15,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 25,
          },
        }}
        style={
          {
            "--swiper-navigation-color": "#555 !important",
            "--swiper-navigation-sides-offset": "-80px",
          } as any
        }
        className="!static"
      >
        {data?.data
          ?.filter((e) => e?.status == "accept")
          ?.map((e) => (
            <CardRate key={e.id} data={e} />
          ))}
      </Slider>
    </div>
  );
};
