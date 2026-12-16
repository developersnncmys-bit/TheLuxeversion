"use client";

// BACKUP — pinned 3-chapter crossfade implementation.
//
// This is the previous /edit hero: a 450vh sticky container that crossfades
// between three panels (Chapter 1 / Chapter 2 / Declaration) with a chapter
// indicator in the corner. Replaced on 2026-12-16 at client request with a
// single-scroll layout (see `edit-hero.tsx`).
//
// To revert:
//   1. In `app/edit/page.tsx`, swap
//        import { EditHero } from "@/components/edit/edit-hero";
//      for
//        import { EditHero } from "@/components/edit/edit-hero-chapters";
//   2. Done. This file is otherwise unreferenced.

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants
} from "framer-motion";
import { useRef, type ReactNode } from "react";

const stagger: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
  }
};

export function EditHero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"]
  });

  // Two-panel crossfade (Panel 3 "In Closing" removed per client request).
  //   0.00 → 0.47  Panel 1 dwells
  //   0.47 → 0.50  crossfade 1 → 2
  //   0.50 → 1.00  Panel 2 dwells, then wrapper ends and the next section
  //                (EditIntro) flows up immediately.
  const p1Opacity = useTransform(scrollYProgress, [0, 0.47, 0.5, 1.0], [1, 1, 0, 0]);
  const p2Opacity = useTransform(scrollYProgress, [0, 0.47, 0.5, 1.0], [0, 0, 1, 1]);

  const p1Y = useTransform(scrollYProgress, [0, 0.47, 0.5, 1.0], [0, 0, -16, -16]);
  const p2Y = useTransform(scrollYProgress, [0, 0.47, 0.5, 1.0], [16, 16, 0, 0]);

  const panelLabel = useTransform(scrollYProgress, (v) => {
    const i = v >= 0.5 ? 1 : 0;
    return String(i + 1).padStart(2, "0");
  });

  return (
    <div
      ref={wrapperRef}
      className="relative bg-ink text-chalk"
      style={{ height: "300vh" }}
      aria-labelledby="edit-hero-heading"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div className="pointer-events-none absolute right-6 top-24 z-20 flex items-baseline gap-2 text-[10px] uppercase tracking-[0.32em] text-chalk/60 md:right-14 md:top-32 md:text-[11px]">
          <motion.span className="text-chalk">{panelLabel}</motion.span>
          <span className="text-chalk/35">/</span>
          <span className="text-chalk/50">02</span>
        </div>

        <CrossfadePanel opacity={p1Opacity} y={p1Y}>
          <Panel1 />
        </CrossfadePanel>
        <CrossfadePanel opacity={p2Opacity} y={p2Y}>
          <Panel2 />
        </CrossfadePanel>

        <ScrollHint scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}

function Panel1() {
  return (
    <div className="grid h-full grid-cols-1 items-center gap-y-10 pt-[10vh] md:grid-cols-12 md:gap-x-16 md:pt-[16vh]">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="md:col-span-5 md:col-start-1"
      >
        <motion.p
          variants={fadeUp}
          className="text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]"
        >
          Chapter One — The Edit
        </motion.p>
        <motion.span
          variants={fadeUp}
          aria-hidden
          className="my-6 block h-px w-14 bg-chalk/40 md:my-8 md:w-20"
        />
        <motion.h1
          id="edit-hero-heading"
          variants={fadeUp}
          className="font-display text-[clamp(1.75rem,3.8vw,3.25rem)] font-light italic leading-[1.1] tracking-[-0.01em] text-chalk [text-wrap:balance]"
        >
          Une certaine idée de la beauté.
        </motion.h1>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="md:col-span-6 md:col-start-7"
      >
        <motion.p
          variants={fadeUp}
          className="font-display text-[clamp(1.5rem,2.5vw,2.25rem)] font-light leading-[1.2] tracking-[-0.005em] text-chalk [text-wrap:balance]"
        >
          The extraordinary, seen through a different lens.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-8 font-display text-[clamp(1rem,1.2vw,1.125rem)] font-light leading-[1.65] text-chalk md:mt-10"
        >
          Inspired by the interplay of art, design and the unexpected, THE EDIT brings together a considered ensemble of sculptural forms, objets d&rsquo;art and expressive silhouettes.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 flex items-start gap-4 border-l border-chalk/30 pl-5 md:mt-10"
        >
          <p className="font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.45] text-chalk">
            The House approaches the art of selection with the same discernment and artistic intention that define its design philosophy.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Panel2() {
  return (
    <div className="flex h-full flex-col justify-between gap-10 md:gap-16">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col items-start"
      >
        <motion.p
          variants={fadeUp}
          className="text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]"
        >
          Chapter Two — Beyond the Edit
        </motion.p>
        <motion.span
          variants={fadeUp}
          aria-hidden
          className="my-5 block h-px w-14 bg-chalk/40 md:my-7 md:w-20"
        />
        <motion.p
          variants={fadeUp}
          className="mb-3 font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.4] text-chalk/70 md:mb-5"
        >
          A more intimate expression of artistry —
        </motion.p>
        <motion.h2
          id="atelier-prive-heading"
          variants={fadeUp}
          className="font-display text-[clamp(1.75rem,3.8vw,3.25rem)] font-semibold uppercase leading-[0.95] tracking-[0.12em] text-chalk"
        >
          Atelier Privé
        </motion.h2>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-16"
      >
        <motion.div variants={fadeUp} className="md:col-span-6 md:col-start-1">
          <p className="font-display text-[clamp(1rem,1.2vw,1.125rem)] font-light leading-[1.65] text-chalk">
            Through private commissions, the House conceives and crafts singular works — every nuance of form, scale, material and finish individually tailored to the architectural setting, aesthetic sensibility and personal vision of its patron.
          </p>
        </motion.div>
        <motion.div
          variants={fadeUp}
          className="flex items-start gap-4 border-l border-chalk/30 pl-5 md:col-span-5 md:col-start-8"
        >
          <p className="font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.45] text-chalk">
            An intimate dialogue between the House and the individual, where personal taste finds expression in a work of art entirely one&rsquo;s own.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function CrossfadePanel({
  opacity,
  y,
  children
}: {
  opacity: MotionValue<number>;
  y: MotionValue<number>;
  children: ReactNode;
}) {
  return (
    <motion.section
      style={{ opacity, y }}
      className="absolute inset-0 flex items-center px-6 py-24 md:px-20 md:py-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">{children}</div>
    </motion.section>
  );
}

function ScrollHint({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-chalk/50 md:bottom-10"
    >
      <span>Scroll</span>
      <span aria-hidden className="block h-px w-12 bg-chalk/40" />
    </motion.div>
  );
}
