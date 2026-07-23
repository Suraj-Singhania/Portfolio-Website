import { motion } from "motion/react";

const VisitSite = ({ name, href }) => {
  const hasHref = Boolean(href);

  const handleVisit = () => {
    if (!hasHref) return;

    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mt-3 w-full">
      <motion.button
        onClick={handleVisit}
        type="button"
        disabled={!hasHref}
        aria-label={name ? `Visit ${name}` : "Visit site"}
        className={`relative flex w-full! items-center justify-center overflow-hidden rounded-full px-6 py-4 text-center text-sm md:text-base liquid-glass-button ${
          hasHref
            ? "cursor-pointer bg-primary"
            : "cursor-not-allowed bg-primary/50 opacity-60"
        }`}
        style={{ width: "100%" }}
        whileHover={hasHref ? { scale: 1.02, y: -2 } : undefined}
        whileTap={hasHref ? { scale: 0.98 } : undefined}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.9,
        }}
      >
        <div className="flex w-full items-center justify-center gap-2 whitespace-nowrap text-base md:text-lg">
          {name ? `Visit ${name}` : "Visit Site"}
          <motion.img
            src="/assets/arrow-up.svg"
            alt="Visit site"
            className="w-5 h-5"
            whileHover={hasHref ? { x: 2 } : undefined}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
            }}
          />
        </div>
      </motion.button>
    </div>
  );
};

export default VisitSite;
