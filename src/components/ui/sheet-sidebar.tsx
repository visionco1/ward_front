import ReactDOM from "react-dom";
import { cn } from "@utils/utils";
import { useEffect, useState } from "react";

export const SheetSidebar = ({
  open,
  children,
  setOpen,
  className,
  classNameParent,
  fullScreenY,
}: {
  open: boolean;
  children: React.ReactNode;
  setOpen: (e: boolean) => void;
  className?: ClassName;
  classNameParent?: ClassName;
  fullScreenY?: boolean;
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return ReactDOM.createPortal(
    <div
      className={cn(
        "fixed inset-0 w-0 z-50 overflow-hidden flex justify-end",
        open ? "w-full" : "delay-500",
        classNameParent,
        !fullScreenY && "pt-[--top-space]"
      )}
    >
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-0 bg-black/40 transition-all ease-linear duration-200 opacity-0",
          open && "opacity-1"
        )}
      ></div>

      <div
        className={cn(
          "z-50 bg-white h-full w-[300px] max-w-[80vw] transition-all ease-linear duration-200 translate-x-full rtl:-translate-x-full p-7 overflow-auto",
          className,
          open && "!translate-x-0"
        )}
      >
        {children}
      </div>
    </div>,
    document?.body
  );
};
