"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue
} from "framer-motion";
import { SafeImage } from "@/components/ui/safe-image";

// Word-by-word scroll-scrubbed reveal — same pattern as ChapterRoom on the
// home page. The entire bio copy is split into words; each word's opacity
// brightens from dim to bright as the user scrolls through the section, so
// the text "lights up" progressively like a highlight sweeping down the page.
//
// The section is natural-height (not sticky) — the scrub is driven by the
// viewport-relative scroll of this section, so words brighten as they pass
// through the reading sweet-spot.

type Line =
  | { kind: "body"; text: string }
  | { kind: "quote"; text: string }
  | { kind: "closing-italic"; text: string }
  | { kind: "signature-caps"; text: string }
  | { kind: "signature-name"; text: string };

const LINES: Line[] = [
  {
    kind: "body",
    text:
      "With THE LUXE VERSION, I embrace a vision of luxury that transcends geographical and cultural boundaries. Rooted in India and with an international outlook, the House brings together art, design and craftsmanship through a distinctly refined aesthetic."
  },
  {
    kind: "quote",
    text:
      "“Five years ago, we began our journey by designing spaces. Today, we create and curate the extraordinary pieces that give them their identity.”"
  },
  {
    kind: "body",
    text:
      "Today, the House is defined by a singular conviction — that true luxury resides not in excess, but in intention, subtlety and individuality."
  },
  {
    kind: "body",
    text:
      "What began as a desire to redefine sophistication in residential interiors has evolved into a broader expression of artistry. The experience of designing distinctive homes has shaped my appreciation for form, material, proportion and the extraordinary presence a single object can lend to a space."
  },
  {
    kind: "body",
    text:
      "As a result, the House brings together thoughtfully curated collectibles and an exclusive repertoire of made-to-order marble sculptures, each sculpted by hand, conceived in response to its intended setting and brought to life through the exceptional savoir-faire of our artisans."
  },
  {
    kind: "body",
    text:
      "For me, this evolution is as much an artistic pursuit as it is an entrepreneurial journey. An expression of everything I believe in, everything I have built and everything I envision for the House."
  },
  {
    kind: "closing-italic",
    text: "The philosophy remains unchanged. The canvas has grown larger."
  },
  { kind: "signature-caps", text: "Artistry · Intention · Legacy" },
  { kind: "signature-name", text: "Sapna Navin" }
];

// Scrub starts shortly after the section enters view and completes before it
// leaves. Leaving headroom at both ends gives the eye time to catch the start
// and finish without feeling rushed.
const SCRUB_START = 0.15;
const SCRUB_END = 0.78;

