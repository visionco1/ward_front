// components/ShareButton.tsx
import { useEffect, useRef, useState } from "react";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  LinkedinShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  LinkedinIcon,
} from "react-share";
import { FiShare2 } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  shareUrl: string;
  title?: string;
};

export const ShareButton = ({ shareUrl, title = "Check this out!" }: Props) => {
  const [show, setShow] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShow(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="absolute top-4 end-4 inline-block" ref={containerRef}>
      <button
        onClick={() => setShow((prev) => !prev)}
        className="text-gray-600 hover:text-black text-xl"
        aria-label="Share"
      >
        <FiShare2 />
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-2 mt-2 absolute end-0 z-10 bg-white p-3 rounded shadow border top-full"
          >
            <FacebookShareButton url={shareUrl} title={""}>
              <FacebookIcon size={32} round />
            </FacebookShareButton>
            <TwitterShareButton url={shareUrl} title={""}>
              <TwitterIcon size={32} round />
            </TwitterShareButton>
            <WhatsappShareButton url={shareUrl} title={""}>
              <WhatsappIcon size={32} round />
            </WhatsappShareButton>
            <LinkedinShareButton url={shareUrl}>
              <LinkedinIcon size={32} round />
            </LinkedinShareButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
