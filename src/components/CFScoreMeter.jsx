import { useInView } from "motion/react";
import { useRef } from "react";
import AnimatedCounter from "./AnimatedCounter";
import VisitSite from "./VisitSite";

const TargetIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
  </svg>
);

const TrophyIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M17 5h3v2a4 4 0 0 1-4 4h-1" />
    <path d="M7 5H4v2a4 4 0 0 0 4 4h1" />
  </svg>
);

const CFScoreMeter = () => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { amount: 0.45 });
  const rating = 630;
  const maxRating = 3000;
  const solved = 15;
  const progress = (rating / maxRating) * 100;
  const radius = 55;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      ref={cardRef}
      className="flex w-full flex-col rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl md:p-2"
    >
      <h3 className="ml-4 mt-2 mb-2 text-xl font-semibold">CodeForces</h3>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-center">
          <div className="relative h-25 w-25 md:h-32 md:w-32">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full -rotate-90"
              aria-label="LeetCode rating progress"
            >
              <circle
                cx="60"
                cy="60"
                r={radius}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                stroke="#facc15"
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={
                  circumference - (circumference * progress) / 100
                }
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <AnimatedCounter
                start={isInView}
                value={rating}
                className="text-2xl font-bold md:text-3xl"
              />
              <span className="text-sm text-zinc-400 md:text-md">Rating</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-white/5 p-2 text-center">
            <TargetIcon className="mx-auto mb-2 h-4 w-4 text-yellow-400 md:h-5 md:w-5" />
            <p className="text-base font-bold md:text-xl">
              <AnimatedCounter start={isInView} value={solved} suffix="+" />
            </p>
            <p className="text-sm text-neutral-300">Problems</p>
          </div>

          <div className="rounded-xl bg-white/5 p-2 text-center">
            <TrophyIcon className="mx-auto mb-2 h-4 w-4 text-yellow-400 md:h-5 md:w-5" />
            <p className="text-base font-bold md:text-xl">Newbie</p>
            <p className="text-sm text-neutral-300">Ranked </p>
          </div>
        </div>
      </div>
      <VisitSite
        name="CodeForces"
        href="https://codeforces.com/profile/SuRaJ-KuMaR"
      />
    </div>
  );
};

export default CFScoreMeter;
