"use client";

import { Image } from "@ui/image";
import { cn } from "@utils/utils";
import { Container } from "@ui/container";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// start type
interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  className?: string;
  type?: "nav" | "footer";
}

type NavbarProps = React.HTMLAttributes<HTMLElement> & {
  logo: () => React.ReactNode | string;
  homeUrl?: string;
};

export const NavLayout = ({
  children,
  className,
  logo,
  homeUrl,
  ...props
}: NavbarProps) => {
  const [navFixed, setNavFixed] = useState("absolute");

  useEffect(() => {
    const handleScroll = () => {
      const windowScrollY = window.scrollY;
      if (windowScrollY >= 200) {
        setNavFixed("fixed -translate-y-full duration-0 active");
        if (windowScrollY >= 400) {
          setNavFixed("fixed duration-300 active bg-primary/30");
        }
      } else {
        setNavFixed("absolute");
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={cn(
        navFixed,
        "w-full z-50 top-0 start-0 transition-[transform] h-[--top-space] flex items-center",
        className
      )}
      {...props}
    >
      <Container className="2xl:max-w-[90%]">
        <div className="py-4 flex flex-wrap items-center justify-between">
          <Link
            to={homeUrl ?? "/"}
            className="flex items-center space-x-3 rtl:space-x-reverse z-10 relative"
            aria-label="home-page"
          >
            {typeof logo == "string" ? (
              <Image
                src={logo}
                alt="site logo"
                className="w-[100px] sm:w-[130px] h-auto max-w-[100%] min-w-[70px]"
              />
            ) : (
              logo()
            )}
          </Link>
          {children}
        </div>
      </Container>
    </nav>
  );
};

export const NavbarContent = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: ClassName;
}) => {
  return (
    <div
      className={cn(
        "flex-1 flex gap-3 xl:gap-7 items-center [&_li]:cursor-pointer [&_ul_li_a]:!text-current",
        className
      )}
    >
      {children}
    </div>
  );
};

export const PageLink = ({
  to,
  className,
  type = "nav",
  ...props
}: NavLinkProps) => {
  const { pathname } = useLocation();

  return (
    <Link
      to={to}
      {...props}
      aria-current="page"
      className={`block hover:!text-secondary font-medium
      transition-all duration-300 rounded lg:bg-transparent
      lg:p-0 capitalize
      ${pathname.includes(to) ? "active" : ""} ${
        type == "footer"
          ? "!text-[#333] text-base font-medium"
          : "text-lg font-normal"
      }
    `}
    />
  );
};
