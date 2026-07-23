import { motion } from "motion/react";

const LinkedlnBtn = () => {
  return (
    <motion.button
      onClick={() => {
        window.open("https://www.linkedin.com/in/suraj-kumar-118354319");
      }}
      type="button"
      className="relative px-6 py-4 text-sm text-center rounded-full bg-primary cursor-pointer overflow-hidden md:text-base liquid-glass-button"
      whileHover={{
        scale: 1.1,
        y: -2,
      }}
      whileTap={{ scale: 0.7 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        mass: 0.9,
      }}
    >
      <div className="flex items-center gap-2 whitespace-nowrap text-base md:text-lg">
        Connect on
        <motion.img
          src="/assets/socials/linkedIn.svg"
          alt="LinkedIn"
          className="w-5 h-5"
          whileHover={{ x: 2 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 18,
          }}
        />
      </div>
    </motion.button>
  );
};

export default LinkedlnBtn;
