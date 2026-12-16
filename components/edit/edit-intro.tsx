"use client";

import { motion, type Variants } from "framer-motion";

// Cinematic GSAP-style entrance for the Edit intro:
//   1. Background panel wipes in from the left to stage the section
//   2. Eyebrow drops in from above with a slight blur (clear as it settles)
//   3. Statement paragraph reveals word-by-word, staggered down the line
//   4. Film card scales up from 0.94 with a long ease, settling into place
// All driven by framer-motion's whileInView so it fires once as the section
// enters the viewport.

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      // Snappy per-word cadence
      staggerChildren: 0.01,
      delayChildren: 0.15
    }
  }
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
  }
};

const STATEMENT =
  "The Edit is not a curation of outside work. Every piece here is designed and made in-house — carved by the studio, shaped by our hands, signed by the house. Each season, a handful of these in-house pieces sit at the front of the collection.";

const WORDS = STATEMENT.split(" ");

export function EditIntro() {
  return (
    <section
      className="relative overflow-hidden pt-8 pb-16 text-chalk md:pt-14 md:pb-24"
      aria-labelledby="edit-intro-heading"
    >
      {/* Background panel — slides in from the left to "curtain" the
          section into place before the content plays. */}
      <motion.div
        aria-hidden
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0 0 0)" }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-ink"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-15% 0px" }}
        variants={container}
        className="relative z-10 mx-auto max-w-editorial px-6 md:px-14"
      >
        {/* Text column — narrower, centered */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Eyebrow — drops in from above with a short blur-clear */}
          <motion.p
            id="edit-intro-heading"
            variants={{
              hidden: { opacity: 0, y: -10, filter: "blur(4px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
            }}
            className="mb-8 text-[10px] uppercase tracking-[0.32em] text-chalk/55"
          >
            In-house · Made by the House
          </motion.p>

          {/* Statement — each word slides up + unblurs in sequence */}
          <p
            aria-label={STATEMENT}
            className="font-display text-[clamp(0.95rem,1.2vw,1.1rem)] font-light leading-[1.75] text-chalk/85 md:leading-[1.8]"
          >
            {WORDS.map((word, i) => (
              <span key={i} className="inline-block whitespace-pre">
                <motion.span variants={wordVariant} className="inline-block">
                  {word}
                </motion.span>
                {i < WORDS.length - 1 && " "}
              </span>
            ))}
          </p>
        </div>

        {/* Film card — matches the House page video card width: own
            max-w-3xl, centered inside the wider editorial container so
            the surrounding padding doesn't eat into its width. */}
        <motion.figure
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.96 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
            }
          }}
          className="mx-auto mt-10 max-w-3xl md:mt-14"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-onyx">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/images/new-banner/edit.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/new-banner/edit1.webp"
              aria-label="Inside the studio — the house at work"
            />
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
}
