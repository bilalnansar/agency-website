
"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* =========================================
   DATA
========================================= */

const processSteps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description:
      "We understand your business, analyze your current digital presence and identify opportunities for growth.",
    tags: ["Research", "Analysis", "Strategy"],
  },
  {
    number: "02",
    title: "Strategy & Planning",
    description:
      "We build a clear roadmap with the right marketing channels, creative direction and measurable objectives.",
    tags: ["Planning", "Roadmap", "Goals"],
  },
  {
    number: "03",
    title: "Design & Execution",
    description:
      "Our team transforms the strategy into engaging campaigns, modern websites and effective digital experiences.",
    tags: ["Creative", "Development", "Marketing"],
  },
  {
    number: "04",
    title: "Optimize & Grow",
    description:
      "We monitor performance, improve what matters and continuously optimize your digital growth.",
    tags: ["Analytics", "Optimization", "Growth"],
  },
];

const features = [
  {
    number: "01",
    icon: "✳",
    title: "One team for everything",
    description:
      "From strategy and branding to development and marketing, everything works together under one roof.",
    className: "lg:col-span-2",
  },
  {
    number: "02",
    icon: "↗",
    title: "360° Digital Growth",
    description:
      "A complete digital approach focused on building your presence and creating opportunities.",
    className: "",
  },
  {
    number: "03",
    icon: "◈",
    title: "Data-Driven Decisions",
    description:
      "We use insights and performance data to make smarter decisions and improve results.",
    className: "",
  },
  {
    number: "04",
    icon: "◉",
    title: "Dedicated Support",
    description:
      "Clear communication, consistent updates and a team that understands your business.",
    className: "",
  },
  {
    number: "05",
    icon: "⚡",
    title: "Built for Long-Term Growth",
    description:
      "We focus on scalable digital solutions that support your business beyond today.",
    className: "lg:col-span-2",
  },
];

const testimonials = [
  {
    quote:
      "The team understood our vision and helped us improve our digital presence with a professional approach. Communication and execution were smooth throughout the project.",
    name: "Client Name",
    role: "Business Owner",
    company: "Company Name",
    initials: "CN",
  },
  {
    quote:
      "We needed a reliable digital partner who could understand our requirements and deliver a modern solution. The experience was organized, collaborative and professional.",
    name: "Client Name",
    role: "Managing Director",
    company: "Company Name",
    initials: "CN",
  },
  {
    quote:
      "From the initial planning to the final delivery, the process was clear and well managed. The team paid attention to the details that mattered to our business.",
    name: "Client Name",
    role: "Founder",
    company: "Company Name",
    initials: "CN",
  },
];

const faqs = [
  {
    question: "What services does your digital agency provide?",
    answer:
      "We provide digital marketing, social media management, Meta Ads, Google Ads, SEO, website development, e-commerce solutions, branding, CRM and automation services.",
  },
  {
    question: "How do we get started with your team?",
    answer:
      "Simply contact us through our contact page or WhatsApp. We will discuss your business goals, understand your requirements and suggest a suitable approach.",
  },
  {
    question: "Do you work with startups and established businesses?",
    answer:
      "Yes. We work with startups, small businesses and established companies. Our solutions are planned according to each business's goals and requirements.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "The timeline depends on the project scope, requirements and complexity. After understanding your project, we provide a clear estimated timeline.",
  },
  {
    question: "Will I receive updates about my project?",
    answer:
      "Yes. We believe in transparent communication and provide updates throughout the project so you can stay informed about progress.",
  },
  {
    question: "Can I choose individual services instead of a complete package?",
    answer:
      "Absolutely. You can choose individual services or combine multiple services into a digital growth solution based on your business needs.",
  },
];

/* =========================================
   ANIMATION VARIANTS
========================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

const slideLeft = {
  hidden: {
    opacity: 0,
    x: -55,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const slideRight = {
  hidden: {
    opacity: 0,
    x: 55,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================
   SECTION 1 — OUR PROCESS
========================================= */

