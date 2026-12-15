import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export const LINEN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface LinenRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export const LinenReveal: React.FC<LinenRevealProps> = ({
  children,
  className = "",
  delay = 0,
  y = 20,
  duration = 0.72,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: LINEN_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface BotanicalHairlineProps {
  className?: string;
  delay?: number;
  light?: boolean;
}

export const BotanicalHairline: React.FC<BotanicalHairlineProps> = ({
  className = "",
  delay = 0,
  light = false,
}) => {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, delay, ease: LINEN_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full ${light ? "bg-[#F4EFE8]/16" : "bg-[#DDD4C8]"} ${className}`}
    />
  );
};

export const ReadingThread: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left center" }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#9C6B5B]/85 pointer-events-none"
    />
  );
};

interface ClinicMonogramProps {
  className?: string;
}

export const ClinicMonogram: React.FC<ClinicMonogramProps> = ({ className = "w-7 h-7" }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path
      d="M12.5 25V11L23.5 25V11"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="6.8" r="1.1" fill="currentColor" opacity="0.75" />
  </svg>
);
