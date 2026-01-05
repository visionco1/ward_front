import { useBannerHook } from "./hook";
import { Image } from "@components/ui/image";
import { Slider } from "@components/ui/slider";
import { LoadingPage } from "@components/ui/loading-page";

export const BannerSection = () => {
  const { data } = useBannerHook();
  return (
    <header
      id="home"
      className="max-h-[90vh] flex justify-center items-center overflow-hidden max-md:pt-[var(--top-space)] max-md:[&_.swiper-pagination]:hidden relative"
      style={{
        backgroundImage:
          "linear-gradient(to right, #f5fcf5, #f3fcf1, #f1fcee, #f0fbe9, #effbe5)",
      }}
    >
      {/* start bg image */}
      {data?.success ? (
        <Slider
          speed={600}
          slidesPerView={1}
          spaceBetween={10}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          modules={["Pagination", "Autoplay"]}
        >
          {data?.success &&
            data?.data?.map((e) => (
              <div key={e?.id} className="relative">
                <Image
                  src={e?.image}
                  alt="Banner image"
                  className="w-full lg:max-h-[90vh] object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
                  <h1 className="text-5xl md:text-8xl font-bold bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent mb-8">
                    {e?.title}
                  </h1>
                  <p className="text-lg md:text-3xl font-medium text-white max-w-4xl">
                    {e?.description}
                  </p>
                </div>
              </div>
            ))}
        </Slider>
      ) : (
        <LoadingPage />
      )}
    </header>
  );
};
