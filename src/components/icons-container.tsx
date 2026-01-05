import { motion } from "framer-motion";
import { Container, TContainer } from "./ui/container";
import { CiMedicalCross } from "react-icons/ci";
import { FaStethoscope } from "react-icons/fa6";
import { cn } from "@utils/utils";

export const IconsContainer = ({ className }: TContainer) => {
  return (
    <Container
      className={cn(
        "absolute top-44 left-2/4 -translate-x-1/2 flex justify-between",
        className
      )}
    >
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        <CiMedicalCross className="text-[85px] text-secondary/20 rotate-12 -translate-x-28" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <FaStethoscope className="text-[85px] text-primary/50 rotate-12 translate-x-28 -translate-y-36" />
      </motion.div>
    </Container>
  );
};
