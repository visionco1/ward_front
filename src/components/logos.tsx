import { Image } from "./ui";
import { cn } from "@utils/utils";
import { getSettingsHook } from "@f/settings/hooks";

const c = "w-[155px] object-contain";
type TL = React.ImgHTMLAttributes<HTMLImageElement> & { logo?: string };

const Layout = ({ logo, className, ...props }: TL) => {
  return <Image src={logo} className={cn(c, className)} {...props} />;
};

export const Logo = (props: TL) => {
  const settings = getSettingsHook((data) => data.data.data);
  return <Layout logo={settings?.logo} {...props} />;
};
