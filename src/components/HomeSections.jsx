"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useInView,
  animate,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* =========================================
   DATA
========================================= */

const brands = [
  "NEXORA",
  "UNIQ",
  "ORBIT",
  "MEDILOX",
  "PIXEL",
  "HYPER",
  "CREATIVA",
  "CENTUM",
];

const services = [
  {
    number: "01",
    icon: "◈",
    title: "Social Media Marketing",
    description:
      "Build a powerful social presence, connect with your audience and turn followers into loyal customers.",
    tags: ["Instagram", "Facebook", "Content Strategy"],
  },
  {
    number: "02",
    icon: "▣",
    title: "Meta Ads",
    description:
      "Reach the right audience with high-converting Facebook and Instagram advertising campaigns.",
    tags: ["Facebook Ads", "Instagram Ads"],
  },
  {
    number: "03",
    icon: "⌕",
    title: "SEO & Google Ranking",
    description:
      "Improve your search visibility, attract organic traffic and help customers discover your business.",
    tags: ["Technical SEO", "Keyword Research"],
  },
  {
    number: "04",
    icon: "▤",
    title: "Website Development",
    description:
      "Create fast, modern and responsive websites that turn visitors into potential customers.",
    tags: ["Next.js", "React", "Web Design"],
  },
  {
    number: "05",
    icon: "◉",
    title: "Google Ads",
    description:
      "Generate qualified leads and sales through strategic Google search and display campaigns.",
    tags: ["PPC", "Google Search"],
  },
  {
    number: "06",
    icon: "◇",
    title: "E-commerce Solutions",
    description:
      "Build scalable online stores with smooth shopping experiences and conversion-focused design.",
    tags: ["Shopify", "Online Stores"],
  },
  {
    number: "07",
    icon: "⌘",
    title: "Mobile App Development",
    description:
      "Bring your business ideas to life with modern, user-friendly mobile applications.",
    tags: ["Mobile Apps", "UI/UX"],
  },
  {
    number: "08",
    icon: "✳",
    title: "Brand Identity",
    description:
      "Create a memorable brand with strategic positioning, visual identity and creative direction.",
    tags: ["Branding", "Creative Design"],
  },
  {
    number: "09",
    icon: "▧",
    title: "CRM & Automation",
    description:
      "Simplify your business operations with custom CRM systems and intelligent workflows.",
    tags: ["CRM", "Automation"],
  },
];

const stats = [
  {
    value: 50,
    suffix: "+",
    label: "Projects delivered",
  },
  {
    value: 6000,
    suffix: "+",
    label: "Potential leads managed",
  },
  {
    value: 100,
    suffix: "%",
    label: "Commitment to quality",
  },
  {
    value: 10,
    suffix: "x",
    label: "Illustrative growth target",
  },
];

/* =========================================
   ANIMATION VARIANTS
========================================= */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: 65,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    x: 0,
    scale: 1,

    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================
   ANIMATED COUNTER
========================================= */

