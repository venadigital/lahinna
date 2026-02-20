"use client";

import { CircleDollarSign, Landmark, WalletCards } from "lucide-react";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/lib/utils";

export type InvestmentPricingCardProps = {
  heading: string;
  lines: readonly string[];
};

function PaymentSwitch({
  onSwitch,
  className,
}: {
  onSwitch: (value: "partial" | "advance") => void;
  className?: string;
}) {
  const [selected, setSelected] = useState<"partial" | "advance">("partial");

  const handleSwitch = (value: "partial" | "advance") => {
    setSelected(value);
    onSwitch(value);
  };

  return (
    <div
      className={cn(
        "flex w-full justify-start sm:w-auto sm:justify-end",
        className,
      )}
    >
      <div className="relative z-10 flex w-full rounded-full border border-white/15 bg-white/10 p-1 sm:w-fit">
        <button
          type="button"
          onClick={() => handleSwitch("partial")}
          aria-pressed={selected === "partial"}
          className={cn(
            "relative z-10 h-10 w-1/2 cursor-pointer rounded-full px-3 py-1 text-sm font-medium transition-colors sm:h-11 sm:w-auto sm:px-5",
            selected === "partial"
              ? "text-black"
              : "text-white/75 hover:text-white",
          )}
        >
          {selected === "partial" && (
            <motion.span
              layoutId="investment-switch"
              className="absolute left-0 top-0 h-full w-full rounded-full border border-primary/80 bg-primary shadow-[0_2px_18px_rgba(189,240,110,0.45)]"
              transition={{ type: "spring", stiffness: 500, damping: 36 }}
            />
          )}
          <span className="relative">Pago parcial</span>
        </button>

        <button
          type="button"
          onClick={() => handleSwitch("advance")}
          aria-pressed={selected === "advance"}
          className={cn(
            "relative z-10 h-10 w-1/2 cursor-pointer rounded-full px-3 py-1 text-sm font-medium transition-colors sm:h-11 sm:w-auto sm:px-5",
            selected === "advance"
              ? "text-black"
              : "text-white/75 hover:text-white",
          )}
        >
          {selected === "advance" && (
            <motion.span
              layoutId="investment-switch"
              className="absolute left-0 top-0 h-full w-full rounded-full border border-primary/80 bg-primary shadow-[0_2px_18px_rgba(189,240,110,0.45)]"
              transition={{ type: "spring", stiffness: 500, damping: 36 }}
            />
          )}
          <span className="relative">Descuento x pago anticipado</span>
        </button>
      </div>
    </div>
  );
}

export function InvestmentPricingCard({ heading, lines }: InvestmentPricingCardProps) {
  const [mode, setMode] = useState<"partial" | "advance">("partial");

  const parsed = useMemo(() => {
    const amount = lines.find((line) => line.includes("COP $") && line.includes("Diagnóstico")) || "";
    const payment = lines.find((line) => line.startsWith("Forma de pago:")) || "";
    const discount =
      lines.find((line) => line.startsWith("Descuento por 100% pago anticipado:")) ||
      "";
    const start = lines.find((line) => line.startsWith("Inicio estimado:")) || "";
    return { amount, payment, discount, start };
  }, [lines]);

  const amountMatch = parsed.amount.match(/^(.*):\s*(COP \$)\s*([\d\.\,]+)$/);
  const paymentMatch = parsed.payment.match(
    /^(Forma de pago:\s*)(\d+%\s*inicio)\s*\/\s*(\d+%\s*entrega)$/i,
  );
  const discountMatch = parsed.discount.match(
    /^(Descuento por 100% pago anticipado:\s*)(\$\s*[\d\.\,]+)/,
  );
  const discountLabel = discountMatch?.[1].trim() ?? parsed.discount.replace(/\$\s*[\d\.\,]+/, "").trim();
  const startNote = parsed.start.match(/\(.*\)/)?.[0] ?? "(según agenda y entrega de insumos)";
  const startLabel = "Inicio estimado: 4 semana febrero 2026";
  const advanceAmount = discountMatch?.[2].replace(/^\$\s*/, "").trim();
  const mainCurrency = mode === "advance" && advanceAmount ? amountMatch?.[2] ?? "COP $" : amountMatch?.[2];
  const mainAmount = mode === "advance" && advanceAmount ? advanceAmount : amountMatch?.[3];

  const revealVariants = {
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.45,
      },
    },
    hidden: {
      filter: "blur(8px)",
      y: 18,
      opacity: 0,
    },
  };

  return (
    <div className="space-y-4">
      <article className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h3 className="font-heading text-3xl leading-tight text-white sm:text-4xl">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.12}
            staggerFrom="first"
            reverse
            containerClassName="justify-start"
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 34,
              delay: 0,
            }}
          >
            {heading}
          </VerticalCutReveal>
        </h3>

        <PaymentSwitch onSwitch={setMode} className="shrink-0" />
      </article>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={revealVariants}
      >
        <Card className="relative overflow-hidden rounded-2xl border border-primary/35 bg-gradient-to-b from-[#121f2b] to-[#0b141d] text-white shadow-[0_16px_50px_rgba(5,14,22,0.45)]">
          <CardHeader className="pb-3">
              <div className="space-y-2">
                {amountMatch ? (
                  <div className="space-y-1">
                    <p className="text-lg leading-snug text-white/95 sm:text-xl">
                      <span className="text-white/88">{amountMatch[1]}</span>{" "}
                      <span
                        className={cn(
                          "font-extrabold tracking-wide",
                          mode === "partial" ? "text-primary" : "text-emerald-200",
                        )}
                      >
                        {mainCurrency}
                      </span>
                    </p>
                    <p
                      className={cn(
                        "text-5xl font-black leading-none tracking-tight sm:text-6xl",
                        mode === "partial" ? "text-primary" : "text-emerald-200",
                      )}
                    >
                      {mainAmount}
                    </p>
                  </div>
                ) : (
                  <p className="text-lg leading-snug text-white/95 sm:text-xl">{parsed.amount}</p>
                )}
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-3">
              {mode === "partial" && (
                <div
                  className={cn(
                    "flex items-start gap-3 rounded-xl border border-white/12 bg-black/15 p-3",
                    "border-primary/40 bg-primary/10",
                  )}
                >
                  <WalletCards className="mt-0.5 size-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                    {paymentMatch ? (
                      <>
                        <span className="text-white/88">{paymentMatch[1]}</span>
                        <span className="font-bold text-primary">{paymentMatch[2]}</span>
                        <span className="text-white/80"> / </span>
                        <span className="font-bold text-emerald-200">{paymentMatch[3]}</span>
                      </>
                    ) : (
                      parsed.payment
                    )}
                  </p>
                </div>
              )}

              {mode === "advance" && (
                <div className="flex items-start gap-3 rounded-xl border border-primary/40 bg-primary/10 p-3">
                  <CircleDollarSign className="mt-0.5 size-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-white/90 sm:text-base">
                    <span className="text-white/88">{discountLabel}</span>
                  </p>
                </div>
              )}

              <div className="flex items-start gap-3 rounded-xl border border-white/12 bg-black/15 p-3">
                <Landmark className="mt-0.5 size-5 shrink-0 text-white/80" />
                <div className="space-y-1 text-sm leading-relaxed text-white/90 sm:text-base">
                  <p>{startLabel}</p>
                  <p className="text-white/75">{startNote}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
