import { LuMailOpen } from "react-icons/lu";
import { IoCallOutline } from "react-icons/io5";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { Link } from "react-router-dom";
import { getSettingsHook } from "@f/settings/hooks";
import { useTranslation } from "react-i18next";

export const ContactInformation = () => {
  const { t } = useTranslation();

  const settings = getSettingsHook((data) => data?.data?.data);

  return (
    <div className="bg-primary/90 rounded-[inherit] py-12 px-6 text-white md:max-w-[320px] relative overflow-hidden">
      {/* start titles */}
      <div className="flex flex-col gap-3 mb-6">
        <p className="text-xl text-center font-bold">{t("contact-info")}</p>
        <p className="text-center">{t("contact-info-desc")}</p>
      </div>

      {/* start contact */}
      <div className="flex md:flex-col flex-wrap max-md:justify-center gap-7 relative z-10 *:duration-200 [&_*:hover]:ms-2 *:flex *:gap-3">
        <Link target="_blank" to={"tel:" + settings?.phone}>
          <IoCallOutline className="text-2xl" />
          {settings?.phone}
        </Link>
        <Link target="_blank" to={"mailto:" + settings?.email}>
          <LuMailOpen className="text-2xl" />
          {settings?.email}
        </Link>
        {settings?.latitude && settings?.longitude && (
          <Link
            target="_blank"
            to={`https://www.google.com/maps/search/?api=1&query=${settings?.latitude},${settings?.longitude}`}
          >
            <HiOutlineLocationMarker className="text-2xl" />
            {settings?.address}
          </Link>
        )}
      </div>

      {/* circel icon */}
      <div className="w-[200px] aspect-square rounded-full bg-white/[0.02] absolute bottom-0 end-0 translate-x-1/3 translate-y-1/3" />
    </div>
  );
};
