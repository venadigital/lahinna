"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

export interface TimelineEntry {
  id: string;
  title: string;
  content: React.ReactNode;
}

type TimelineProps = {
  data: readonly TimelineEntry[];
};

export function Timeline({ data }: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const recalculateHeight = useCallback(() => {
    if (!timelineRef.current) {
      return;
    }

    const rect = timelineRef.current.getBoundingClientRect();
    setHeight(rect.height);
  }, []);

  useEffect(() => {
    recalculateHeight();

    const onResize = () => {
      recalculateHeight();
    };

    window.addEventListener("resize", onResize);

    let observer: ResizeObserver | null = null;
    if (timelineRef.current && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => recalculateHeight());
      observer.observe(timelineRef.current);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
    };
  }, [recalculateHeight, data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 12%", "end 55%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.12], [0.1, 1]);

  return (
    <section ref={containerRef} className="w-full">
      <div ref={timelineRef} className="relative mx-auto max-w-6xl pb-8 sm:pb-20">
        {data.map((item, index) => (
          <article
            key={item.id}
            id={item.id}
            className="relative scroll-mt-28 pt-10 sm:pt-14 md:flex md:gap-8 md:pt-26 lg:gap-10"
          >
            <div className="absolute left-0 top-11 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-primary/35 bg-[#08121c]/95 shadow-[0_0_18px_rgba(0,0,0,0.25)] sm:hidden">
              <div className="h-4 w-4 rounded-full border border-primary/65 bg-primary/70" />
            </div>

            <div className="hidden sm:sticky sm:top-28 sm:z-20 sm:flex sm:w-full sm:max-w-[190px] sm:self-start md:max-w-[220px] lg:max-w-[280px]">
              <div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-primary/35 bg-[#08121c]/95 shadow-[0_0_18px_rgba(0,0,0,0.25)]">
                <div className="h-4 w-4 rounded-full border border-primary/65 bg-primary/70" />
              </div>
              <h2 className="pl-20 font-heading text-3xl leading-tight tracking-tight text-white/82 md:text-[2.2rem] lg:text-4xl">
                {item.title}
              </h2>
            </div>

            <div className="relative w-full pl-12 pr-1 sm:pl-16 md:pl-3">
              <h2 className="mb-4 block font-heading text-3xl leading-tight text-white/85 sm:hidden">
                {item.title}
              </h2>
              <div
                className={
                  index % 2 === 0
                    ? "rounded-3xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-md md:p-7"
                    : "rounded-3xl border border-primary/20 bg-white/[0.06] p-5 backdrop-blur-md md:p-7"
                }
              >
                {item.content}
              </div>
            </div>
          </article>
        ))}

        <div
          style={{ height: `${height}px` }}
          className="pointer-events-none absolute left-[1.45rem] top-0 w-[2px] overflow-hidden bg-gradient-to-b from-transparent via-white/20 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
          aria-hidden="true"
        >
          <motion.div
            style={{
              height: shouldReduceMotion ? `${height}px` : heightTransform,
              opacity: shouldReduceMotion ? 1 : opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-primary via-primary/70 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
