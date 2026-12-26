"use client";
import RotatingText from "@/components/RotatingText";
import { MotionConfig } from "motion/react";
import "./MainTitle.css";

const MainTitle: React.FC = () => {
  return (
    <header
      id="main"
      className="animate-fade-in px-4 pt-3 pb-5 text-center sm:pt-4 sm:pb-6"
    >
      <h1 className="main-title">
        <span className="whitespace-nowrap">{"</ JOAQUÍN"}</span>{" "}
        <span className="whitespace-nowrap">{"STECHINA >"}</span>
      </h1>
      <MotionConfig reducedMotion="user">
        <RotatingText
          texts={["Full-Stack Developer", "Designer", "Gamer", "Full time human"]}
          mainClassName="mt-2 h-[1.3em] justify-center font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.3] text-primary sm:mt-3"
          staggerFrom="last"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-110%" }}
          staggerDuration={0.025}
          splitLevelClassName="overflow-hidden"
          transition={{ type: "spring", damping: 30, stiffness: 400 }}
          rotationInterval={3000}
        />
      </MotionConfig>
    </header>
  );
};

export default MainTitle;
