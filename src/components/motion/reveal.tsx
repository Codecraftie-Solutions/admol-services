"use client";

import { motion, type Variants } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag = "div" | "section" | "ul" | "li" | "p" | "h1" | "h2" | "figure" | "article";

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 24,
  className,
}: {
  children: React.ReactNode;
  as?: Tag;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

const group: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

/** Staggers the entrance of its <RevealItem> children. */
export function RevealGroup({
  children,
  as = "ul",
  stagger = 0.08,
  className,
}: {
  children: React.ReactNode;
  as?: Tag;
  stagger?: number;
  className?: string;
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={group}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  as = "li",
  className,
}: {
  children: React.ReactNode;
  as?: Tag;
  className?: string;
}) {
  const Component = motion[as];
  return (
    <Component className={className} variants={item}>
      {children}
    </Component>
  );
}

/** Wipes an image (or any block) into view from the bottom edge, with a slight settle in scale. */
export function ImageReveal({
  children,
  className,
  delay = 0,
  radius = "1.25rem",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  radius?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: `inset(18% 0% 0% 0% round ${radius})`, opacity: 0.4 }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius})`, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
