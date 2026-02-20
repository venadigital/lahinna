"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { HeroContent, LandingMenuItem } from "@/lib/canonical-content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

type HeroMarketingProps = {
  content: HeroContent;
  menuItems: readonly LandingMenuItem[];
};

type HeroContentOnlyProps = {
  content: HeroContent;
};

function AvatarStack({ content }: HeroContentOnlyProps) {
  return (
    <div className="flex -space-x-3">
      {content.avatars.map((member, index) => (
        <Avatar
          className="size-13 border-2 border-primary bg-neutral-800"
          key={member.initials}
          style={{ zIndex: content.avatars.length - index }}
        >
          <AvatarImage alt={`Miembro ${index + 1}`} src={member.src} />
          <AvatarFallback className="bg-neutral-700 text-xs text-white">
            {member.initials}
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

function StatsMarquee({ content }: HeroContentOnlyProps) {
  return (
    <Marquee
      className="border-y border-white/10 bg-black/30 py-2 backdrop-blur-sm [--duration:30s] [--gap:2rem]"
      pauseOnHover
      repeat={4}
    >
      {content.stats.map((stat) => (
        <div className="flex items-center gap-3 whitespace-nowrap" key={stat.label}>
          <span className="font-mono text-sm font-bold tracking-wide text-primary">
            {stat.value}
          </span>
          <span className="font-mono text-sm font-medium uppercase tracking-[0.15em] text-white/70">
            {stat.label}
          </span>
          <span className="text-base">{stat.emoji}</span>
        </div>
      ))}
    </Marquee>
  );
}

export function HeroMarketing({ content, menuItems }: HeroMarketingProps) {
  const [titleLeft, titleRightRaw] = content.title.split("Implementación");
  const titleRight = titleRightRaw ? "Implementación" : "";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <section
      id={content.id}
      className="relative z-30 flex min-h-[90svh] w-full flex-col items-start justify-end sm:min-h-screen"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://res.cloudinary.com/doonkheo8/image/upload/v1770400411/img_16001.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-4 text-white sm:px-8 lg:px-16">
        <div className="space-y-4">
          <AvatarStack content={content} />
          <StatsMarquee content={content} />
        </div>
      </div>

      <div className="relative z-10 w-full px-4 pb-16 sm:px-8 sm:pb-24 lg:px-16 lg:pb-28">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end">
          <div className="w-full space-y-5 sm:w-1/2">
            <h1 className="font-heading text-4xl leading-[1.03] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {titleLeft}
              {titleRight && <span className="text-primary">{titleRight}</span>}
              <br />
              <span className="text-white">{content.subtitle}</span>
            </h1>

            <div ref={menuRef} className="relative z-50 inline-block">
              <Button
                type="button"
                onClick={() => setIsMenuOpen((value) => !value)}
                aria-expanded={isMenuOpen}
                aria-controls="sections-menu"
                className="h-auto rounded-none bg-primary py-0 pr-0 text-lg font-normal text-black hover:bg-primary/95"
              >
                <span className="px-4 py-3 sm:px-5">{content.ctaLabel}</span>
                <span className="border-l border-black/25 p-3">
                  <ArrowRight
                    className={cn(
                      "size-6 transition-transform",
                      isMenuOpen && "translate-x-0.5",
                    )}
                  />
                </span>
              </Button>

              <div
                id="sections-menu"
                className={cn(
                  "absolute left-0 z-40 mt-2 w-[min(92vw,480px)] overflow-hidden rounded-none border border-primary/50 bg-[#0a121a]/95 backdrop-blur",
                  "transition-all duration-200",
                  isMenuOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1 opacity-0",
                )}
              >
                <div className="border-b border-white/10 px-4 py-2 text-xs uppercase tracking-[0.14em] text-white/65">
                  Secciones
                  <ChevronDown className="ml-2 inline size-4 align-text-bottom" />
                </div>
                <div className="max-h-[55vh] overflow-y-auto p-2">
                  {menuItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="block rounded-none px-3 py-2 text-sm text-white/90 transition-colors hover:bg-primary/20 hover:text-primary"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2">
            <p className="text-base italic text-primary sm:text-right md:text-2xl">
              {content.objective}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
