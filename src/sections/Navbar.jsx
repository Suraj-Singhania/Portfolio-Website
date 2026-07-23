import { useState } from "react";
import { motion } from "motion/react";

function Navigation() {
  return (
    <ul className="nav-ul">
      <motion.li
        className="liquid-glass-button"
        whileTap={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.9,
        }}
        whileHover={{
          scale: 1.1,
          y: -2,
        }}
      >
        <a href="#about" className="nav-link ">
          About
        </a>
      </motion.li>
      <motion.li
        className="liquid-glass-button"
        whileTap={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.9,
        }}
        whileHover={{
          scale: 1.1,
          y: -2,
        }}
      >
        <a href="#project" className="nav-link">
          Projects
        </a>
      </motion.li>
      <motion.li
        className="liquid-glass-button"
        whileTap={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.9,
        }}
        whileHover={{
          scale: 1.1,
          y: -2,
        }}
      >
        <a href="#work" className="nav-link">
          Work Experience
        </a>
      </motion.li>
      <motion.li
        className="liquid-glass-button "
        whileTap={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.9,
        }}
        whileHover={{
          scale: 1.1,
          y: -2,
        }}
      >
        <a href="#profile" className="nav-link ">
          Profiles
        </a>
      </motion.li>
      <motion.li
        className="liquid-glass-button"
        whileTap={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          mass: 0.9,
        }}
        whileHover={{
          scale: 1.1,
          y: -2,
        }}
      >
        <a href="#contact" className="nav-link">
          Contact
        </a>
      </motion.li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40 ">
      <div className="mx-auto c-space sm: max-w-7xl ">
        <div className="flex items-center justify-between py-2 sm:py-0 ">
          <div className="flex">
            <a href="/">
              <img
                src="./public/photo.png"
                alt="Suraj Logo"
                className="w-8 md:w-9 mx-1 sm:mx-2"
              />
            </a>
            <h1 className="text-2xl md:text-3xl font-bold transition-colors text-neutral-400 hover:text-white pr-2">
              Suraj K.
            </h1>
          </div>
          <button
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            className="flex cursor-pointer text-neutral-500 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={
                isOpen
                  ? "./public/assets/close.svg"
                  : "./public/assets/menu.svg"
              }
              className="w-7"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex ">
            <Navigation />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden "
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 4, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 1 }}
        >
          <nav className="pb-5">
            <Navigation />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
