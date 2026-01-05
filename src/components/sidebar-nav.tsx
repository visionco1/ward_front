import { links } from "@layouts/navbar";
import { cn } from "@utils/utils";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export const SidebarNav = () => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = 0;
      links.forEach((e, i) => {
        const element = document.querySelector(e.to);
        if (element) {
          const rectElement = element?.getBoundingClientRect();
          if (
            rectElement.top <= window.innerHeight / 2 &&
            rectElement.bottom >= window.innerHeight / 2
          )
            currentSection = i;

          // start hidden sidebar nav if footer in screen
          const footer = document.querySelector("footer");
          const rectFooter = footer?.getBoundingClientRect();
          if (rectFooter && rectFooter?.top <= window.innerHeight / 2) {
            currentSection = -1;
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed start-4 xl:start-10 top-1/2 -translate-y-1/2 flex flex-col space-y-2 z-10 duration-200 max-lg:hidden",
        activeSection == -1 ? "opacity-0" : ""
      )}
    >
      {links.map((e, i) => (
        <div key={e?.to} className="flex flex-col [&_*]:duration-200">
          <a
            href={e?.to}
            className={cn(
              "relative flex items-center text-white font-semibold duration-300",
              activeSection >= i ? "text-primary font-bold" : "text-gray-400"
            )}
          >
            <span
              className={cn(
                "w-[18px] h-[18px] border-[3px] rounded-full",
                activeSection >= i ? "border-primary" : "border-gray-400"
              )}
            />
            <span className="ms-2">{t((e?.name || "") as any)}</span>
          </a>
          {i !== links.length - 1 && (
            <div
              className={cn("ms-2 mt-1 w-0.5 bg-gray-400")}
              style={{ height: `calc(50vh / ${links.length})` }}
            >
              <div
                className={cn(
                  "bg-primary duration-500",
                  activeSection >= i ? "h-full delay-200" : "h-0"
                )}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
