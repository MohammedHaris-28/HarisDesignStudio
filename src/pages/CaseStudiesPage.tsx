import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Layers3,
  Lightbulb,
  DraftingCompass,
} from "lucide-react";
import { Link } from "react-router-dom";
import caseStudies from "../data/caseStudies.json";

type CaseStudy = (typeof caseStudies)[number];

const localAssetFiles = import.meta.glob(
  "/src/assets/**/*.{png,webp,jpg,jpeg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
) as Record<string, string>;

const getProjectImage = (fileName: string) => {
  const match = Object.entries(localAssetFiles).find(([path]) =>
    path.toLowerCase().endsWith(`/${fileName.toLowerCase()}`)
  );

  return match?.[1] ?? "";
};

const capabilities = [
  {
    title: "Product thinking",
    description:
      "Understanding the purpose, people and context behind an idea before shaping its direction.",
    icon: Lightbulb,
  },
  {
    title: "Concept & industrial design",
    description:
      "Exploring form, interaction, proportions and material direction for physical products.",
    icon: DraftingCompass,
  },
  {
    title: "Visualisation & presentation",
    description:
      "Communicating design intent through considered visuals, details and clear presentations.",
    icon: Layers3,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We explore the idea, intended users, context and practical considerations that shape a meaningful product direction.",
  },
  {
    number: "02",
    title: "Explore",
    description:
      "We investigate possibilities through references, sketches, form studies and alternative design directions.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "We develop the selected direction through proportions, details, material choices and visualisation.",
  },
  {
    number: "04",
    title: "Prepare",
    description:
      "We organise the concept and design documentation to support technical evaluation and future prototyping.",
  },
];

