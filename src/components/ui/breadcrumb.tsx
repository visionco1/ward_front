import { cn } from "@utils/utils";
import { Link } from "react-router-dom";
import { Container } from "./container";
import { BiHomeAlt } from "react-icons/bi";
import { useTranslation } from "react-i18next";

export type TBreadcrumb = {
  hasHome?: boolean;
  className?: ClassName;
  classNameContainer?: ClassName;
  options: { name: string | number; to?: string }[];
};

export const Breadcrumb = ({
  options,
  className,
  hasHome = true,
  classNameContainer,
}: TBreadcrumb) => {
  const { t } = useTranslation();

  if (hasHome && !options?.find((e) => e.to == "/")) {
    options.unshift({
      name: t("home") || "home",
      to: "/",
    });
  }

  if (!options?.length) return;

  return (
    <div className={cn("relative bg-primary", className)}>
      <Container className={cn("relative", classNameContainer)}>
        <div className="flex items-center gap-4 py-6">
          <div className="w-full flex-1">
            <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground sm:gap-2.5 [&_*]:first-letter:uppercase *:capitalize">
              {options.map((option, index) =>
                options.length > index + 1 ? (
                  <div
                    key={index}
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {option.to ? (
                      <Link
                        to={option.to ?? "#"}
                        className="text-white hover:text-secondary duration-200 flex gap-1 items-center"
                      >
                        {option?.to == "/" && (
                          <BiHomeAlt className="text-current w-5 -translate-y-[2px]" />
                        )}
                        {option?.name}
                      </Link>
                    ) : (
                      <div key={index} className="text-white duration-200">
                        {option.name}
                      </div>
                    )}
                    {/* <IoIosArrowForward className="text-white w-4" /> */}
                    <span className="text-white">/</span>
                  </div>
                ) : (
                  <div key={index} className="text-white duration-200">
                    {option.name}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