export function HouseStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Count total words once so each word can be given a globally-unique scrub
  // slot across the full copy.
  const totalWords = LINES.reduce(
    (acc, line) => acc + line.text.split(" ").length,
    0
  );

  // Compute each line's starting global word index so children can slice
  // their range out of the shared scrub window.
  let cursor = 0;
  const lineOffsets = LINES.map((line) => {
    const start = cursor;
    cursor += line.text.split(" ").length;
    return start;
  });

  return (
    <section
      ref={ref}
      className="relative bg-ink py-32 text-chalk md:py-48"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto max-w-editorial px-6 md:px-14">
        {/* Centred section header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-chalk/55"
          >
            <span className="inline-block h-px w-10 bg-chalk/50" />
            The Mind Behind the House
            <span className="inline-block h-px w-10 bg-chalk/50" />
          </motion.p>

          <motion.h2
            id="story-heading"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-display-md font-semibold uppercase leading-[1.02] tracking-[0.06em]"
          >
            La Fondatrice
          </motion.h2>
        </div>

        {/* 2-column body */}
        <div className="mt-20 grid grid-cols-12 items-start gap-10 md:mt-28 md:gap-20">
          {/* ── LEFT · Biography with scrubbed words.
                Left-aligned column with tight max-width and generous
                leading. Pull-quote and closing-italic are given extra
                top/bottom breathing room so they feel like beats in the
                story rather than flush paragraphs. */}
          <div className="col-span-12 space-y-7 md:col-span-7 md:max-w-2xl">
            {LINES.map((line, i) => (
              <ScrubLine
                key={i}
                line={line}
                lineStartWord={lineOffsets[i]}
                totalWords={totalWords}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>

          {/* ── RIGHT · Portrait ── */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 md:sticky md:top-32 md:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-onyx">
              {/* TODO: drop the actual founder portrait at /public/images/founder.png.
                  Until then, SafeImage falls back to a picsum editorial still. */}
              <SafeImage
                src="/images/founder.png"
                alt="Portrait of the founder, in the studio"
                fallbackSeed="luxe-founder"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
              {/* TEDx | Speaker badge — white pill with black text, bottom-left.
                  Lowercase 'x' on TEDx is intentional per brand spec. */}
              <div className="absolute bottom-4 left-4 flex items-center bg-white px-3 py-1.5 md:bottom-5 md:left-5 md:px-3.5 md:py-2">
                <span className="font-display text-[14px] font-bold uppercase leading-none tracking-tight text-ink md:text-[16px]">
                  TED<span className="lowercase">x</span>
                </span>
                <span aria-hidden className="mx-2.5 block h-3 w-px bg-ink/30 md:mx-3 md:h-4" />
                <span className="text-[10px] font-semibold uppercase leading-none tracking-[0.18em] text-ink md:text-[11px]">
                  Speaker
                </span>
              </div>
            </div>
            <figcaption className="mt-6 flex flex-col items-center gap-2 text-center">
              <p className="text-[11px] uppercase tracking-[0.32em] text-chalk md:text-[12px]">
                Sapna Navin
              </p>
              <p className="text-[10px] uppercase tracking-[0.32em] text-chalk/75 md:text-[11px]">
                Founder &amp; CEO
                <span aria-hidden className="mx-3 text-chalk/35">|</span>
                Entrepreneur
              </p>
              <p className="text-[10px] uppercase tracking-[0.32em] text-chalk/75 md:text-[11px] [text-wrap:balance]">
                Global Excellence Award Winner
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

// Renders one paragraph (body/quote/signature) with each word individually
// scrubbed. Styling varies by line kind but the scrub behaviour is identical.
function ScrubLine({
  line,
  lineStartWord,
  totalWords,
  scrollYProgress
}: {
  line: Line;
  lineStartWord: number;
  totalWords: number;
  scrollYProgress: MotionValue<number>;
}) {
  const words = line.text.split(" ");

  // Left-aligned editorial. Body paragraphs get [text-wrap:pretty] so the
  // last line isn't an orphan word. Pull-quote and closing-italic get a
  // generous py so they stand apart from the body rhythm without needing a
  // decorative border. Signatures sit flush-left with extra top padding.
  const className =
    line.kind === "quote"
      ? "py-4 font-display text-[clamp(1.25rem,1.9vw,1.75rem)] font-light italic leading-[1.45] text-chalk [text-wrap:balance]"
      : line.kind === "closing-italic"
        ? "py-3 font-display text-[clamp(1.125rem,1.6vw,1.5rem)] font-light italic leading-[1.4] text-chalk [text-wrap:balance]"
        : line.kind === "signature-caps"
          ? "pt-6 text-[11px] uppercase tracking-[0.32em] text-chalk md:text-[12px]"
          : line.kind === "signature-name"
            ? "font-display text-[16px] font-semibold uppercase tracking-[0.08em] text-chalk md:text-[17px]"
            : "text-[14px] leading-[2] text-chalk [text-wrap:pretty] md:text-[15px]";

  return (
    <p className={className} aria-label={line.text}>
      {words.map((word, i) => (
        <ScrubWord
          key={i}
          word={word}
          globalIndex={lineStartWord + i}
          total={totalWords}
          isLast={i === words.length - 1}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </p>
  );
}

// One word with its own opacity transform — starts dim, brightens to full
// over a sliding window keyed to its position in the full copy.
function ScrubWord({
  word,
  globalIndex,
  total,
  isLast,
  scrollYProgress
}: {
  word: string;
  globalIndex: number;
  total: number;
  isLast: boolean;
  scrollYProgress: MotionValue<number>;
}) {
  const range = SCRUB_END - SCRUB_START;
  const perWord = range / total;
  const wordStart = SCRUB_START + globalIndex * perWord;
  // Each word brightens over a window ~2.2x its own slot so adjacent words
  // overlap — smooths the sweep into a continuous highlight.
  const wordEnd = Math.min(SCRUB_END, wordStart + perWord * 2.2);

  const opacity = useTransform(
    scrollYProgress,
    [wordStart, wordEnd],
    [0.18, 1]
  );

  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>
      {!isLast && " "}
    </>
  );
}
