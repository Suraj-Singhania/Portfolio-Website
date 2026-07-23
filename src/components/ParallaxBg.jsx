import { useScroll, useSpring, useTransform } from "motion/react";
import { memo } from "react";
import { motion } from "motion/react";

const ParallaxBg = () => {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { damping: 30 });
  const planetsX = useTransform(x, [0, 0.5], ["0%", "-20%"]);
  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-y-hidden">
        {/* Background Sky */}
        <div
          className="absolute inset-0 w-full h-screen -z-50"
          style={{
            backgroundImage: "url(/assets/sky.jpg)",
            // backgroundPosition: "bottom",
            // backgroundSize: "cover",
          }}
        ></div>
        {/* Mountain 3 */}
        <div></div>
        {/* Planets */}
        <motion.div
          className="absolute inset-0 -z-30 sm:absolute sm:bottom-30 sm:left-70"
          style={{
            backgroundImage: "url(/assets/planets.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            x: planetsX,
          }}
        ></motion.div>
        {/* Mountain 2 */}
        <div></div>
        {/* Mountain 1 */}
        <div></div>
      </div>
      {/* Mo */}
    </section>
  );
};

export default memo(ParallaxBg);
