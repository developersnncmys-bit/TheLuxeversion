"use client";

import {
  AnimatePresence,
  motion,
  type Variants
} from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

// Slideshow editorial hero for /edit, using the typographic-poster
// layouts (asymmetric giant type on one side, refined column on the other)
// as the content of each auto-cycling slide.
//
//   01 · Chapter One — giant italic epigraph LEFT, column RIGHT
//   02 · Chapter Two — column LEFT, giant ATELIER PRIVÉ RIGHT
//   03 · In closing — centred italic declaration
//
// Auto-advance ~9s per slide; pause on hover; dots jump directly.
//
// Previous implementations preserved at `edit-hero-chapters.tsx`.

const SLIDE_DURATION_MS = 3500;
const SLIDES_COUNT = 3;

const stagger: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 }
  }
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
  }
};

export function EditHero() {
  const [index, setIndex] = useState(0);
  // `cycle` increments each time the slideshow wraps back to slide 1. It's
  // used as a `key` on the progress bar so the bar snaps back to 0 instantly
  // at the loop boundary instead of animating backwards.
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setIndex((i) => {
        const next = (i + 1) % SLIDES_COUNT;
        if (next === 0) setCycle((c) => c + 1);
        return next;
      });
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(t);
  }, [index]);

  return (
    <section
      className="relative overflow-hidden bg-ink text-chalk"
      aria-labelledby="edit-hero-heading"
    >
      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1500px] flex-col px-6 pt-32 pb-20 md:px-14 md:pt-44 md:pb-24">
        {/* ── Slide stage ─────────────────────────────────────────── */}
        <div className="relative flex flex-1 items-center">
          <AnimatePresence mode="wait">
            {index === 0 && <Slide key="slide-1"><SlideOne /></Slide>}
            {index === 1 && <Slide key="slide-2"><SlideTwo /></Slide>}
            {index === 2 && <Slide key="slide-3"><SlideThree /></Slide>}
          </AnimatePresence>
        </div>

        {/* ── Timeline only (no counter, no dots) ────────────────── */}
        <SlideNav index={index} cycle={cycle} />
      </div>
    </section>
  );
}

