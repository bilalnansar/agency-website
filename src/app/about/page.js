
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowRight,
  Eye,
  FlaskConical,
  Gem,
  LineChart,
  MessageCircle,
  Phone,
  Rocket,
  Users,
} from "lucide-react";

import {
  DM_Sans,
  Instrument_Serif,
  Sora,
} from "next/font/google";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const body = DM_Sans({
  subsets: ["latin"],
});

const headFont = Sora({
  subsets: ["latin"],
  variable: "--head",
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--serif",
});

const head =
  "font-[family-name:var(--head)] font-bold tracking-tight";

const serif =
  "font-[family-name:var(--serif)] font-normal italic text-[#FF5A1F]";

const eyebrow =
  "text-[11px] sm:text-xs font-bold uppercase tracking-[2px] text-[#FF5A1F]";

const wrap = "mx-auto max-w-[1180px]";

const grid =
  "bg-[#101019] bg-[linear-gradient(#ffffff09_1px,transparent_1px),linear-gradient(90deg,#ffffff09_1px,transparent_1px)] bg-[size:55px_55px]";

const stats = [
  ["50+", "Brands we've worked with", true],
  ["12", "Services under one roof", false],
  ["6", "Industries served", false],
  ["24/7", "Campaign monitoring", true],
];

const values = [
  [
    LineChart,
    "#FF5A1F",
    "Results over vanity",
    "We measure success by leads, conversions and revenue — not likes and impressions.",
  ],
  [
    Users,
    "#FFB020",
    "Partnership mindset",
    "We invest deeply in understanding your business and grow alongside you.",
  ],
  [
    FlaskConical,
    "#7C4DFF",
    "Data-first approach",
    "Every decision is backed by real data and analytics. No guesswork.",
  ],
  [
    Gem,
    "#FF5A1F",
    "Quality & consistency",
    "High-quality campaigns and content, delivered month after month without compromise.",
  ],
  [
    Rocket,
    "#FFB020",
    "Innovation always",
    "We stay ahead of algorithm changes, AI and new platforms so you stay competitive.",
  ],
  [
    Eye,
    "#7C4DFF",
    "Full transparency",
    "Clear monthly reports. You always know what's being done, why, and what it's delivering.",
  ],
];

const reasons = [
  [
    "Multi-industry experience",
    "Manufacturing, organic foods, construction, engineering, oil & gas and tech — we've done it.",
  ],
  [
    "Marketing + technology",
    "We don't just run ads — we build the stores, landing pages and CRMs that turn clicks into revenue.",
  ],
  [
    "ROI-focused strategy",
    "Every plan is engineered for maximum return on your investment.",
  ],
  [
    "Dedicated account team",
    "A dedicated manager who knows your brand and is available whenever you need.",
  ],
  [
    "Proven track record",
    "Our clients consistently grow leads, traffic and brand visibility — and 100% of them stay.",
  ],
  [
    "No long-term lock-ins",
    "We earn your business every month through results, not contracts.",
  ],
];

