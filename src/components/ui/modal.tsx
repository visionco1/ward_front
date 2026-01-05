import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoCloseSharp } from "react-icons/io5";
import { cn } from "@utils/utils";
import { isFunction } from "@utils/helpers";
import { Loading } from "./Loading";

export const Modal = ({
  body,
  footer,
  button,
  checkOpen,
  onClose,
  titleHead,
  TitleButton,
  classNameContainer,
  classNameModal,
  classNameContent,
  classNameHead,
  classNameBody,
  scrollBodyRemove = true,
  open = false,
  loading = false,
  closeOnClickOut,
}: TModal) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (open || open == false) setIsOpen(open);
  }, [open]);

  useEffect(() => {
    if (!isOpen && onClose) onClose();

    if (checkOpen) checkOpen(isOpen);

    if (scrollBodyRemove) document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, checkOpen, scrollBodyRemove]);

  return (
    <div className={classNameContainer ?? ""}>
      {button
        ? button({ isOpen, setIsOpen })
        : TitleButton && (
            <button type="button" onClick={() => setIsOpen(true)}>
              {TitleButton ?? ""}
            </button>
          )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              "fixed z-50 inset-0 pt-[130px] pb-[40px]",
              classNameModal
            )}
          >
            {/* start bg */}
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => closeOnClickOut && setIsOpen(false)}
            ></div>

            {/* start content */}
            <div
              className={cn(
                "relative flex flex-col max-h-full max-w-max mx-auto bg-white rounded-md [&>*]:p-3",
                classNameContent
              )}
            >
              {/* start loading */}
              {loading && <Loading />}

              {/* start head */}
              <div
                className={cn(
                  "flex justify-between",
                  titleHead && "border-b",
                  classNameHead
                )}
              >
                <div>{titleHead ?? ""}</div>
                <button type="button" onClick={() => setIsOpen(false)}>
                  <IoCloseSharp />
                </button>
              </div>

              {/* start body */}
              <div
                className={cn(
                  "relative flex flex-col gap-4 flex-1 overflow-auto",
                  classNameBody
                )}
              >
                {isFunction(body) ? body({ isOpen, setIsOpen }) : body}
              </div>

              {/* start footer */}
              {footer && (
                <div
                  className={cn(
                    "relative flex gap-2 justify-end",
                    classNameBody
                  )}
                >
                  {isFunction(footer) ? footer({ isOpen, setIsOpen }) : footer}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

type TMState = {
  isOpen: boolean;
  setIsOpen: (e: boolean) => void;
};

type TModalClassName = Partial<
  Record<
    | "classNameContainer"
    | "classNameModal"
    | "classNameContent"
    | "classNameHead"
    | "classNameBody",
    ClassName | null | undefined
  >
>;

type TModal = {
  titleHead?: string | React.ReactNode;
  TitleButton?: string;
  button?: ({ isOpen, setIsOpen }: TMState) => React.ReactNode;
  checkOpen?: (isOpen: TMState["isOpen"]) => void;
  onClose?: () => void;
  body: (({ isOpen, setIsOpen }: TMState) => React.ReactNode) | string;
  footer?: (({ isOpen, setIsOpen }: TMState) => React.ReactNode) | string;
  scrollBodyRemove?: boolean;
  open?: boolean;
  loading?: boolean;
  closeOnClickOut?: boolean;
} & TModalClassName;
