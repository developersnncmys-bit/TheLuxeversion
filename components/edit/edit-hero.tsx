"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants
} from "framer-motion";
import { useRef, type ReactNode } from "react";

// Three-panel editorial sequence for /edit with scroll-driven word reveal.
//
// Layout mechanism:
//   - Outer wrapper reserves 300vh of scroll.
//   - Sticky `h-svh` container pins to the viewport.
//   - Three panels stack absolutely; only one is visible at a time via
//     opacity (no horizontal translate, no edge bleed).
//
// Dwell map (progress 0 → 1 across the 300vh wrapper):
//   0.00 → 0.30  Panel 1 dwells (~90vh)
//   0.30 → 0.33  crossfade 1 → 2 (~9vh)
//   0.33 → 0.60  Panel 2 dwells (~81vh)
//   0.60 → 0.63  crossfade 2 → 3 (~9vh)
//   0.63 → 1.00  Panel 3 dwells (~111vh)
//
// Inside each panel's dwell, descriptive paragraphs (body copy + pull
// quotes + the closing declaration) reveal word-by-word — unrevealed words
// hold at 0.18 opacity, revealed words at 1.0. This matches the ChapterRoom
// pattern on the home page.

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

  // Panel opacities — crossfade, no translate
  const p1Opacity = useTransform(scrollYProgress, [0, 0.3, 0.33, 1.0], [1, 1, 0, 0]);
  const p2Opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.33, 0.6, 0.63, 1.0],
    [0, 0, 1, 1, 0, 0]
  );
  const p3Opacity = useTransform(scrollYProgress, [0, 0.6, 0.63, 1.0], [0, 0, 1, 1]);

  // Gentle vertical drift that pairs with each fade
  const p1Y = useTransform(scrollYProgress, [0, 0.3, 0.33, 1.0], [0, 0, -16, -16]);
  const p2Y = useTransform(
    scrollYProgress,
    [0, 0.3, 0.33, 0.6, 0.63, 1.0],
    [16, 16, 0, 0, -16, -16]
  );
  const p3Y = useTransform(scrollYProgress, [0, 0.6, 0.63, 1.0], [16, 16, 0, 0]);

  // Counter — flips at the end of each crossfade
  const panelLabel = useTransform(scrollYProgress, (v) => {
    const i = v >= 0.63 ? 2 : v >= 0.33 ? 1 : 0;
    return String(i + 1).padStart(2, "0");
  });

  return (
    <div
      ref={wrapperRef}
      className="relative bg-ink text-chalk"
      style={{ height: "450vh" }}
      aria-labelledby="edit-hero-heading"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Chapter indicator — top-right */}
        <div className="pointer-events-none absolute right-6 top-24 z-20 flex items-baseline gap-2 text-[10px] uppercase tracking-[0.32em] text-chalk/60 md:right-14 md:top-32 md:text-[11px]">
          <motion.span className="text-chalk">{panelLabel}</motion.span>
          <span className="text-chalk/35">/</span>
          <span className="text-chalk/50">03</span>
        </div>

        {/* ── Panel 1 — THE EDIT ─────────────────────────────────────── */}
        <CrossfadePanel opacity={p1Opacity} y={p1Y}>
          <Panel1 scrollYProgress={scrollYProgress} />
        </CrossfadePanel>

        {/* ── Panel 2 — ATELIER PRIVÉ ────────────────────────────────── */}
        <CrossfadePanel opacity={p2Opacity} y={p2Y}>
          <Panel2 scrollYProgress={scrollYProgress} />
        </CrossfadePanel>

        {/* ── Panel 3 — DECLARATION ──────────────────────────────────── */}
        <CrossfadePanel opacity={p3Opacity} y={p3Y}>
          <Panel3 scrollYProgress={scrollYProgress} />
        </CrossfadePanel>

        <ScrollHint scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Panel content components
// ─────────────────────────────────────────────────────────────────────────