function Slide({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 flex items-center"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Slide 1 — Chapter One: centred hero composition
//   Small eyebrow + hairline → GIANT italic epigraph (hero) → lead
//   statement → body paragraph → pull quote. One dominant focal point.
// ─────────────────────────────────────────────────────────────────────────
function SlideOne() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
      <motion.p
        variants={fadeUp}
        className="text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]"
      >
        Chapter One — The Edit
      </motion.p>
      <motion.span
        variants={fadeUp}
        aria-hidden
        className="my-5 block h-px w-14 bg-chalk/40 md:my-6 md:w-20"
      />
      <motion.h1
        id="edit-hero-heading"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="font-display text-[clamp(2rem,4.75vw,4.25rem)] font-light italic leading-[1.02] tracking-[-0.02em] text-chalk [text-wrap:balance]"
      >
        Une certaine idée de la beauté.
      </motion.h1>
      <motion.p
        variants={fadeUp}
        className="mt-8 font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light leading-[1.3] text-chalk/90 [text-wrap:balance] md:mt-10"
      >
        The extraordinary, seen through a different lens.
      </motion.p>
      <motion.p
        variants={fadeUp}
        className="mt-4 max-w-xl font-display text-[clamp(0.8125rem,0.9vw,0.9375rem)] font-light leading-[1.6] text-chalk/70 md:mt-5"
      >
        Inspired by the interplay of art, design and the unexpected,
        THE&nbsp;EDIT brings together a considered ensemble of sculptural
        forms, objets d&rsquo;art and expressive silhouettes.
      </motion.p>
      <motion.p
        variants={fadeUp}
        className="mt-4 max-w-xl font-display text-[clamp(0.875rem,1vw,1.0625rem)] font-light italic leading-[1.5] text-chalk/85 md:mt-5"
      >
        “The House approaches the art of selection with the same
        discernment and artistic intention that define its design
        philosophy.”
      </motion.p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Slide 2 — Chapter Two (column LEFT, giant ATELIER PRIVÉ RIGHT)
// ─────────────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────────────
// Slide 2 — Chapter Two: centred hero composition
//   Small eyebrow + hairline → italic kicker → GIANT ATELIER PRIVÉ (hero) →
//   body paragraph → pull quote. Same rhythm as Slide 1 so the two feel
//   like two takes of the same hero format.
// ─────────────────────────────────────────────────────────────────────────
function SlideTwo() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
      <motion.p
        variants={fadeUp}
        className="text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]"
      >
        Chapter Two — Beyond the Edit
      </motion.p>
      <motion.span
        variants={fadeUp}
        aria-hidden
        className="my-5 block h-px w-14 bg-chalk/40 md:my-6 md:w-20"
      />
      <motion.p
        variants={fadeUp}
        className="font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.3] text-chalk/75"
      >
        A more intimate expression of artistry —
      </motion.p>
      <motion.h2
        id="atelier-prive-heading"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="mt-3 font-display text-[clamp(2.25rem,5.25vw,4.75rem)] font-semibold uppercase leading-[0.95] tracking-[0.07em] text-chalk md:mt-4"
      >
        Atelier Privé
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="mt-8 max-w-xl font-display text-[clamp(0.8125rem,0.9vw,0.9375rem)] font-light leading-[1.6] text-chalk/70 md:mt-10"
      >
        Through private commissions, the House conceives and crafts
        singular works — every nuance of form, scale, material and
        finish individually tailored to the architectural setting,
        aesthetic sensibility and personal vision of its patron.
      </motion.p>
      <motion.p
        variants={fadeUp}
        className="mt-4 max-w-xl font-display text-[clamp(0.875rem,1vw,1.0625rem)] font-light italic leading-[1.5] text-chalk/85 md:mt-5"
      >
        “An intimate dialogue between the House and the individual,
        where personal taste finds expression in a work of art entirely
        one&rsquo;s own.”
      </motion.p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Slide 3 — Closing (centred crescendo)
// ─────────────────────────────────────────────────────────────────────────
function SlideThree() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <motion.div
        variants={fadeUp}
        className="mb-6 flex items-center gap-4 md:mb-10 md:gap-6"
      >
        <span aria-hidden className="block h-px w-10 bg-chalk/50 md:w-16" />
        <span className="text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:text-[11px]">
          In closing
        </span>
        <span aria-hidden className="block h-px w-10 bg-chalk/50 md:w-16" />
      </motion.div>
      <motion.p
        variants={fadeUp}
        className="font-display text-[clamp(1.5rem,3vw,2.75rem)] font-light italic leading-[1.1] tracking-[-0.01em] text-chalk [text-wrap:balance]"
      >
        An expression of taste.
        <br />
        A celebration of individuality.
      </motion.p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Timeline slide indicator — one continuous hairline that fills across the
// FULL sequence of slides, not per slide. Slide 1 fills it to 1/3, slide 2
// to 2/3, slide 3 to full. At the loop boundary (cycle increments) the key
// changes and the bar snaps back to 0 ready to fill again.
// ─────────────────────────────────────────────────────────────────────────
function SlideNav({ index, cycle }: { index: number; cycle: number }) {
  return (
    <div className="mx-auto mt-10 w-full max-w-sm md:mt-12 md:max-w-md">
      <div className="relative h-px w-full overflow-hidden bg-chalk/20">
        <motion.div
          key={cycle}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: (index + 1) / SLIDES_COUNT }}
          transition={{
            duration: SLIDE_DURATION_MS / 1000,
            ease: "linear"
          }}
          style={{ transformOrigin: "left" }}
          className="h-full w-full bg-chalk"
        />
      </div>
    </div>
  );
}