const sectors = [
  "🏭 Manufacturing",
  "🥗 Organic & FMCG",
  "🛒 D2C & E-commerce",
  "🏗️ Construction & Infra",
  "⚙️ Engineering",
  "🛢️ Oil & Energy",
  "💻 Technology",
  "🌐 Import / Export",
  "🏥 Healthcare",
  "🎓 Education",
  "🏠 Real Estate",
  "🍽️ Restaurants & Retail",
];

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 35 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: shouldReduceMotion ? 0 : 0.7,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const tilt = {
    whileHover: shouldReduceMotion
      ? {}
      : {
          rotateX: -5,
          rotateY: 5,
          y: -8,
          scale: 1.02,
        },

    transition: {
      type: "spring",
      stiffness: 180,
      damping: 18,
    },
  };

  return (
    <main
      className={`${body.className} ${headFont.variable} ${serifFont.variable} overflow-hidden bg-[#FFF8F3] text-[#171622]`}
    >
      <Navbar />

      {/* HERO SECTION */}

     {/* HERO SECTION */}


<section
  className={`${grid} relative isolate min-h-[620px] overflow-hidden bg-[#101019] px-5 pb-16 pt-28 text-white sm:px-8 sm:pb-20 sm:pt-32 lg:min-h-[680px] lg:px-[70px] lg:pb-[90px] lg:pt-[145px]`}
>
  {/* ORANGE GLOW */}
  <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-72 w-72 rounded-full bg-[#FF5A1F]/15 blur-[110px]" />

  {/* PURPLE GLOW */}
  <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-purple-600/15 blur-[110px]" />

  {/* GRID BACKGROUND */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10"
    style={{
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
      backgroundSize: "90px 90px",
      maskImage:
        "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
      WebkitMaskImage:
        "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
    }}
  />

  <motion.div
    {...reveal()}
    className={`${wrap} relative z-10`}
  >
    {/* BREADCRUMB */}
    <p className="mb-8 text-[13px] font-medium text-white/65 sm:mb-9 sm:text-[15px]">
      Home
      <span className="mx-3 text-white/35">/</span>
      About
    </p>

    {/* HEADING */}
    <motion.h1
      initial={
        shouldReduceMotion
          ? {}
          : { opacity: 0, y: 30, rotateX: -10 }
      }
      animate={{
        opacity: 1,
        y: 0,
        rotateX: 0,
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className={`${head} max-w-[1500px] text-[43px] leading-[1.08] sm:text-[58px] md:text-[72px] lg:text-[clamp(64px,5.5vw,100px)]`}
    >
      We treat your business{" "}
      <span className={`${serif} font-normal`}>
        like our own.
      </span>
    </motion.h1>

    {/* DESCRIPTION */}
    <motion.p
      {...reveal(0.2)}
      className="mt-8 max-w-[1080px] text-[15px] leading-[1.75] text-[#B8B8C8] sm:mt-10 sm:text-[18px] lg:mt-[48px] lg:text-[24px] lg:leading-[1.7]"
    >
      DigitalNgage is a results-first digital marketing & technology agency.
      Creative strategy, data and engineering — working together to move
      the numbers that matter: leads, sales and revenue.
    </motion.p>

  </motion.div>
</section>


      {/* OUR STORY */}

      <section className="bg-[#FFF8F3] px-5 py-20 text-[#171622] sm:py-28">
        <div
          className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}
        >
          <motion.div {...reveal()}>
            <p className={eyebrow}>— Our story</p>

            <h2
              className={`${head} mt-5 text-[clamp(2rem,4.5vw,3.5rem)] leading-tight`}
            >
              Born to close the gap between

              <span className={`${serif} block`}>
                marketing & tech.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-[#55515A] sm:text-base">
              <p>
                We saw businesses juggling one agency for posts,
                another for ads, a freelancer for the website
                and spreadsheets for leads. Nothing talked to
                anything else — and leads slipped through the cracks.
              </p>

              <p>
                So we built DigitalNgage as one team that does
                it all: the reels and the ads that create demand,
                the websites and stores that capture it, and
                the CRM software that makes sure every lead
                turns into a conversation.
              </p>

              <p>
                Today we manage the complete digital operations
                for brands across manufacturing, organic foods,
                infrastructure, engineering, oil & gas and technology.
              </p>
            </div>
          </motion.div>

          {/* 3D STORY CARD */}

          <motion.div
            {...reveal(0.15)}
            whileHover={
              shouldReduceMotion
                ? {}
                : {
                    rotateY: -7,
                    rotateX: 4,
                    scale: 1.02,
                  }
            }
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 20,
            }}
            className="relative flex aspect-[4/5] max-h-[520px] w-full items-center justify-center overflow-hidden rounded-[30px] bg-[#FF5A1F] shadow-[0_30px_80px_#ff5a1f25]"
            style={{ perspective: "1000px" }}
          >
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/20" />

            <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full border border-white/20" />

            <motion.svg
              viewBox="0 0 200 160"
              fill="none"
              className="w-3/5"
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? {}
                  : { y: [0, -12, 0], rotateY: [0, 8, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <motion.path
                d="M20 130 L70 80 L112 100 L175 15 M135 15 H175 V52"
                stroke="white"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8 }}
              />

              <circle cx="20" cy="130" r="13" fill="#FFB020" />
              <circle cx="70" cy="80" r="13" fill="white" />
              <circle cx="112" cy="100" r="13" fill="#FFB020" />
            </motion.svg>

            <motion.div
              animate={
                shouldReduceMotion ? {} : { y: [0, -12, 0] }
              }
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute right-4 top-6 rounded-2xl border border-white/20 bg-white/15 px-5 py-4 text-white shadow-xl backdrop-blur-xl sm:right-7 sm:top-8"
            >
              <p className="text-[10px] uppercase tracking-widest text-white/70">
                Services
              </p>

              <p className={`${head} text-3xl`}>12</p>
            </motion.div>

            <motion.div
              animate={
                shouldReduceMotion ? {} : { y: [0, 12, 0] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
              }}
              className="absolute bottom-7 left-4 rounded-2xl border border-white/20 bg-white/15 px-5 py-4 text-white shadow-xl backdrop-blur-xl sm:bottom-10 sm:left-7"
            >
              <p className="text-[10px] uppercase tracking-widest text-white/70">
                Client retention
              </p>

              <p className={`${head} text-3xl`}>100%</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}

      <section className="bg-white px-5 py-16 text-[#171622] sm:py-20">
        <div className={`${wrap} grid grid-cols-2 gap-4 lg:grid-cols-4`}>
          {stats.map(([n, label, orange], i) => (
            <motion.div
              key={label}
              {...reveal(i * 0.08)}
              {...tilt}
              className="relative overflow-hidden rounded-3xl border border-[#171622]/5 bg-[#FFF8F3] p-5 sm:p-7"
              style={{ perspective: "1000px" }}
            >
              <p
                className={`${head} text-3xl sm:text-4xl ${
                  orange ? "text-[#FF5A1F]" : "text-[#171622]"
                }`}
              >
                {n}
              </p>

              <p className="mt-3 max-w-[150px] text-xs leading-5 text-[#6B6670] sm:text-sm">
                {label}
              </p>

              <span className="absolute -bottom-7 -right-7 h-20 w-20 rounded-full bg-[#FF5A1F]/10" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* MISSION & VISION */}

      <section className="bg-[#FFF8F3] px-5 py-20 text-[#171622] sm:py-28">
        <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
          {[
            [
              "Mission",
              "Make world-class digital growth accessible to every Indian business.",
              "Big-brand strategy, creative and technology — at a scale and price that works for growing companies.",
              "dark",
            ],
            [
              "Vision",
              "Be the growth partner brands never want to leave.",
              "Measured by the only metric that counts: our clients' results, month after month.",
              "orange",
            ],
          ].map(([tag, title, text, bg], i) => (
            <motion.div
              key={tag}
              {...reveal(i * 0.12)}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -9,
                      rotateX: -3,
                      rotateY: i === 0 ? 3 : -3,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 180,
                damping: 20,
              }}
              className={`${
                bg === "dark"
                  ? "bg-[#101019] text-white"
                  : "bg-[#FF5A1F] text-white"
              } min-h-[280px] rounded-[28px] p-7 shadow-xl sm:p-10`}
              style={{ perspective: "1000px" }}
            >
              <p className="text-xs font-bold uppercase tracking-widest text-white/65">
                — {tag}
              </p>

              <h3
                className={`${head} mt-6 max-w-md text-2xl leading-snug sm:text-3xl`}
              >
                {title}
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/70 sm:text-base">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* OUR VALUES */}

      <section className="bg-[#101019] px-5 py-20 text-white sm:py-28">
        <div className={wrap}>
          <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
            <div>
              <p className={eyebrow}>— Our values</p>

              <h2
                className={`${head} mt-5 text-[clamp(2rem,4.5vw,3.5rem)]`}
              >
                What we

                <span className={`${serif} block`}>
                  stand for.
                </span>
              </h2>
            </div>

            <p className="max-w-lg text-sm leading-7 text-white/60 sm:text-base">
              Six principles that shape every campaign,
              every website and every line of code we ship.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([Icon, color, title, text], i) => (
              <motion.div
                key={title}
                {...reveal((i % 3) * 0.1)}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -9,
                        rotateX: -4,
                        rotateY: 4,
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 20,
                }}
                className="rounded-[26px] border border-white/10 bg-white/[0.045] p-7 transition-colors duration-300 hover:border-[#FF5A1F]/50 hover:bg-white/[0.08]"
                style={{ perspective: "1000px" }}
              >
                <span
                  style={{ backgroundColor: color }}
                  className="inline-flex rounded-xl p-3 text-white shadow-lg"
                >
                  <Icon size={21} />
                </span>

                <h3 className={`${head} mt-6 text-lg`}>
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="bg-[#FFF8F3] px-5 py-20 text-[#171622] sm:py-28">
        <div className={wrap}>
          <p className={eyebrow}>— Why DigitalNgage</p>

          <h2
            className={`${head} mb-12 mt-5 text-[clamp(2rem,4.5vw,3.5rem)]`}
          >
            Why businesses

            <span className={`${serif} block sm:inline`}>
              {" "}choose us.
            </span>
          </h2>

          <div>
            {reasons.map(([title, text], i) => (
              <motion.div
                key={title}
                {...reveal()}
                whileHover={
                  shouldReduceMotion ? {} : { x: 8 }
                }
                className="grid grid-cols-[35px_1fr] gap-x-4 gap-y-2 border-t border-[#171622]/10 py-6 sm:grid-cols-[55px_1fr_1.2fr] sm:gap-x-6 sm:py-8"
              >
                <span className="pt-1 text-sm font-bold text-[#FF5A1F]">
                  0{i + 1}
                </span>

                <h3 className={`${head} text-base sm:text-lg`}>
                  {title}
                </h3>

                <p className="col-start-2 text-sm leading-7 text-[#77717B] sm:col-start-3">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}

      <section className="bg-[#FFF0E6] px-5 py-20 text-[#171622] sm:py-28">
        <div className={wrap}>
          <motion.div
            {...reveal()}
            className="text-center"
          >
            <p className={eyebrow}>— Industries</p>

            <h2
              className={`${head} mt-5 text-[clamp(2rem,4.5vw,3.5rem)]`}
            >
              Sectors we

              <span className={`${serif} block`}>
                know inside out.
              </span>
            </h2>
          </motion.div>

          <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">
            {sectors.map((s, i) => (
              <motion.span
                key={s}
                {...reveal((i % 4) * 0.05)}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -6,
                        scale: 1.04,
                        rotateX: 8,
                        rotateY: -5,
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 16,
                }}
                className="cursor-default rounded-full border border-white bg-white px-5 py-3.5 text-xs font-semibold text-[#171622] shadow-sm transition-shadow hover:shadow-[0_12px_30px_#ff5a1f20] sm:text-sm"
                style={{ perspective: "800px" }}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="bg-[#FFF8F3] px-5 py-16 text-[#171622] sm:py-24">
        <motion.div
          {...reveal()}
          whileHover={
            shouldReduceMotion
              ? {}
              : {
                  rotateX: -2,
                  scale: 1.005,
                }
          }
          className={`${wrap} relative overflow-hidden rounded-[30px] bg-[#101019] px-6 py-20 text-center text-white sm:px-12 sm:py-24`}
          style={{ perspective: "1200px" }}
        >
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#FF5A1F]/20 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-purple-600/15 blur-[100px]" />

          <div className="relative z-10">
            <p className={eyebrow}>— Let's partner</p>

            <h2
              className={`${head} mt-6 text-[clamp(2.2rem,6vw,4.5rem)] leading-tight`}
            >
              Ready to partner with

              <span className={`${serif} block`}>
                DigitalNgage?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base">
              Let's discuss your goals and build a strategy
              that delivers consistent, measurable growth.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#FF5A1F] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#e94b14] hover:shadow-[0_12px_35px_#ff5a1f45] sm:w-auto"
              >
                Start today
                <ArrowRight size={17} />
              </a>

              <a
                href="tel:+919353241391"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF5A1F] hover:text-[#FF5A1F] sm:w-auto"
              >
                <Phone size={17} />
                +91 93532 41391
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}

      <Footer />

      {/* WHATSAPP */}

    
    </main>
  );
}
