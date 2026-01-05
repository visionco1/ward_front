import { Link } from "@components/ui/link";
import { FaWhatsapp } from "react-icons/fa6";
import { Avatar } from "@components/ui/avatar";
import { getSettingsHook } from "@f/settings/hooks";

export const ButtonOpenChat = () => {
  const settings = getSettingsHook((data) => data?.data?.data);

  if (!settings?.whatsapp) return;

  return (
    <Link target="_blank" to={"https://wa.me/" + (settings?.whatsapp || "")}>
      <Avatar className="w-14 h-14 bg-primary">
        <FaWhatsapp className="text-white text-3xl" />
      </Avatar>
    </Link>
  );
};
