import Image from "next/image";

import { NeonGradientCard } from "@/components/ui/neon-gradient-card";

export function ClosingBlock() {
  return (
    <section id="cierre" className="relative mt-6 sm:mt-14">
      <NeonGradientCard
        borderSize={1.5}
        borderRadius={24}
        neonColors={{ firstColor: "#c5f165", secondColor: "#1a3950" }}
        className="w-full"
        contentClassName="overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0f1d2a] via-[#0a141d] to-[#060d14] p-0 shadow-[0_24px_70px_rgba(2,10,16,0.55)]"
      >
        <div className="relative px-6 py-12 sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-14 h-64 w-64 rounded-full bg-primary/16 blur-3xl" />

          <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
            <p className="font-heading text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              ¿Y si la IA lo hace por ti?
            </p>

            <p className="mt-3 text-base font-medium uppercase tracking-[0.26em] text-primary sm:text-lg">
              Just Start
            </p>

            <div className="mt-8 flex flex-col items-center gap-3">
              <Image
                src="/logo-vena-digital.png"
                alt="Vena Digital"
                width={340}
                height={340}
                className="h-auto w-[160px] sm:w-[220px]"
                priority={false}
              />
              <span className="text-[10px] tracking-[0.08em] text-white/60 sm:text-xs">
                @VenaDigital ⎥® Derechos Reservados 2026
              </span>
            </div>
          </div>
        </div>
      </NeonGradientCard>
    </section>
  );
}
