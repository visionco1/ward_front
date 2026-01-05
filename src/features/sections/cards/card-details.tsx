import { Card } from "./card";
import { cn } from "@utils/utils";
import { useCardsUser } from "./state";
import { Link } from "react-router-dom";
import { ShareButton } from "./share-button";
import { useTranslation } from "react-i18next";
import { Button } from "@components/ui/button";
import { shortText, stripTags } from "@helpers";
import { useEffect } from "react";
import { useSwiper } from "swiper/react";

export const CardDetails = ({ item, className, ...props }: TCardProps) => {
  const { t } = useTranslation();
  const { autoplay } = useSwiper();
  const { openModal, setItem, setOpenModal } = useCardsUser();

  useEffect(() => {
    if (!openModal) autoplay?.start();
    else autoplay?.stop();
  }, [autoplay, openModal]);

  const idCard = "card-" + item?.name?.replace(" ", "-");

  const currentUrl = window.location.origin + "#" + idCard;

  return (
    <div
      id={idCard}
      className={cn(
        "flex flex-col border rounded-xl overflow-hidden relative p-[1px] pt-1 duration-200 hover:shadow h-full max-w-[350px] mx-auto",
        className
      )}
      {...props}
    >
      <div>
        <ShareButton shareUrl={currentUrl} title={item?.name} />
      </div>
      <div className="px-5 py-10">
        <Card item={item} />
      </div>
      <div className="flex flex-1 flex-col border-t p-5">
        {/* start service provider list */}
        <p className="text-sm font-bold mb-3">{item?.name}</p>
        <p
          className="flex-1 text-sm mb-3"
          dangerouslySetInnerHTML={{
            __html: shortText(stripTags(item?.description)),
          }}
        />
        <Link
          to={`/service-providers/${item?.id}`}
          className="text-primary capitalize duration-200 font-bold hover:text-secondary inline-block mb-4 underline"
        >
          {t("service providers")}
        </Link>

        {/* start button subscribe */}
        <Button
          outline
          size="sm"
          className="rounded-xl w-full !h-auto py-2"
          font="semibold"
          onClick={() => {
            setItem(item);
            setOpenModal(true);
          }}
        >
          {t("subscribe")}{" "}
          <span className="gap-2 inline-flex items-end ps-0.5">
            {t("S.R", { t: item.price })}
            <span className="text-gray-400 text-xs font-normal line-through">
              {t("S.R", { t: item.old_price })}
            </span>
          </span>
        </Button>
      </div>
    </div>
  );
};