function Panel1({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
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

        {/* Body — word-by-word reveal across Panel 1's dwell (0.05 → 0.24) */}
        <WordReveal
          text="Inspired by the interplay of art, design and the unexpected, THE EDIT brings together a considered ensemble of sculptural forms, objets d'art and expressive silhouettes."
          scrollYProgress={scrollYProgress}
          startProgress={0.05}
          endProgress={0.24}
          className="mt-8 font-display text-[clamp(1rem,1.2vw,1.125rem)] font-light leading-[1.65] text-chalk md:mt-10"
        />

        {/* Pull quote — word reveal across 0.16 → 0.29 */}
        <div className="mt-8 flex items-start gap-4 border-l border-chalk/30 pl-5 md:mt-10">
          <WordReveal
            text="The House approaches the art of selection with the same discernment and artistic intention that define its design philosophy."
            scrollYProgress={scrollYProgress}
            startProgress={0.16}
            endProgress={0.29}
            italic
            className="font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.45] text-chalk"
          />
        </div>
      </motion.div>
    </div>
  );
}

function Panel2({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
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

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-16">
        <div className="md:col-span-6 md:col-start-1">
          <WordReveal
            text="Through private commissions, the House conceives and crafts singular works — every nuance of form, scale, material and finish individually tailored to the architectural setting, aesthetic sensibility and personal vision of its patron."
            scrollYProgress={scrollYProgress}
            startProgress={0.38}
            endProgress={0.55}
            className="font-display text-[clamp(1rem,1.2vw,1.125rem)] font-light leading-[1.65] text-chalk"
          />
        </div>
        <div className="flex items-start gap-4 border-l border-chalk/30 pl-5 md:col-span-5 md:col-start-8">
          <WordReveal
            text="An intimate dialogue between the House and the individual, where personal taste finds expression in a work of art entirely one's own."
            scrollYProgress={scrollYProgress}
            startProgress={0.47}
            endProgress={0.59}
            italic
            className="font-display text-[clamp(1rem,1.3vw,1.25rem)] font-light italic leading-[1.45] text-chalk"
          />
        </div>
      </div>
    </div>
  );
}

function Panel3({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="flex h-full flex-col items-center justify-center text-center"
    >
      <motion.span
        variants={fadeUp}
        aria-hidden
        className="mb-10 block h-px w-20 bg-chalk/50 md:mb-14 md:w-28"
      />
      <motion.p
        variants={fadeUp}
        className="mb-8 text-[10px] uppercase tracking-[0.32em] text-chalk/55 md:mb-12 md:text-[11px]"
      >
        In closing
      </motion.p>
      {/* Final declaration — word reveal across Panel 3's dwell (0.68 → 0.88) */}
      <WordReveal
        text="An expression of taste. A celebration of individuality."
        scrollYProgress={scrollYProgress}
        startProgress={0.68}
        endProgress={0.88}
        className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-semibold uppercase leading-[1.1] tracking-[0.08em] text-chalk [text-wrap:balance]"
      />
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Word-by-word reveal
// ─────────────────────────────────────────────────────────────────────────

function WordReveal({
  text,
  scrollYProgress,
  startProgress,
  endProgress,
  className,
  italic = false
}: {
  text: string;
  scrollYProgress: MotionValue<number>;
  startProgress: number;
  endProgress: number;
  className?: string;
  italic?: boolean;
}) {
  const words = text.split(" ");
  return (
    <p className={className} aria-label={text}>
      {words.map((word, i) => (
        <RevealWord
          key={i}
          word={word}
          index={i}
          total={words.length}
          startProgress={startProgress}
          endProgress={endProgress}
          scrollYProgress={scrollYProgress}
          isLast={i === words.length - 1}
          italic={italic}
        />
      ))}
    </p>
  );
}

function RevealWord({
  word,
  index,
  total,
  startProgress,
  endProgress,
  scrollYProgress,
  isLast,
  italic
}: {
  word: string;
  index: number;
  total: number;
  startProgress: number;
  endProgress: number;
  scrollYProgress: MotionValue<number>;
  isLast: boolean;
  italic: boolean;
}) {
  const range = endProgress - startProgress;
  const perWord = range / total;
  const wordStart = startProgress + index * perWord;
  // Each word fades over ~2.2 slots so neighbouring words overlap slightly
  const wordEnd = Math.min(endProgress, wordStart + perWord * 2.2);
  const opacity = useTransform(scrollYProgress, [wordStart, wordEnd], [0.18, 1]);
  return (
    <>
      <motion.span
        aria-hidden
        style={{ opacity, display: "inline", fontStyle: italic ? "italic" : undefined }}
      >
        {word}
      </motion.span>
      {!isLast && " "}
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Shared panel shell
// ─────────────────────────────────────────────────────────────────────────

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
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        {children}
      </div>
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
