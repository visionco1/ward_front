import { Image } from "@components/ui";
import { useTranslation } from "react-i18next";
import { FooterUi } from "@components/ui/footer";

import { IoCallOutline } from "react-icons/io5";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { LuMailOpen } from "react-icons/lu";
import { IoIosArrowForward } from "react-icons/io";

import bg from "@assets/img/bg/bg-footer.jpg";
import icon from "@assets/img/footer-icon.png";
import RedCross from "@assets/img/RedCross.png";
import visionImg from "@assets/img/logo/vision.png";
import qrcode from "@assets/img/qrcode.png";
import { Logo } from "@components/logos";

import { FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaSnapchat } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { FiFacebook } from "react-icons/fi";
import { SlSocialLinkedin } from "react-icons/sl";
import { FaXTwitter } from "react-icons/fa6";
import { getSettingsHook } from "@f/settings/hooks";
import { Link } from "@components/ui/link";

const social = [
  { key: "whatsapp", icon: <FaWhatsapp /> },
  { key: "snapchat", icon: <FaSnapchat /> },
  { key: "instagram", icon: <FaInstagram /> },
  { key: "youtube", icon: <FaYoutube /> },
  { key: "tiktok", icon: <FaTiktok /> },
  { key: "facebook", icon: <FiFacebook /> },
  { key: "linkedin", icon: <SlSocialLinkedin /> },
  { key: "twitter", icon: <FaXTwitter /> },
];

export const Footer = () => {
  const { t } = useTranslation();
  const settings = getSettingsHook((data) => data?.data?.data);

  return (
    <FooterUi>
      <Image
        src={bg}
        alt="footer bg image"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute end-0 bottom-0 z-10">
        <Image
          src={RedCross}
          alt="footer icon"
          className="absolute -top-8 end-8 w-[40px]"
        />
        <Image
          src={RedCross}
          alt="footer icon"
          className="absolute -top-12 -start-14 w-[25px] -rotate-[25deg]"
        />
        <Image
          src={RedCross}
          alt="footer icon"
          className="absolute top-1/2 -start-16 w-[25px] rotate-[25deg]"
        />
        <Image
          src={icon}
          alt="footer icon"
          className="w-[100px] -rotate-[25deg] translate-y-1/4"
        />
      </div>
      <FooterUi.Container className="z-10">
        <FooterUi.Groups className="lg:grid-cols-[270px_auto_1fr_1fr]">
          <FooterUi.Group className="lg:flex lg:flex-col lg:items-center lg:text-center">
            <Link to="/">
              <Logo className="w-[170px]" />
            </Link>
            <FooterUi.Description
              dangerouslySetInnerHTML={{ __html: settings?.description || "" }}
            />
            <div>
              <Image src={visionImg} className="w-20 mt-4" />
            </div>
          </FooterUi.Group>

          <FooterUi.Group>
            <FooterUi.GroupTitle>{t("explore")}</FooterUi.GroupTitle>
            <FooterUi.GroupList>
              <FooterUi.ListItem>
                <Link className="flex gap-2 items-center" to="/#home">
                  <IoIosArrowForward className="w-4" />
                  {t("home")}
                </Link>
              </FooterUi.ListItem>
              <FooterUi.ListItem>
                <Link className="flex gap-2 items-center" to="/#about">
                  <IoIosArrowForward className="w-4" />
                  {t("about us")}
                </Link>
              </FooterUi.ListItem>
              <FooterUi.ListItem>
                <Link className="flex gap-2 items-center" to="/#cards">
                  <IoIosArrowForward className="w-4" />
                  {t("cards")}
                </Link>
              </FooterUi.ListItem>
              <FooterUi.ListItem>
                <FooterUi.ListItemLink to="/privacy-policy">
                  <IoIosArrowForward className="w-4" />
                  {t("privacy policy")}
                </FooterUi.ListItemLink>
              </FooterUi.ListItem>
              <FooterUi.ListItem>
                <FooterUi.ListItemLink to="/terms-conditions">
                  <IoIosArrowForward className="w-4" />
                  {t("terms & condition")}
                </FooterUi.ListItemLink>
              </FooterUi.ListItem>
            </FooterUi.GroupList>
          </FooterUi.Group>

          <FooterUi.Group>
            <FooterUi.GroupTitle>{t("contact us")}</FooterUi.GroupTitle>
            <FooterUi.GroupList>
              <FooterUi.ListItem>
                <FooterUi.ListItemLink
                  target="_blank"
                  to={`https://www.google.com/maps/search/?api=1&query=${settings?.latitude},${settings?.longitude}`}
                >
                  <HiOutlineLocationMarker className="text-lg" />
                  {settings?.address}
                </FooterUi.ListItemLink>
              </FooterUi.ListItem>
              <FooterUi.ListItem>
                <FooterUi.ListItemLink
                  target="_blank"
                  to={"tel:" + settings?.phone}
                >
                  <IoCallOutline className="text-lg" />
                  {settings?.phone}
                </FooterUi.ListItemLink>
              </FooterUi.ListItem>
              <FooterUi.ListItem>
                <FooterUi.ListItemLink
                  target="_blank"
                  to={"mailto:" + settings?.email}
                >
                  <LuMailOpen className="text-lg" />
                  {settings?.email}
                </FooterUi.ListItemLink>
              </FooterUi.ListItem>
            </FooterUi.GroupList>

            {/* start socil */}
            <FooterUi.GroupList className="flex flex-wrap mt-5 gap-3">
              {social?.map(
                (e, i) =>
                  settings?.[e?.key] && (
                    <FooterUi.ListItemLink
                      key={i}
                      target="_blank"
                      to={
                        e?.key == "whatsapp"
                          ? "https://wa.me/" + (settings?.[e?.key] || "")
                          : settings?.[e?.key]
                      }
                      className="border border-white w-8 h-8 p-1 rounded-full hover:bg-primary duration-200 flex items-center justify-center *:text-lg *:max-h-[70%]"
                    >
                      {e?.icon}
                    </FooterUi.ListItemLink>
                  )
              )}
            </FooterUi.GroupList>
          </FooterUi.Group>

          <FooterUi.Group>
            <FooterUi.GroupTitle>{t("scan")}</FooterUi.GroupTitle>
            <div>
              <Image src={qrcode || settings?.qr_code} className="w-36" />
            </div>
          </FooterUi.Group>
        </FooterUi.Groups>

        {/* start copy right */}
        <FooterUi.CopyRight>{t("copyright")}</FooterUi.CopyRight>
      </FooterUi.Container>
    </FooterUi>
  );
};
