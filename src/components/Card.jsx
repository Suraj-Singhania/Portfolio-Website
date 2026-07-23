import { memo } from "react";
import { motion } from "motion/react";

const Card = ({ style, image, text, containerRef }) => {
  return image && !text ? (
    <motion.img
      className="absolute w-15 cursor-grab scale-85 md:scale-110"
      src={image}
      style={style}
      whileHover={{ scale: 1.1 }}
      drag
      dragSnapToOrigin
      dragConstraints={containerRef}
      dragElastic={0.6}
      dragMomentum={false}
      dragTransition={{
        bounceStiffness: 220,
        bounceDamping: 10,
      }}
    />
  ) : (
    <motion.div
      className="absolute px-2 py-2 text-m text-center rounded-full 
      ring ring-gray-700 font-normal bg-storm cursor-grab md:text-lg md:font-medium md:tracking-widest md:px-5 md:py-4"
      text={text}
      style={style}
      whileHover={{ scale: 1.1 }}
      drag
      dragSnapToOrigin
      dragConstraints={containerRef}
      dragElastic={0.6}
      dragMomentum={false}
      dragTransition={{
        bounceStiffness: 220,
        bounceDamping: 10,
      }}
    >
      {text}
    </motion.div>
  );
};

export default memo(Card);