function ProcessSection({ reduceMotion }) {
  return (
    <section className="relative overflow-hidden bg-[#101018] px-5 py-20 text-white sm:px-10 sm:py-24 lg:py-32">

      {/* BACKGROUND */}

      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-orange-500/[0.08] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-purple-500/[0.07] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* HEADING */}

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end"
        >
          <div>
            <span className="text-xs font-black tracking-[3px] text-[#ff541d]">
              HOW WE WORK
            </span>

            <h2 className="mt-5 text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              From audit to
              <br />
              <span className="font-serif italic text-[#ff541d]">
                real results.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-8 text-gray-400 sm:text-base lg:justify-self-end">
            Every successful digital journey starts with a clear strategy.
            Our structured process brings creativity, technology and
            performance together to move your business forward.
          </p>
        </motion.div>

        {/* PROCESS GRID */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={reduceMotion ? {} : index % 2 === 0 ? slideLeft : slideRight}
              whileHover={reduceMotion ? {} : { y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#1b1b27] p-6 transition-all duration-500 hover:border-[#ff541d]/40 hover:bg-[#20202c] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black tracking-[2px] text-[#ff541d]">
                  STEP {step.number}
                </span>

                <span className="text-3xl font-black text-white/[0.08] transition-colors duration-300 group-hover:text-[#ff541d]/30">
                  {step.number}
                </span>
              </div>

              <div className="mt-9 h-1 w-12 rounded-full bg-[#ff541d] transition-all duration-500 group-hover:w-20" />

              <h3 className="mt-6 text-xl font-extrabold text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {step.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {step.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-2 text-[9px] font-bold text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-orange-500/[0.06] blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

/* =========================================
   SECTION 2 — BUILT DIFFERENT
========================================= */

function BuiltDifferentSection({ reduceMotion }) {
  return (
    <section className="relative overflow-hidden bg-[#101018] px-5 py-20 text-white sm:px-10 sm:py-24 lg:py-28">

      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-orange-500/[0.07] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* HEADER */}

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12 text-center"
        >
          <span className="text-xs font-black tracking-[3px] text-[#ff541d]">
            THE DIFFERENCE
          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            Built different.
            <span className="font-serif italic text-[#ff541d]">
              {" "}Designed to grow.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            More than individual services. A connected digital team
            focused on helping your business move forward.
          </p>
        </motion.div>

        {/* FEATURES */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >

          {/* MAIN FEATURE */}

          <motion.div
            variants={reduceMotion ? {} : slideLeft}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#1c1c27] p-7 sm:p-8 lg:col-span-2 lg:row-span-2"
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-orange-500/[0.09] blur-[70px]" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <span className="text-4xl text-[#ff541d]">✳</span>

                <h3 className="mt-8 max-w-md text-3xl font-black leading-tight sm:text-4xl">
                  One team for ads, websites & everything digital.
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
                  One connected team for your digital strategy, creative
                  work, marketing campaigns and technology solutions.
                </p>
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-xs font-bold tracking-widest text-gray-500">
                  ALL UNDER ONE ROOF
                </span>

                <span className="text-3xl font-black text-[#ff541d]">
                  360°
                </span>
              </div>
            </div>
          </motion.div>

          {/* FEATURE CARDS */}

          {features.slice(1, 4).map((feature, index) => (
            <motion.div
              key={feature.number}
              variants={reduceMotion ? {} : index % 2 === 0 ? slideRight : slideLeft}
              whileHover={reduceMotion ? {} : { y: -7 }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#1c1c27] p-6 transition-all duration-300 hover:border-[#ff541d]/40 sm:p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-2xl text-[#ff541d]">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-lg font-extrabold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                {feature.description}
              </p>

              <span className="mt-6 block text-xs font-black tracking-widest text-[#ff541d]">
                {feature.number}
              </span>
            </motion.div>
          ))}

          {/* WIDE FEATURE */}

          <motion.div
            variants={reduceMotion ? {} : slideRight}
            whileHover={reduceMotion ? {} : { y: -7 }}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#ff541d] p-7 text-white transition-all duration-300 hover:shadow-[0_20px_50px_rgba(255,84,29,0.18)] sm:p-8 lg:col-span-2"
          >
            <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full border border-white/20" />
            <div className="absolute -right-4 -top-10 h-36 w-36 rounded-full border border-white/20" />

            <div className="relative z-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
              <div>
                <span className="text-3xl">⚡</span>

                <h3 className="mt-5 text-2xl font-black">
                  Built for long-term growth.
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  Digital solutions that evolve with your business
                  and help you stay ready for what comes next.
                </p>
              </div>

              <span className="shrink-0 text-6xl font-black tracking-tighter text-white/90 sm:text-7xl">
                24/7
              </span>
            </div>
          </motion.div>

        </motion.div>

        {/* BOTTOM TAGS */}

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "STRATEGY",
            "CREATIVITY",
            "TECHNOLOGY",
            "PERFORMANCE",
            "GROWTH",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 px-5 py-3 text-[9px] font-black tracking-[2px] text-gray-500 transition-colors duration-300 hover:border-[#ff541d]/50 hover:text-[#ff541d]"
            >
              {item}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}

/* =========================================
   SECTION 3 — TESTIMONIALS
========================================= */

function TestimonialsSection({ reduceMotion }) {
  const [active, setActive] = useState(0);

  const testimonial = testimonials[active];

  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 text-[#171720] sm:px-10 sm:py-24 lg:py-28">

      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-orange-100/70 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1150px]">

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center"
        >
          <span className="text-xs font-black tracking-[3px] text-[#ff541d]">
            CLIENT STORIES
          </span>

          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            Don't just take
            <span className="font-serif italic text-[#ff541d]">
              {" "}our word.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            The best way to understand our work is to hear from
            the people who have experienced it.
          </p>
        </motion.div>

        {/* TESTIMONIAL CARD */}

        <motion.div
          key={active}
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  x: 35,
                }
          }
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mt-12 overflow-hidden rounded-[30px] border border-orange-100 bg-[#fff8f3] p-7 shadow-[0_15px_50px_rgba(0,0,0,0.05)] sm:p-12 lg:p-16"
        >

          <span className="absolute right-7 top-3 font-serif text-[110px] font-black leading-none text-[#ff541d]/10 sm:right-12 sm:text-[150px]">
            “
          </span>

          <div className="relative z-10">

            <div className="flex items-center gap-1 text-[#ff541d]">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-xl">
                  ★
                </span>
              ))}
            </div>

            <p className="mt-8 max-w-4xl font-serif text-xl italic leading-relaxed text-[#24232c] sm:text-2xl lg:text-3xl">
              “{testimonial.quote}”
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-orange-200/70 pt-7">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#171720] text-sm font-black text-white">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="text-sm font-black">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>

              </div>

              {/* CONTROLS */}

              <div className="flex items-center gap-3">

                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setActive((active - 1 + testimonials.length) % testimonials.length)
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-lg transition hover:border-[#ff541d] hover:bg-[#ff541d] hover:text-white"
                >
                  ←
                </button>

                <span className="min-w-[55px] text-center text-xs font-black text-gray-500">
                  0{active + 1} / 0{testimonials.length}
                </span>

                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setActive((active + 1) % testimonials.length)
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff541d] text-lg text-white transition hover:bg-[#e94714]"
                >
                  →
                </button>

              </div>

            </div>
          </div>
        </motion.div>

        <p className="mt-5 text-center text-[10px] font-medium text-gray-400">
          Replace the sample testimonials with genuine client feedback before publishing.
        </p>

      </div>
    </section>
  );
}

/* =========================================
   SECTION 4 — FAQ
========================================= */

function FAQSection({ reduceMotion }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#fff8f3] px-5 py-20 text-[#171720] sm:px-10 sm:py-24 lg:py-28">

      <div className="relative z-10 mx-auto max-w-[950px]">

        {/* HEADER */}

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12 text-center"
        >
          <span className="text-xs font-black tracking-[3px] text-[#ff541d]">
            GOT QUESTIONS?
          </span>

          <h2 className="mt-5 text-4xl font-black sm:text-5xl">
            Questions?
            <span className="font-serif italic text-[#ff541d]">
              {" "}Answered.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500">
            Everything you need to know before starting your
            digital growth journey with us.
          </p>
        </motion.div>

        {/* FAQ LIST */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-3"
        >

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                variants={reduceMotion ? {} : fadeUp}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#ff541d]/30 bg-white shadow-[0_10px_30px_rgba(255,84,29,0.07)]"
                    : "border-orange-100 bg-white/70 hover:border-orange-200"
                }`}
              >

                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                >

                  <span className="flex items-center gap-4">
                    <span className="text-xs font-black text-[#ff541d]">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-extrabold sm:text-base">
                      {faq.question}
                    </span>
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-[#ff541d] text-white"
                        : "bg-orange-50 text-[#ff541d]"
                    }`}
                  >
                    +
                  </span>

                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: "easeInOut",
                  }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 pl-14 text-sm leading-7 text-gray-500 sm:px-7 sm:pl-[68px]">
                    {faq.answer}
                  </p>
                </motion.div>

              </motion.div>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
}

/* =========================================
   SECTION 5 — FINAL CTA
========================================= */

function FinalCTASection({ reduceMotion }) {
  return (
    <section className="relative overflow-hidden bg-[#fff8f3] px-5 pb-20 sm:px-10 sm:pb-24 lg:pb-28">

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        className="relative mx-auto max-w-[1450px] overflow-hidden rounded-[30px] bg-[#11111b] px-6 py-14 text-center text-white shadow-[0_20px_70px_rgba(0,0,0,0.13)] sm:px-12 sm:py-20 lg:py-24"
      >

        {/* BACKGROUND EFFECTS */}

        <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full bg-orange-500/15 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-purple-500/10 blur-[110px]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[length:24px_24px]" />
        </div>

        <div className="relative z-10">

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-[10px] font-black tracking-[2px] text-[#ff7043]">
            <span className="h-2 w-2 rounded-full bg-[#ff541d]" />
            LET'S WORK TOGETHER
          </span>

          <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Let's build your
            <span className="block font-serif italic text-[#ff541d]">
              digital growth engine.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
            Have an idea, a business challenge or a growth goal?
            Let's discuss how we can turn it into something meaningful.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 min-[420px]:flex-row">

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#ff541d] px-7 py-4 text-sm font-black text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#e94714]"
            >
              Start a project

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            <Link
              href="https://wa.me/971000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-green-400 hover:bg-green-500/10"
            >
              WhatsApp us

              <span className="text-green-400">↗</span>
            </Link>

          </div>

          <p className="mt-8 text-[10px] font-semibold tracking-widest text-gray-600">
            STRATEGY · CREATIVITY · TECHNOLOGY · GROWTH
          </p>

        </div>
      </motion.div>
    </section>
  );
}

/* =========================================
   MAIN EXPORT
========================================= */

export default function AfterWorkSections() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="w-full overflow-hidden">

      {/* 01 — PROCESS */}

      <ProcessSection reduceMotion={reduceMotion} />

      {/* 02 — BUILT DIFFERENT */}

      <BuiltDifferentSection reduceMotion={reduceMotion} />

      {/* 03 — CLIENT TESTIMONIALS */}

      <TestimonialsSection reduceMotion={reduceMotion} />

      {/* 04 — FAQ */}

      <FAQSection reduceMotion={reduceMotion} />

      {/* 05 — FINAL CTA */}

      <FinalCTASection reduceMotion={reduceMotion} />

    </main>
  );
}
