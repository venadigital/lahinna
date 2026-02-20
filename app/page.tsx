import { ClosingBlock } from "@/components/landing/closing-block";
import { TimelineSections } from "@/components/landing/timeline-sections";
import { HeroMarketing } from "@/components/ui/hero-marketing";
import {
  HERO_CONTENT,
  LANDING_MENU_ITEMS,
  LANDING_SECTIONS,
} from "@/lib/canonical-content";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050e16] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_12%_14%,rgba(186,255,120,0.22),transparent_34%),radial-gradient(circle_at_86%_7%,rgba(105,180,250,0.22),transparent_36%),linear-gradient(180deg,#071220_0%,#08111c_52%,#070d16_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(120deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:120px_120px] opacity-20" />

      <HeroMarketing content={HERO_CONTENT} menuItems={LANDING_MENU_ITEMS} />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 sm:px-8 lg:px-14">
        <TimelineSections sections={LANDING_SECTIONS} />
        <ClosingBlock />
      </main>
    </div>
  );
}
