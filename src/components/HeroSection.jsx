
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useInView,
  animate,
} from "framer-motion";

/* =========================================
   ANIMATED NETWORK BACKGROUND
========================================= */

function NetworkBackground({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame;
    let particles = [];

    const colors = [
      "#ff541d",
      "#8b5cf6",
      "#6366f1",
      "#ec4899",
      "#eab308",
    ];

    const createParticles = () => {
      const count = Math.min(
        Math.max(Math.floor(width / 17), 35),
        100
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 175) {
            const opacity = (1 - distance / 175) * 0.22;

            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(255,110,55,${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      particles.forEach((particle) => {
        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = particle.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    const animateParticles = () => {
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1;
        }
      });

      draw();
      animationFrame = requestAnimationFrame(animateParticles);
    };

    resizeCanvas();

    if (!reduceMotion) {
      animationFrame = requestAnimationFrame(animateParticles);
    }

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

/* =========================================
   ANIMATION VARIANTS
========================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

/* =========================================
   ANIMATED COUNTER
========================================= */

function Counter({ value, suffix = "", duration = 2 }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    return motionValue.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [motionValue]);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, value, {
      duration,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, value, duration, motionValue]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* =========================================
   SERVICES DATA
========================================= */

const services = [
  "Social Media",
  "Meta Ads",
  "Google Ads",
  "SEO Optimization",
  "Web Development",
  "E-commerce",
  "Mobile Apps",
  "CRM Software",
  "Lead Generation",
  "Branding",
];

/* =========================================
   CLIENT BRANDS
========================================= */

const brandRows = [
  [
    { name: "TORQUE", style: "font-serif tracking-wider" },
    { name: "Hempstral", style: "font-serif italic" },
    { name: "MFIX", style: "font-black tracking-wide text-blue-700" },
    { name: "make my trip", style: "font-bold text-blue-700" },
    { name: "LUMINOUS", style: "font-black tracking-tight text-blue-800" },
    { name: "CUEMATH", style: "font-black tracking-tight" },
    { name: "ET Money", style: "font-bold text-emerald-700" },
    { name: "flatworld EDGE", style: "font-bold text-red-600" },
  ],
  [
    { name: "ENTER MISSION", style: "font-black italic text-red-600" },
    { name: "Events High", style: "font-bold" },
    { name: "IQ4I", style: "font-serif font-bold text-blue-700" },
    { name: "ShoreWise", style: "font-bold text-blue-800" },
    { name: "Medbill", style: "font-black italic text-sky-700" },
    { name: "NutriFi", style: "font-bold text-emerald-700" },
    { name: "Delta Infrastructure", style: "font-bold" },
  ],
];

const brandNames = [
  {
    name: "Delta Infrastructures",
    initials: "D",
    color: "bg-violet-600",
  },
  {
    name: "Fenatek",
    initials: "F",
    color: "bg-orange-500",
  },
  {
    name: "Honoon Oil",
    initials: "H",
    color: "bg-black",
  },
  {
    name: "MIAS International",
    initials: "MI",
    color: "bg-pink-500",
  },
  {
    name: "Promag Engineering",
    initials: "PE",
    color: "bg-cyan-600",
  },
];

/* =========================================
   LOGO MARQUEE
========================================= */

function LogoMarquee({
  brands,
  reverse = false,
  reduceMotion,
}) {
  const repeatedBrands = [...brands, ...brands];

  return (
    <div className="group relative overflow-hidden">
      <motion.div
        className="flex w-max items-center gap-4 px-2 sm:gap-5"
        animate={
          reduceMotion
            ? {}
            : {
                x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
              }
        }
        transition={{
          duration: reverse ? 35 : 40,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {repeatedBrands.map((brand, index) => (
          <div
            key={`${brand.name}-${index}`}
            className="flex h-[100px] w-[190px] shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#ff541d]/40 hover:shadow-lg sm:h-[120px] sm:w-[235px]"
          >
            <span
              className={`text-center text-xl text-gray-800 sm:text-2xl ${brand.style}`}
            >
              {brand.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* =========================================
   BRAND NAME MARQUEE
========================================= */

function BrandNameMarquee({ reduceMotion }) {
  const repeated = [...brandNames, ...brandNames];

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex w-max items-center gap-10 sm:gap-16"
        animate={
          reduceMotion
            ? {}
            : {
                x: ["-50%", "0%"],
              }
        }
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {repeated.map((brand, index) => (
          <div
            key={`${brand.name}-${index}`}
            className="flex shrink-0 items-center gap-3 sm:gap-4"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-black text-white sm:h-12 sm:w-12 ${brand.color}`}
            >
              {brand.initials}
            </div>

            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-gray-700 sm:text-2xl">
              {brand.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* =========================================
   HERO SECTION
========================================= */

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* HERO SECTION */}

      <section className="relative isolate flex min-h-[850px] items-center overflow-hidden bg-[#101019] px-5 pb-20 pt-36 text-white sm:px-8 lg:min-h-screen lg:px-12 lg:pt-32">

        <NetworkBackground reduceMotion={shouldReduceMotion} />

        {/* GRID BACKGROUND */}

        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-50"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
            maskImage:
              "linear-gradient(to bottom, black 70%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 70%, transparent 100%)",
          }}
        />

        {/* GLOW */}

        <div className="pointer-events-none absolute -left-48 top-20 z-0 h-[500px] w-[500px] rounded-full bg-purple-700/10 blur-[150px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 z-0 h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[150px]" />

        {/* CONTENT */}

        <div className="relative z-10 mx-auto grid w-full max-w-[1650px] items-center gap-12 lg:grid-cols-[1.45fr_0.75fr] lg:gap-10">

          {/* LEFT SIDE */}

          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            {/* BADGE */}

            <motion.div variants={fadeUp}>
              <span className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-500/20 bg-orange-500/10 px-5 py-3 text-xs font-bold text-[#ff541d] sm:text-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime-400" />
                </span>

                India's growth-first digital agency
              </span>
            </motion.div>

            {/* HEADING */}

            <motion.h1
              variants={fadeUp}
              className="max-w-[1050px] text-[clamp(3.3rem,7.3vw,7.3rem)] font-black leading-[0.99] tracking-[-0.065em]"
            >
              We make brands

              <br />

              <span className="text-[#ff541d]">rank #1.</span>

              <span className="ml-2 inline-block font-serif font-medium italic tracking-[-0.055em] text-white sm:ml-5">
                digitally.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-[780px] text-base leading-8 text-gray-400 sm:text-lg lg:text-xl"
            >
              DigitalNgage is a full-stack{" "}
              <strong className="font-bold text-white">
                digital marketing & technology
              </strong>{" "}
              agency. Social media, Meta & Google Ads, SEO, websites,
              e-commerce, apps and custom CRM software — strategy,
              creative and code under one roof.
            </motion.p>

            {/* BUTTONS */}

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-5 rounded-full bg-[#ff541d] px-8 py-5 text-sm font-extrabold text-white shadow-[0_10px_40px_rgba(255,84,29,0.18)] transition duration-300 hover:-translate-y-1 hover:bg-[#ff541d] hover:text-black"
              >
                Get a free growth audit

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/work"
                className="group inline-flex items-center justify-center gap-4 rounded-full border border-white/50 px-8 py-5 text-sm font-bold text-white transition duration-300 hover:border-white hover:bg-[#ff541d] hover:text-black"
              >
                See our work

                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            </motion.div>

            {/* TRUSTED BY */}

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center gap-5 sm:gap-7"
            >
              <div className="flex -space-x-3">
                {["M", "D", "K", "F", "P"].map((item, index) => (
                  <div
                    key={item}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#101019] text-sm font-black text-white ${
                      [
                        "bg-orange-500",
                        "bg-violet-600",
                        "bg-pink-600",
                        "bg-emerald-700",
                        "bg-amber-500 text-black",
                      ][index]
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div>
                <div className="flex gap-1 text-base text-amber-400">
                  {"★★★★★".split("").map((star, index) => (
                    <span key={index}>{star}</span>
                  ))}
                </div>

                <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                  Trusted by ambitious brands
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT FLOATING CARDS */}

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: "easeOut",
            }}
            className="relative mx-auto h-[390px] w-full max-w-[440px] sm:h-[500px] lg:h-[540px]"
          >
            {/* ROAS CARD */}

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="absolute right-0 top-5 w-48 rounded-3xl border border-white/10 bg-[#252530]/90 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:w-52"
            >
              <p className="text-[11px] font-bold tracking-[2px] text-gray-400">
                AVERAGE ROAS
              </p>

              <h2 className="mt-3 text-3xl font-black">
                3x–10x{" "}
                <span className="text-sm text-lime-400">▲</span>
              </h2>

              <div className="mt-5 flex h-12 items-end gap-1.5">
                {[12, 19, 24, 28, 35, 41, 48].map((height, index) => (
                  <motion.span
                    key={index}
                    className="w-4 rounded-t-md bg-[#ff541d]"
                    initial={{ height: 0 }}
                    animate={{ height }}
                    transition={{
                      duration: 0.6,
                      delay: 0.6 + index * 0.08,
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* LEADS CARD */}

            <motion.div
              animate={
                shouldReduceMotion ? {} : { y: [0, -12, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-0 top-[46%] rounded-3xl border border-white/10 bg-[#252530]/90 p-6 shadow-2xl backdrop-blur-2xl sm:p-7"
            >
              <p className="text-[11px] font-bold tracking-[2px] text-gray-400">
                LEADS IN CRM
              </p>

              <h2 className="mt-3 text-4xl font-black">
                <Counter value={6000} suffix="+" />
              </h2>
            </motion.div>

            {/* GOOGLE CARD */}

            <motion.div
              animate={
                shouldReduceMotion ? {} : { y: [0, 12, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-3 right-0 flex items-center gap-4 rounded-3xl border border-white/10 bg-[#252530]/90 p-5 shadow-2xl backdrop-blur-2xl sm:p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-3xl font-black text-blue-500">
                G
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-[1.5px] text-gray-400">
                  GOOGLE RANKING GOAL
                </p>

                <h2 className="mt-1 text-2xl font-black">
                  Page #1
                </h2>
              </div>
            </motion.div>

            {/* ORBIT */}

            <motion.div
              animate={
                shouldReduceMotion ? {} : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-[45%] top-[15%] -z-10 h-40 w-40 rounded-full border border-dashed border-orange-500/20"
            />

            <div className="absolute left-[50%] top-[20%] -z-10 h-28 w-28 rounded-full bg-orange-500/10 blur-3xl" />

          </motion.div>
        </div>

        {/* SCROLL INDICATOR */}

        <motion.div
          animate={
            shouldReduceMotion ? {} : { y: [0, 8, 0] }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        >
          <span className="flex h-10 w-7 items-center justify-center rounded-full border border-white/40 text-sm">
            ↓
          </span>

          <span className="text-[10px] tracking-[4px] text-gray-500">
            SCROLL
          </span>
        </motion.div>

      </section>

      {/* =====================================
          SERVICES MARQUEE
      ===================================== */}

      <section className="relative z-20 overflow-hidden border-y border-orange-400/20 bg-[#ff541d] py-5 sm:py-6">

        <motion.div
          className="flex w-max items-center gap-10"
          animate={
            shouldReduceMotion
              ? {}
              : { x: ["0%", "-50%"] }
          }
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...services, ...services].map((service, index) => (
            <div
              key={`${service}-${index}`}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="text-lg font-black text-white sm:text-2xl">
                {service}
              </span>

              <span className="text-2xl text-white/70">✦</span>
            </div>
          ))}
        </motion.div>

      </section>

      {/* =====================================
          TRUSTED BRANDS
      ===================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">

        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-orange-100/50 blur-[100px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-purple-100/40 blur-[100px]" />

        <div className="relative z-10">

          {/* HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 px-5 text-center sm:mb-12"
          >
            <p className="text-xs font-extrabold tracking-[4px] text-[#ff541d] sm:text-sm">
              OUR CLIENTS
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#171720] sm:text-4xl lg:text-5xl">
              50+ Brands That Grow
              <span className="text-[#ff541d]"> With Us.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Building meaningful partnerships and delivering
              digital experiences that help ambitious brands grow.
            </p>
          </motion.div>

          {/* LOGO ROW 1 */}

          <div className="mb-5">
            <LogoMarquee
              brands={brandRows[0]}
              reduceMotion={shouldReduceMotion}
            />
          </div>

          {/* LOGO ROW 2 */}

          <div className="mb-12">
            <LogoMarquee
              brands={brandRows[1]}
              reverse
              reduceMotion={shouldReduceMotion}
            />
          </div>

          {/* TEXT MARQUEE */}

          <div className="border-y border-gray-100 bg-[#fafafa] py-7 sm:py-9">
            <BrandNameMarquee
              reduceMotion={shouldReduceMotion}
            />
          </div>

        </div>
      </section>

      {/* =====================================
          STATISTICS SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-[#101019] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">

        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-orange-600/10 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="relative z-10 mx-auto grid max-w-[1350px] grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">

          {[
            {
              value: 50,
              suffix: "+",
              title: "Brands Served",
              description: "Growing businesses",
            },
            {
              value: 100,
              suffix: "+",
              title: "Projects Delivered",
              description: "Successful projects",
            },
            {
              value: 10,
              suffix: "x",
              title: "Growth Potential",
              description: "Performance focused",
            },
            {
              value: 6,
              suffix: "+",
              title: "Digital Services",
              description: "Everything under one roof",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className="group border-l-2 border-[#ff541d] pl-4 sm:pl-6"
            >
              <h3 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                />
              </h3>

              <p className="mt-3 text-sm font-bold text-white sm:text-base">
                {stat.title}
              </p>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                {stat.description}
              </p>
            </motion.div>
          ))}

        </div>
      </section>
    </>
  );
}
