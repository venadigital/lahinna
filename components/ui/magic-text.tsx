"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

export interface MagicTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
}

interface WordProps {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: number[];
  wordClassName?: string;
}

const Word: React.FC<WordProps> = ({ children, progress, range, wordClassName }) => {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className={cn("relative mr-1 inline-block", wordClassName)}>
      <span className="absolute opacity-25">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
};

export const MagicText: React.FC<MagicTextProps> = ({
  text,
  className,
  wordClassName,
}) => {
  const container = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = text.split(" ");

  if (shouldReduceMotion) {
    return (
      <p
        className={cn(
          "text-base leading-relaxed text-slate-100 sm:text-[1.02rem]",
          className,
        )}
      >
        {text}
      </p>
    );
  }

  return (
    <p
      ref={container}
      className={cn(
        "flex flex-wrap text-base leading-relaxed text-slate-100 sm:text-[1.02rem]",
        className,
      )}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;

        return (
          <Word
            key={`${word}-${i}`}
            progress={scrollYProgress}
            range={[start, end]}
            wordClassName={wordClassName}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
};
