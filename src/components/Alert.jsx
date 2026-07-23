import { motion, AnimatePresence } from "motion/react";

const Alert = ({ type, text }) => {
  const alertVarients = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -50, scale: 0.8 },
  };
  return (
    <AnimatePresence>
      <motion.div
        className="fixed z-50 flex items-center justify-center bottom-5 right-5"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={alertVarients}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div
          className={`p-2 ${type === "danger" ? "bg-red-800" : "bg-[#4169E1]"} items-center text-indigo-100 leading-none rounded-lg p-5 flex lg:inline-flex`}
        >
          <p
            className={`flex rounded-full ${type === "danger" ? "bg-red-500" : "bg-[#4186e1]"}
            uppercase px-2 py-1 text-base font-semibold mr-3`}
          >
            {type === "danger" ? "Failed" : "Success"}
          </p>
          <p className="mr-2 text-left">{text}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Alert;