const Clients: React.FC = () => {
  return (
    <main className="h2c-clients">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Open+Sans:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700;800&display=swap');

        .h2c-clients {
          --bg: #F8F9FA;
          --ink: #101211;
          --accent: #50DC7D;
          --muted: #777D79;
          width: 100%;
          overflow: clip;
          background: var(--bg);
          color: var(--ink);
          font-family: "Open Sans", Inter, ui-sans-serif, system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .h2c-clients * {
          box-sizing: border-box;
        }

        .h2c-clients .display {
          font-family: "Sora", sans-serif;
          font-weight: 700;
          letter-spacing: -.075em;
        }

        .h2c-clients .mono {
          font-family: "DM Mono", monospace;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .h2c-clients .wrap {
          width: min(100% - 48px, 1600px);
          margin-inline: auto;
        }

        .h2c-clients .kicker {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #626964;
          font: 11px "DM Mono", monospace;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .h2c-clients .kicker:before {
          content: "";
          width: 8px;
          height: 8px;
          flex: 0 0 auto;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(80,220,125,.14);
        }

        .h2c-clients .action {
          min-height: 54px;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 22px;
          padding: 7px 8px 7px 23px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 650;
          text-decoration: none;
          transition: transform .25s ease, background .25s ease, color .25s ease;
        }

        .h2c-clients .action:hover {
          transform: translateY(-3px);
        }

        .h2c-clients .action-dark {
          color: white;
          background: var(--ink);
        }

        .h2c-clients .action-dark:hover {
          color: var(--ink);
          background: var(--accent);
        }

        .h2c-clients .action-light {
          color: var(--ink);
          border: 1px solid rgba(16,18,17,.14);
          background: transparent;
        }

        .h2c-clients .action-light:hover {
          border-color: var(--accent);
          background: var(--accent);
        }

        .h2c-clients .action-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: var(--ink);
          background: var(--accent);
        }

        /* Case study cards - Desktop */

        .h2c-clients .case-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .h2c-clients .case-slide {
          min-width: 0;
        }

        .h2c-clients .case-card {
          position: relative;
          isolation: isolate;
          display: block;
          width: 100%;
          min-width: 0;
          overflow: hidden;
          aspect-ratio: 5 / 4;
          border-radius: 27px;
          background: #141815;
          color: white;
          text-decoration: none;
          box-shadow: 0 1px 0 rgba(16,18,17,.04);
          transform: translateZ(0);
          transition: transform .4s ease, box-shadow .4s ease;
        }

        .h2c-clients .case-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 22px 55px rgba(16,18,17,.13);
        }

        .h2c-clients .case-image {
          position: absolute;
          inset: 0;
          z-index: -2;
          overflow: hidden;
          background: #141815;
        }

        .h2c-clients .case-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 28%;
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .h2c-clients .case-card:hover .case-image img {
          transform: scale(1.035);
        }

        .h2c-clients .case-image-fallback {
          display: grid;
          width: 100%;
          height: 100%;
          place-items: center;
          background: linear-gradient(135deg,#1d221f,#2b322d);
          color: #b7c0ba;
        }

        .h2c-clients .case-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              180deg,
              rgba(12,16,13,.04) 0%,
              rgba(12,16,13,.02) 32%,
              rgba(12,16,13,.24) 56%,
              rgba(12,16,13,.88) 100%
            );
          transition: background .35s ease;
        }

        .h2c-clients .case-card:hover .case-overlay {
          background:
            linear-gradient(
              180deg,
              rgba(12,16,13,.08) 0%,
              rgba(12,16,13,.04) 26%,
              rgba(12,16,13,.34) 56%,
              rgba(12,16,13,.92) 100%
            );
        }

        .h2c-clients .case-topline {
          position: absolute;
          top: 20px;
          left: 22px;
          right: 22px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .h2c-clients .case-number {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: rgba(255,255,255,.92);
          font: 10px "DM Mono", monospace;
          letter-spacing: .12em;
          text-transform: uppercase;
          text-shadow: 0 1px 8px rgba(0,0,0,.35);
        }

        .h2c-clients .case-number:before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(80,220,125,.17);
        }

        .h2c-clients .case-category {
          max-width: 60%;
          padding: 8px 11px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.32);
          border-radius: 999px;
          background: rgba(16,18,17,.35);
          color: white;
          font: 9px "DM Mono", monospace;
          letter-spacing: .08em;
          text-align: center;
          text-overflow: ellipsis;
          text-transform: uppercase;
          white-space: nowrap;
          backdrop-filter: blur(8px);
        }

        .h2c-clients .case-copy {
          position: absolute;
          right: 0;
          bottom: 0;
          left: 0;
          z-index: 2;
          padding: 30px 29px 26px;
        }

        .h2c-clients .case-title {
          max-width: 650px;
          font: 700 clamp(25px, 3vw, 42px)/1.08 "Sora", sans-serif;
          letter-spacing: -.06em;
          text-wrap: balance;
          text-shadow: 0 2px 16px rgba(0,0,0,.12);
        }

        .h2c-clients .case-description {
          max-width: 560px;
          margin-top: 11px;
          color: rgba(255,255,255,.83);
          font-size: 12px;
          line-height: 1.8;
          text-shadow: 0 1px 10px rgba(0,0,0,.2);
        }

        .h2c-clients .case-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 19px;
          padding-top: 15px;
          border-top: 1px solid rgba(255,255,255,.27);
          color: white;
          font-size: 11px;
          font-weight: 700;
        }

        .h2c-clients .case-link-icon {
          display: grid;
          width: 36px;
          height: 36px;
          flex: 0 0 auto;
          place-items: center;
          border-radius: 50%;
          background: var(--accent);
          color: #101211;
          transition: transform .3s ease, background .3s ease;
        }

        .h2c-clients .case-card:hover .case-link-icon {
          transform: translate(3px,-3px);
          background: white;
        }

        @media(min-width: 1200px) {
          .h2c-clients .case-copy {
            padding: 34px 34px 29px;
          }
        }

        /* Mobile View - Clean Stacked Image + Copy Card */
        @media(max-width: 767px) {
          .h2c-clients .wrap {
            width: min(100% - 32px, 1600px);
          }

          .h2c-clients .case-grid {
            display: flex;
            align-items: stretch;
            gap: 14px;
            overflow-x: auto;
            margin-inline: -16px;
            padding: 4px 16px 18px;
            scroll-snap-type: x mandatory;
            scroll-padding-inline: 16px;
            scrollbar-width: none;
            overscroll-behavior-x: contain;
            -webkit-overflow-scrolling: touch;
          }

          .h2c-clients .case-grid::-webkit-scrollbar {
            display: none;
          }

          .h2c-clients .case-slide {
            display: flex;
            flex: 0 0 86%;
            max-width: 370px;
            scroll-snap-align: start;
          }

          .h2c-clients .case-card {
            display: flex;
            flex-direction: column;
            aspect-ratio: auto;
            height: 100%;
            border-radius: 24px;
            background: #141815;
            box-shadow: 0 12px 32px rgba(16,18,17,.1);
          }

          .h2c-clients .case-image {
            position: relative;
            inset: auto;
            z-index: 1;
            width: 100%;
            aspect-ratio: 4 / 3;
            flex-shrink: 0;
          }

          .h2c-clients .case-image img {
            object-position: center center;
          }

          .h2c-clients .case-overlay {
            display: none;
          }

          .h2c-clients .case-topline {
            top: 14px;
            left: 14px;
            right: 14px;
          }

          .h2c-clients .case-number {
            padding: 6px 10px;
            border-radius: 999px;
            background: rgba(16,18,17,.45);
            backdrop-filter: blur(8px);
            font-size: 9px;
          }

          .h2c-clients .case-category {
            max-width: 55%;
            padding: 6px 10px;
            background: rgba(16,18,17,.45);
            font-size: 8px;
          }

          .h2c-clients .case-copy {
            position: relative;
            right: auto;
            bottom: auto;
            left: auto;
            display: flex;
            flex: 1;
            flex-direction: column;
            justify-content: space-between;
            padding: 20px 20px 20px;
            background: #141815;
          }

          .h2c-clients .case-title {
            font-size: 22px;
            line-height: 1.15;
            letter-spacing: -.04em;
            text-shadow: none;
          }

          .h2c-clients .case-description {
            margin-top: 8px;
            color: rgba(255,255,255,.72);
            font-size: 12px;
            line-height: 1.6;
            text-shadow: none;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .h2c-clients .case-link {
            margin-top: 18px;
            padding-top: 14px;
            border-top: 1px solid rgba(255,255,255,.14);
            font-size: 12px;
          }

          .h2c-clients .case-link-icon {
            width: 34px;
            height: 34px;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .h2c-clients *,
          .h2c-clients *:before,
          .h2c-clients *:after {
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
            animation-duration: .01ms !important;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="relative pb-20 pt-32 sm:pb-24 sm:pt-40 lg:pt-44">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="kicker">Selected product explorations</p>
            <p className="mono text-[10px] text-neutral-500">
              Haris Design Studio / Case studies
            </p>
          </div>

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="display max-w-[1000px] text-[clamp(3.5rem,9.2vw,8.7rem)] leading-[.88]">
                Ideas take
                <br />
                <span className="text-neutral-400">different</span> forms.
                <br />
                Explore the <span className="text-[#50DC7D]">work.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="pb-2 lg:pb-4"
            >
              <p className="max-w-[440px] text-base leading-8 text-neutral-600 sm:text-lg">
                A collection of product concepts exploring everyday
                interactions, new forms and thoughtful design directions.
              </p>
              <p className="mt-4 max-w-[440px] text-sm leading-7 text-neutral-500">
                Each case study shares the thinking behind the idea—from its
                original intent and material direction to possible use cases
                and next steps.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#case-studies" className="action action-dark">
                  <span>Explore case studies</span>
                  <span className="action-icon">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
                <Link to="/contact" className="action action-light">
                  <span>Discuss a project</span>
                  <span className="action-icon">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 grid gap-5 border-t border-neutral-300 pt-7 sm:mt-20 sm:grid-cols-3 sm:gap-8">
            <div className="flex items-center gap-4">
              <span className="display text-6xl leading-none">
                {String(caseStudies.length).padStart(2, "0")}
              </span>
              <span className="text-sm leading-5 text-neutral-500">
                Featured
                <br />
                concept studies
              </span>
            </div>

            <div className="flex items-center gap-4 border-t border-neutral-200 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <Lightbulb className="h-7 w-7 text-neutral-500" />
              <span className="text-sm leading-6 text-neutral-600">
                Curiosity-led
                <br />
                product thinking
              </span>
            </div>

            <div className="flex items-center gap-4 border-t border-neutral-200 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <Layers3 className="h-7 w-7 text-neutral-500" />
              <span className="text-sm leading-6 text-neutral-600">
                Concepts, materials
                <br />
                and experience
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN APPROACH */}
      <section className="bg-white py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20">
            <p className="kicker">Design beyond appearance</p>

            <div>
              <h2 className="display max-w-5xl text-4xl leading-[1.02] sm:text-6xl lg:text-[5.1rem]">
                Every product begins with a question.
                <span className="text-neutral-400">
                  {" "}We explore what it could become.
                </span>
              </h2>

              <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
                  Our case studies document the thinking behind each concept:
                  the need or opportunity, the design intent, the choices
                  explored and the questions that remain for further
                  development.
                </p>

                <Link
                  to="/about"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold transition-all hover:gap-4"
                >
                  Discover our studio <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-[23px] border border-neutral-200 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#50DC7D]/60 hover:bg-white hover:shadow-[0_16px_40px_rgba(0,0,0,.05)]"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200 transition-colors group-hover:bg-[#50DC7D]/20 group-hover:ring-[#50DC7D]/30">
                    <Icon size={21} />
                  </div>

                  <h3 className="display mt-6 text-2xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section id="case-studies" className="scroll-mt-24 py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <p className="kicker">
                The work / 01—{String(caseStudies.length).padStart(2, "0")}
              </p>
              <h2 className="display mt-6 max-w-3xl text-5xl leading-[.94] sm:text-7xl">
                Selected <span className="text-neutral-400">case studies.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-500 sm:text-base">
                Explore the concept, its story, design decisions, proposed
                materials and potential applications.
              </p>
            </div>

            <span className="mono text-[10px] text-neutral-400">
              Swipe horizontally to explore on mobile
            </span>
          </div>

          <div className="case-grid mt-12">
            {caseStudies.map((study: CaseStudy, index: number) => {
              const image = getProjectImage(study.heroImage);

              return (
                <motion.div
                  key={study.slug}
                  className="case-slide"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                >
                  <Link
                    to={`/case-studies/${study.slug}`}
                    className="case-card group"
                    aria-label={`View ${study.name} case study`}
                  >
                    {/* Top information */}
                    

                    {/* Full image */}
                    <div className="case-image">
                      {image ? (
                        <img
                          src={image}
                          alt={`${study.name} product concept`}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      ) : (
                        <div className="case-image-fallback">
                          <span className="mono text-[10px]">
                            Add {study.heroImage} to src/assets
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Text contrast gradient (Desktop) */}
                    <div className="case-overlay" />

                    {/* Card content */}
                    <div className="case-copy">
                      <div>
                        <h3 className="case-title">{study.cardTitle}</h3>

                        <p className="case-description">
                          {study.shortDescription}
                        </p>
                      </div>

                      <div className="case-link">
                        <span>View case study</span>
                        <span className="case-link-icon">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="kicker">Our design process</p>

              <h2 className="display mt-6 text-5xl leading-[.95] sm:text-7xl">
                From first thought
                <br />
                to a clearer <span className="text-neutral-400">direction.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-500">
                A considered process keeps the idea grounded while leaving
                room for exploration.
              </p>
            </div>

            <div className="border-t border-neutral-200">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="grid gap-3 border-b border-neutral-200 py-7 sm:grid-cols-[65px_1fr_1.2fr] sm:items-start sm:gap-6 sm:py-9"
                >
                  <span className="mono pt-1 text-[10px] text-neutral-400">
                    {step.number}
                  </span>

                  <h3 className="display text-3xl sm:text-4xl">{step.title}</h3>

                  <p className="max-w-md text-sm leading-7 text-neutral-500">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OPEN BRIEF */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-[1fr_.8fr]">
            <div className="rounded-[27px] bg-[#50DC7D] p-7 text-[#101211] sm:p-10 lg:p-12">
              <p className="mono text-[10px]">An open brief</p>

              <h2 className="display mt-7 text-5xl leading-[.94] sm:text-7xl">
                Have an idea
                <br />
                worth exploring?
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#101211]/70">
                We enjoy working through early ideas, product opportunities
                and design challenges with ambitious teams.
              </p>

              <Link
                to="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#101211] px-6 py-4 text-xs font-bold text-white transition-all hover:-translate-y-1 hover:bg-white hover:text-[#101211]"
              >
                Start a conversation <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-[27px] bg-white p-7 ring-1 ring-neutral-200 sm:p-10 lg:p-12">
              <div>
                <p className="mono text-[10px] text-neutral-500">
                  What matters to us
                </p>

                <h3 className="display mt-6 text-4xl leading-[1] sm:text-5xl">
                  Thoughtful ideas deserve thoughtful development.
                </h3>
              </div>

              <div className="mt-10 space-y-4">
                {[
                  "Purpose before appearance",
                  "Function and form considered together",
                  "Clear design intent and honest communication",
                  "Collaboration with the right specialists",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-neutral-200 pb-4 text-sm text-neutral-600"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#50DC7D]/25">
                      <ArrowRight size={13} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="relative mx-auto max-w-[1700px] overflow-hidden rounded-[27px] bg-[#50DC7D] px-6 py-20 text-[#101211] sm:rounded-[34px] sm:px-12 sm:py-28 lg:px-16 lg:py-36">
          <div className="pointer-events-none absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full border border-[#101211]/10 sm:h-[600px] sm:w-[600px]" />
          <div className="pointer-events-none absolute -right-8 -top-16 h-[310px] w-[310px] rounded-full border border-[#101211]/10 sm:h-[450px] sm:w-[450px]" />

          <div className="relative z-[1]">
            <p className="mono text-[10px]">Your idea could be next</p>

            <h2 className="display mt-7 max-w-5xl text-[clamp(3.2rem,8.5vw,8.5rem)] leading-[.88]">
              Let's explore
              <br />
              what's possible<span className="text-white">.</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#101211]/70 sm:text-base">
              Have a product idea, an opportunity to rethink an existing
              object or a design challenge? We'd like to hear about it.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="action action-dark">
                <span>Start a conversation</span>
                <span className="action-icon">
                  <ArrowUpRight size={17} />
                </span>
              </Link>

              <Link to="/about" className="action action-light">
                <span>Discover Haris Design Studio</span>
                <span className="action-icon">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </div>
          </div>

          <div className="relative z-[1] mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-[#101211]/20 pt-5 text-xs text-[#101211]/65">
            <span>Haris Design Studio · Product design</span>
            <span>Concepts · Industrial design · Visualisation</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Clients;