function AnimatedCounter({ value, suffix = "", reduceMotion }) {
  const ref = useRef(null);

  const motionValue = useMotionValue(
    reduceMotion ? value : 0
  );

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const [display, setDisplay] = useState(
    reduceMotion ? value : 0
  );

  useEffect(() => {
    return motionValue.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [motionValue]);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    const controls = animate(motionValue, value, {
      duration: 2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, value, reduceMotion, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* =========================================
   BRANDS MARQUEE
========================================= */

function BrandsMarquee({ reduceMotion }) {
  const repeatedBrands = [...brands, ...brands];

  return (
    <section className="relative overflow-hidden border-y border-gray-100 bg-white py-9 sm:py-12">
      <div className="mx-auto mb-8 max-w-[1450px] px-5 text-center sm:px-10">
        <p className="text-[10px] font-black tracking-[3px] text-gray-400 sm:text-xs">
          BUILT FOR AMBITIOUS BUSINESSES & GROWING BRANDS
        </p>
      </div>

      <div className="relative overflow-hidden">
        <motion.div
          className="flex w-max items-center gap-12 px-6 sm:gap-20"
          animate={
            reduceMotion
              ? {}
              : {
                  x: ["0%", "-50%"],
                }
          }
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {repeatedBrands.map((brand, index) => (
            <span
              key={`${brand}-${index}`}
              className="shrink-0 text-xl font-black tracking-tighter text-gray-400 transition-colors duration-300 hover:text-[#ff541d] sm:text-2xl lg:text-3xl"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================
   INTRODUCTION SECTION
========================================= */

function IntroductionSection({ reduceMotion }) {
  return (
    <section className="relative overflow-hidden bg-[#fff8f3] px-5 py-20 text-[#171720] sm:px-10 sm:py-24 lg:py-32">

      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-orange-200/30 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">

          {/* LEFT CONTENT */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, x: -40 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-black tracking-[3px] text-[#ff541d]">
              MORE THAN AN AGENCY
            </span>

            <h2 className="mt-5 text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[68px]">
              Not just an agency.
              <br />
              Your{" "}
              <span className="font-serif italic text-[#ff541d]">
                growth
              </span>{" "}
              team.
            </h2>

            <div className="mt-7 h-1 w-20 rounded-full bg-[#ff541d]" />
          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, x: 40 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-base leading-8 text-gray-600 sm:text-lg">
              We combine creativity, technology and performance marketing
              to help businesses stand out in a competitive digital world.
              From building your online presence to generating qualified
              leads, we focus on creating digital experiences that move
              your business forward.
            </p>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#ff541d] px-7 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#e94714]"
            >
              Discover our approach

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </motion.div>
        </div>

        {/* STATS */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={reduceMotion ? {} : itemVariants}
              whileHover={reduceMotion ? {} : { y: -7 }}
              className="group relative overflow-hidden rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#ff541d]/40 hover:shadow-xl sm:p-7"
            >
              <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-orange-50 transition-colors duration-300 group-hover:bg-orange-100" />

              <span className="relative text-xs font-bold tracking-[2px] text-gray-400">
                0{index + 1}
              </span>

              <h3 className="relative mt-5 text-3xl font-black tracking-tight text-[#ff541d] sm:text-4xl lg:text-[42px]">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  reduceMotion={reduceMotion}
                />
              </h3>

              <p className="relative mt-3 text-xs font-semibold leading-6 text-gray-500 sm:text-sm">
                {stat.label}
              </p>

              <div className="mt-5 h-1 w-10 rounded-full bg-[#ff541d] transition-all duration-300 group-hover:w-20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================
   PROFESSIONAL SERVICE CARD
========================================= */

function ServiceCard({ service, reduceMotion }) {
  return (
    <motion.article
      variants={reduceMotion ? {} : itemVariants}
      whileHover={
        reduceMotion
          ? {}
          : {
              y: -8,
              scale: 1.015,
              transition: {
                duration: 0.3,
                ease: "easeOut",
              },
            }
      }
      className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1c1c27] p-6 text-white shadow-[0_15px_45px_rgba(0,0,0,0.18)] transition-all duration-500 hover:border-[#ff541d]/50 hover:shadow-[0_20px_55px_rgba(255,84,29,0.12)] sm:p-7"
    >

      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ff541d]/[0.08] blur-[65px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-orange-500/[0.05] blur-[65px]" />

      {/* CARD TOP */}

      <div className="relative z-10 flex items-center justify-between">
        <motion.div
          whileHover={
            reduceMotion
              ? {}
              : {
                  rotate: 8,
                  scale: 1.08,
                }
          }
          transition={{ duration: 0.3 }}
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff541d]/20 bg-[#ff541d]/10 text-2xl font-black text-[#ff541d]"
        >
          {service.icon}
        </motion.div>

        <span className="text-sm font-bold tracking-[2px] text-gray-500 transition-colors duration-300 group-hover:text-[#ff541d]">
          {service.number}
        </span>
      </div>

      {/* CARD CONTENT */}

      <div className="relative z-10 mt-8 flex-1">
        <h3 className="text-xl font-extrabold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#ff7043] sm:text-2xl">
          {service.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
          {service.description}
        </p>
      </div>

      {/* SERVICE TAGS */}

      <div className="relative z-10 mt-7 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-2 text-[10px] font-bold tracking-wide text-gray-400 transition-all duration-300 group-hover:border-[#ff541d]/20 group-hover:bg-[#ff541d]/[0.08] group-hover:text-orange-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* BOTTOM LINE AND ARROW */}

      <div className="relative z-10 mt-7 flex items-center justify-between">
        <div className="h-[2px] w-10 rounded-full bg-[#ff541d]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#ff541d]" />

        <Link
          href="/services"
          aria-label={`Explore ${service.title}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-lg text-white transition-all duration-300 hover:border-[#ff541d] hover:bg-[#ff541d] hover:text-white group-hover:border-[#ff541d]/40"
        >
          ↗
        </Link>
      </div>
    </motion.article>
  );
}

/* =========================================
   SERVICES SECTION
========================================= */

function ServicesSection({ reduceMotion }) {
  return (
    <section className="relative overflow-hidden bg-[#101018] px-5 py-20 text-white sm:px-10 sm:py-24 lg:py-32">

      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute -left-48 top-20 h-[450px] w-[450px] rounded-full bg-purple-600/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-[450px] w-[450px] rounded-full bg-orange-600/[0.08] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* SECTION HEADING */}

        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-black tracking-[3px] text-[#ff541d]">
              OUR EXPERTISE
            </span>

            <h2 className="mt-5 text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Everything you need to{" "}
              <span className="font-serif italic text-[#ff541d]">
                dominate online.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
              Powerful marketing, innovative technology and creative
              solutions to help your business grow.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition duration-300 hover:border-[#ff541d] hover:bg-[#ff541d]"
          >
            Explore all services

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </Link>
        </motion.div>

        {/* SERVICES GRID */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.05,
          }}
          className="grid grid-cols-1 gap-5 min-[520px]:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <ServiceCard
              key={service.number}
              service={service}
              reduceMotion={reduceMotion}
            />
          ))}
        </motion.div>

        {/* BOTTOM CTA */}

        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full bg-[#ff541d] px-8 py-4 text-sm font-black text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#e94714]"
          >
            View all services

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================
   MAIN HOME SECTIONS
========================================= */

export default function HomeSections() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="w-full overflow-hidden">

      {/* BRANDS */}

      <BrandsMarquee reduceMotion={reduceMotion} />

      {/* INTRODUCTION + STATS */}

      <IntroductionSection reduceMotion={reduceMotion} />

      {/* SERVICES */}

      <ServicesSection reduceMotion={reduceMotion} />

    </main>
  );
}