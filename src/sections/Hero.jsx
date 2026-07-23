import { memo } from "react";
import HeroText from "../components/HeroText";
import ParallaxBg from "../components/ParallaxBg";
import { Canvas } from "@react-three/fiber";
import { LostProgrammer } from "../components/LostProgrammer";
import { useMediaQuery } from "react-responsive";
import { Float } from "@react-three/drei";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const sceneKey = isMobile ? "mobile" : "desktop";
  const camera = isMobile
    ? { position: [-0.5, -1, 2.5] }
    : { position: [0.5, -1.5, 5] };
  const modelProps = isMobile
    ? { scale: 1.04, position: [0, -0.37, 0.1] }
    : { scale: 1.85, position: [0.7, -0.2, 0.1] };
  return (
    <section className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden">
      <HeroText />
      <ParallaxBg />
      <figure
        className="absolute inset-0"
        style={{
          width: "100vw",
          height: "100vh",
        }}
      >
        <Canvas key={sceneKey} camera={camera}>
          <Float>
            <LostProgrammer {...modelProps} />
          </Float>
        </Canvas>
      </figure>
    </section>
  );
};

export default memo(Hero);
