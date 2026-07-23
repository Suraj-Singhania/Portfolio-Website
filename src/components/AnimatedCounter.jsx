import { animate } from "motion/react";
import { useEffect, useState } from "react";

const AnimatedCounter = ({
  value,
  start = false,
  duration = 2,
  suffix = "",
  className = "",
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [duration, start, value]);

  return (
    <span className={className}>
      {displayValue}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
