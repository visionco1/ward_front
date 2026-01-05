import { t } from "i18next";
import { cn } from "@utils/utils";
import { useMemo, useState } from "react";
import { Logo } from "@components/logos";
import { RiUserLine } from "react-icons/ri";
import { Avatar } from "@components/ui/avatar";
import { Button } from "@components/ui/button";
import { useTranslation } from "react-i18next";
import { useAuthUser } from "@f/auth/common/state";
import { MenuIcon } from "@components/ui/menu-icon";
import { useLocation } from "react-router-dom";
import { SwitchLang } from "@components/switch-lang";
import { SheetSidebar } from "@components/ui/sheet-sidebar";
import { Image, Dropdown, NavLayout, NavbarContent } from "@components/ui";
import { Link } from "@components/ui/link";

export const useNavbarHook = () => {
  const { pathname } = useLocation();
  const isHome = useMemo(() => pathname == "/", [pathname]);
  return { isHome };
};

export const Navbar = () => {
  const { isHome } = useNavbarHook();

  return (
    <>
      {/* start navbar */}
      <NavLayout
        logo={() => (
          <Logo className="max-h-[calc(var(--top-space)*0.8)] max-md:w-auto" />
        )}
        className={cn("py-1 md:py-2", isHome && "bg-primary/30")}
      >
        <NavbarContent className="justify-end">
          <div className="flex gap-4 sm:gap-7 max-lg:ms-auto">
            <SwitchLang />
            <UserAuthButtons className="max-lg:hidden" />
            <UserMenu />
            <MenuSmallScreen />
          </div>
        </NavbarContent>
      </NavLayout>
    </>
  );
};

export const links = [
  { to: "#home", name: "home" },
  { to: "#about", name: "about us" },
  { to: "#cards", name: "cards" },
  { to: "#partners", name: "partners" },
  { to: "#contact", name: "contact us" },
];

export const Pagelinks = ({ className }: { className?: ClassName }) => {
  const { t } = useTranslation();

  return (
    <ul
      className={cn(
        "[&_li]:text-[#333] [&_li:hover]:text-primary flex gap-7 xl:gap-12 items-center text-lg [&_*]:capitalize [&_*]:duration-100 font-medium",
        className
      )}
    >
      {links.map((link) => (
        <li key={link.name}>
          <Link to={link.to}>{t(link.name as any)}</Link>
        </li>
      ))}
    </ul>
  );
};

const MenuSmallScreen = () => {
  const { i18n } = useTranslation();
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="flex lg:hidden">
      <MenuIcon open={openSidebar} setOpen={setOpenSidebar} />
      <SheetSidebar
        open={openSidebar}
        setOpen={setOpenSidebar}
        className="bg-white/80"
      >
        <Pagelinks
          className={cn(
            "flex-col [&_li]:text-primary gap-5",
            i18n.dir() == "ltr" ? "items-start" : "items-end"
          )}
        />
        <UserAuthButtons className="lg:hidden" />
      </SheetSidebar>
    </div>
  );
};

export const UserAuthButtons = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const { t } = useTranslation();
  const { isHome } = useNavbarHook();
  const { isAuthUser } = useAuthUser();
  if (!isAuthUser) {
    return (
      <div
        className={cn(
          "flex items-center gap-[inherit] max-lg:gap-2 max-lg:flex-col max-lg:mt-5 max-lg:*:w-full",
          className
        )}
        {...props}
      >
        <Button
          font="semibold"
          size="md"
          href="/login"
          variant={isHome ? "default" : "light"}
          className={cn("lg:p-0 lg:bg-transparent")}
        >
          <RiUserLine
            className={cn(
              "text-2xl max-lg:hidden",
              isHome ? "text-white" : "text-primary "
            )}
          />
          <span className="lg:hidden">{t("sign in")}</span>
        </Button>
        <Button font="semibold" size="md" href="/register">
          {t("sign up")}
        </Button>
      </div>
    );
  }
};

const UserMenu = () => {
  const { user, logout } = useAuthUser();
  const { isAuthUser } = useAuthUser();

  if (!isAuthUser) return;
  return (
    <Dropdown
      position="end"
      className="[&_*]:!text-base [&_*]:!font-normal bg-primary/40 min-w-44"
      title={
        <div className="flex items-center gap-[1px]">
          <Avatar className="max-md:w-[40px] max-md:h-[40px]">
            {user?.avatar ? (
              <Image
                src={user?.avatar}
                className="w-full h-full object-cover"
              />
            ) : (
              <RiUserLine />
            )}
          </Avatar>
          {/* <IoIosArrowDown
            className={cn(
              "text-inherit",
              isHome ? "text-white" : "text-primary"
            )}
          /> */}
        </div>
      }
    >
      <li>
        <Link to="/dashboard/setting">{t("account setting")}</Link>
      </li>
      <li>
        <Link to="/dashboard/subscriptions">{t("subscriptions")}</Link>
      </li>
      <li onClick={() => logout()}>{t("logout")}</li>
    </Dropdown>
  );
};
