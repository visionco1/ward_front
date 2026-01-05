import { cn } from "@utils/utils";
import { cva } from "class-variance-authority";
import { useLocation } from "react-router-dom";
import { useAnimate, stagger, motion } from "framer-motion";
import { useState, useEffect, Dispatch, SetStateAction } from "react";
import { isFunction } from "@helpers";

const MenuBodyVariants = cva(
  "absolute top-full mt-3 py-5 min-w-[280px] flex flex-col gap-2 *:capitalize z-10 [&_li]:px-4 [&_li]:duration-200 [&_li:hover]:!ps-5",
  {
    variants: {
      bgColor: {
        primary: "bg-primary/75 [&_li]:!text-white [&_li:hover]:!text-white",
        white: "bg-slate-100 [&_li]:!text-gray-700 [&_li:hover]:primary",
      },
      position: {
        start: "start-0",
        end: "end-0",
      },
    },
    defaultVariants: {
      bgColor: "primary",
      position: "start",
    },
  }
);

export const Dropdown = ({ children, ...props }: TMenu) => {
  const { scope, isOpen, setIsOpen } = useMenuHook();
  return (
    <div className="flex items-center relative" ref={scope}>
      <MenuButton
        title={
          (isFunction(props?.title)
            ? props?.title(isOpen)
            : props?.title) as any
        }
        setIsOpen={setIsOpen}
        classNameButton={props.classNameButton}
        classNameIcon={props.classNameIcon}
      />
      <MenuBody
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        children={children}
        bgColor={props?.bgColor}
        className={props?.className}
        position={props?.position}
      />
    </div>
  );
};

const MenuBody = ({
  isOpen,
  setIsOpen,
  children,
  className,
  bgColor,
  position,
}: TMenuBody) => {
  const classes = cn(MenuBodyVariants({ bgColor, position }), className);
  return (
    <ul
      className={classes}
      style={{
        pointerEvents: isOpen ? "auto" : "none",
        clipPath: "inset(10% 50% 90% 50% round 10px)",
      }}
    >
      {isFunction(children) ? children({ isOpen, setIsOpen }) : children}
    </ul>
  );
};

const MenuButton = ({ title, setIsOpen, classNameButton }: TMenuButton) => {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={() => setIsOpen((old) => !old)}
      className={cn(
        "text-current max-sm:h-full max-sm:w-full",
        classNameButton
      )}
    >
      {title ? (
        <>{title}</>
      ) : (
        <div>|||</div>
        // <HiMenuAlt3 className={cn('text-3xl text-current', classNameIcon)} />
      )}
    </motion.button>
  );
};

const staggerMenuItems = stagger(0.1, { startDelay: 0.15 });

const useMenuAnimation = (isOpen: boolean) => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    animate(
      "ul",
      {
        clipPath: isOpen
          ? "inset(0% 0% 0% 0% round 10px)"
          : "inset(10% 50% 90% 50% round 10px)",
      },
      {
        bounce: 0,
        duration: 0.5,
        type: "spring",
      }
    );

    animate(
      "li",
      isOpen
        ? { opacity: 1, scale: 1, filter: "blur(0px)" }
        : { opacity: 0, scale: 0.3, filter: "blur(20px)" },
      {
        duration: 0.2,
        delay: isOpen ? staggerMenuItems : 0,
      }
    );
  }, [isOpen]);

  return scope;
};

const useMenuHook = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const scope = useMenuAnimation(isOpen);

  // close dropdown on click outside
  const handleClickOutside = (event: any) => {
    if (!scope.current.contains(event.target)) setIsOpen(false);
  };
  useEffect(() => {
    if (isOpen) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) setIsOpen(false);
  }, [pathname]);

  return { scope, isOpen, setIsOpen };
};

type TMenuOpen = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

export type TMenu = {
  children:
    | React.ReactNode
    | (({ isOpen, setIsOpen }: TMenuOpen) => React.ReactNode);
  bgColor?: "primary" | "white";
  position?: "start" | "end";
  title?:
    | string
    | React.ReactNode
    | ((isOpen: TMenuOpen["isOpen"]) => React.ReactNode);
  className?: ClassName;
  classNameButton?: ClassName;
  classNameIcon?: ClassName;
};

type TMenuBody = TMenuOpen & {
  bgColor: TMenu["bgColor"];
  position: TMenu["position"];
  children: TMenu["children"];
  className?: ClassName;
};

type TMenuButton = {
  title?: string;
  classNameButton?: TMenu["classNameButton"];
  classNameIcon?: TMenu["classNameIcon"];
  setIsOpen: TMenuOpen["setIsOpen"];
};
