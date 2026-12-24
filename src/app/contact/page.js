
"use client";

import { useEffect, useRef, useState } from "react";

import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import {
  DM_Sans,
  Instrument_Serif,
  Sora,
} from "next/font/google";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// FONTS

const body = DM_Sans({
  subsets: ["latin"],
  display: "swap",
});

const headFont = Sora({
  subsets: ["latin"],
  variable: "--head",
  display: "swap",
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--serif",
  display: "swap",
});

// CONSTANTS

const PHONE = "919353241391";
const EMAIL = "contact@digitalngage.com";

const head =
  "font-[family-name:var(--head)] font-bold tracking-tight";

const serif =
  "font-[family-name:var(--serif)] font-normal italic text-[#FF5A1F]";

const eyebrow =
  "text-[11px] font-bold uppercase tracking-[2.5px] text-[#FF5A1F]";

const h2 = `${head} text-3xl leading-tight sm:text-4xl lg:text-5xl`;

const input =
  "mt-2 w-full rounded-xl border border-[#EAE2DC] bg-[#FFFCF9] px-4 py-3.5 text-sm font-medium text-[#171622] outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-[#FFB18F] focus:border-[#FF5A1F] focus:ring-4 focus:ring-[#FF5A1F]/10";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]";

// CONTACT CARDS

const cards = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 93532 41391",
    href: `tel:+${PHONE}`,
    type: "phone",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us now",
    href: `https://wa.me/${PHONE}`,
    type: "whatsapp",
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    type: "email",
  },

];

const includes = [
  "Full digital presence audit",
  "Competitor landscape analysis",
  "Custom service recommendations",
  "Estimated ROI projection",
];

const services = {
  social: "Social Media Marketing",
  ads: "Meta & Google Ads",
  seo: "SEO & Local SEO",
  web: "Website Development",
  ecommerce: "E-commerce Stores",
  crm: "CRM & Custom Software",
  leads: "Lead Generation",
  apps: "App Development",
  branding: "Branding & Design",
  video: "Video & Reels",
  automation: "Marketing Automation",
  reputation: "Reputation Management",
  structural: "Structural Design & Engineering",
};

const budgets = [
  "Under ₹25k",
  "₹25k–50k",
  "₹50k–1L",
  "₹1L+",
];

const brands =
  "MakeMyTrip|Luminous|Cuemath|ET Money|Mindtickle|Amagi|Loom Solar|Imarticus|Unlu|Amber|Travel Khana|Medikoe|StarQuik|Hotpack|DogSpot.in|Orion Sutures|Khanna Gems|Ojas Ayurveda|GreenSole|PowerMaster|No Scars|Ketomac|Torque|Hempstrol|MFIX|MedBilling Experts|Kiran Udyog|Solvabuild|Unlimited Greens|Letstacle|Centum|Qmaths.in|Pixel|getSmartcoders|Flatworld Edge|Entermission|Events High|IQ4I|ShoreWise|Medbill|NutriFit|Lift Up|Colonelz|NurtureLabz|Sachin Gujar & Associates|ExpressGiftService|Homz|Anthyesti|OvnTech".split("|");

// SCROLL REVEAL

const reveal = (x = 0, y = 35, delay = 0) => ({
  initial: {
    opacity: 0,
    x,
    y,
  },

  whileInView: {
    opacity: 1,
    x: 0,
    y: 0,
  },

  viewport: {
    once: true,
    amount: 0.12,
  },

  transition: {
    duration: 0.7,
    delay,
    ease: [0.22, 1, 0.36, 1],
  },
});

// 3D TILT

function Tilt({ children, className = "", max = 7 }) {
  const shouldReduceMotion = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  const rotateX = useSpring(rx, {
    stiffness: 180,
    damping: 22,
  });

  const rotateY = useSpring(ry, {
    stiffness: 180,
    damping: 22,
  });

  const move = (e) => {
    if (
      shouldReduceMotion ||
      e.pointerType !== "mouse"
    ) return;

    const rect = e.currentTarget.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    ry.set(
      ((e.clientX - rect.left) / rect.width - 0.5) * max
    );

    rx.set(
      -((e.clientY - rect.top) / rect.height - 0.5) * max
    );
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={reset}
      style={
        shouldReduceMotion
          ? {}
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

// BRAND LOGO

function Logo({ name }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  const file = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return (
    <>
      {!failed ? (
        <img
          ref={ref}
          src={`/brands/${file}.png`}
          alt={`${name} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="max-h-11 max-w-full object-contain transition duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="break-words text-center text-xs font-bold text-gray-600 sm:text-sm">
          {name}
        </span>
      )}
    </>
  );
}

// CONTACT PAGE

export default function ContactPage() {
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");

  // AUTO SELECT SERVICE FROM URL

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selected = params.get("service");

    if (selected && services[selected]) {
      setService(services[selected]);
    }
  }, []);

  // WHATSAPP FORM SUBMISSION

  const send = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    if (!form.reportValidity()) return;

    const data = Object.fromEntries(
      new FormData(form)
    );

    const message = `New Enquiry

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email || "Not provided"}
Company: ${data.company || "Not provided"}
Service: ${service}
Budget: ${budget || "Not specified"}
Goals: ${data.goals || "Not provided"}`;

    const whatsappURL =
      `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // REUSABLE INPUT

  const field = (name, label, props = {}) => (
    <label
      key={name}
      className="block text-xs font-bold text-[#171622]"
    >
      {label}

      <input
        name={name}
        className={input}
        {...props}
      />
    </label>
  );

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`${body.className} ${headFont.variable} ${serifFont.variable} overflow-x-clip bg-[#FFF8F3] text-[#171622] antialiased`}
      >
        <Navbar />

        {/* HERO */}

        <section className="relative isolate overflow-hidden bg-[#101019] bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-[size:60px_60px] px-5 pb-24 pt-32 text-white sm:px-10 sm:pb-32 sm:pt-40 lg:pb-44">

          {/* DECORATIVE ELEMENTS */}

          <motion.span
            aria-hidden="true"
            animate={{
              y: [0, 18, 0],
              x: [0, 10, 0],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[18%] top-24 h-8 w-8 rounded-full border border-[#FF5A1F]/60"
          />

          <motion.span
            aria-hidden="true"
            animate={{
              y: [0, -16, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute right-[30%] top-40 h-2 w-2 rounded-full bg-[#FF5A1F]"
          />

          <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#FF5A1F]/10 blur-[100px]" />

          <motion.div
            {...reveal(-35, 0)}
            className="relative mx-auto max-w-[1180px]"
          >
            <p className="mb-6 text-xs font-medium tracking-wide text-white/50">
              Home <span className="mx-2 text-[#FF5A1F]">/</span> Contact
            </p>

            <h1
              className={`${head} max-w-4xl text-[42px] leading-[1.15] sm:text-6xl lg:text-7xl`}
            >
              Let's grow{" "}
              <span className={serif}>
                together.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Tell us about your business. We'll analyse your
              digital presence and send a custom strategy —
              free, with no commitment.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-semibold text-white/60">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              Available for new projects
            </div>
          </motion.div>
        </section>

        {/* CONTACT SECTION */}

        <section className="bg-[#FFF8F3] px-5 pb-20 pt-10 sm:px-10 lg:pb-28 lg:pt-0">

          <div className="mx-auto grid max-w-[1180px] items-start gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">

            {/* LEFT SIDE */}

            <div className="relative space-y-4 lg:-mt-28">

              {cards.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    {...reveal(-35, 0, i * 0.07)}
                  >
                    <Tilt>
                      <a
                        href={item.href || undefined}
                        target={
                          item.type === "whatsapp"
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          item.type === "whatsapp"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        aria-label={`${item.label}: ${item.value}`}
                        className={`group flex min-w-0 items-center gap-4 rounded-2xl border border-[#EDE3DC] bg-white p-4 transition-all duration-300 sm:p-5 ${
                          item.href
                            ? "hover:-translate-y-1 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:shadow-xl hover:shadow-[#FF5A1F]/10"
                            : "cursor-default"
                        }`}
                      >
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white transition-colors duration-300 ${
                            item.type === "whatsapp"
                              ? "bg-[#25D366] group-hover:bg-white group-hover:text-[#25D366]"
                              : "bg-[#FF5A1F] group-hover:bg-white group-hover:text-[#FF5A1F]"
                          }`}
                        >
                          <Icon size={19} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={`mb-1 block text-[10px] font-bold uppercase tracking-[2px] ${
                              item.type === "whatsapp"
                                ? "text-gray-500 group-hover:text-black/60"
                                : "text-gray-400 group-hover:text-white/70"
                            }`}
                          >
                            {item.label}
                          </span>

                          <span
                            className={`block break-words text-sm font-bold ${
                              item.type === "whatsapp"
                                ? "text-[#171622] group-hover:text-black"
                                : "text-[#171622] group-hover:text-white"
                            }`}
                          >
                            {item.value}
                          </span>
                        </span>

                        {item.href && (
                          <ArrowRight
                            size={17}
                            className="shrink-0 text-[#FF5A1F] transition duration-300 group-hover:translate-x-1 group-hover:text-white"
                          />
                        )}
                      </a>
                    </Tilt>
                  </motion.div>
                );
              })}

              {/* CONSULTATION CARD */}

              <motion.div {...reveal(0, 25, 0.15)}>
                <Tilt
                  max={5}
                  className="rounded-3xl bg-[#101019] p-5 text-white shadow-xl shadow-black/5 sm:p-7"
                >
                  <div className="mb-6">
                    <span className="mb-4 inline-flex rounded-full bg-[#FF5A1F]/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FF8052]">
                      Free consultation
                    </span>

                    <h3
                      className={`${head} text-xl leading-snug sm:text-2xl`}
                    >
                      Your free consultation includes
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-white/50">
                      Everything you need to plan your next
                      digital growth move.
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs font-medium leading-5 text-white/80 transition duration-300 hover:translate-x-1 hover:border-[#FF5A1F]/40 hover:bg-[#FF5A1F]/10 sm:text-sm"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5A1F] text-white">
                          <Check size={12} />
                        </span>

                        {item}
                      </li>
                    ))}
                  </ul>
                </Tilt>
              </motion.div>
            </div>

            {/* CONTACT FORM */}

            <motion.form
              {...reveal(35, 0, 0.1)}
              onSubmit={send}
              className="relative rounded-[26px] border border-[#F0E9E3] bg-white p-5 shadow-xl shadow-black/[0.04] sm:p-8 lg:-mt-28 lg:rounded-[30px] lg:p-10"
            >
              <div className="mb-8">
                <span className="mb-3 inline-flex rounded-full bg-[#FFF0E6] px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FF5A1F]">
                  Let's talk business
                </span>

                <h2
                  className={`${head} text-2xl sm:text-3xl`}
                >
                  Send us a message
                </h2>

                <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
                  Tell us a little about your project. Our team
                  will get back to you shortly.
                </p>
              </div>

              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">

                {field("name", "Your name *", {
                  required: true,
                  placeholder: "Enter your name",
                  autoComplete: "name",
                  maxLength: 100,
                })}

                {field("phone", "Phone / WhatsApp *", {
                  required: true,
                  type: "tel",
                  placeholder: "Enter phone number",
                  autoComplete: "tel",
                  maxLength: 25,
                })}

                {field("email", "Email address", {
                  type: "email",
                  placeholder: "Enter email address",
                  autoComplete: "email",
                  maxLength: 150,
                })}

                {field("company", "Company / brand", {
                  placeholder: "Enter company name",
                  maxLength: 150,
                })}
              </div>

              {/* SERVICE */}

              <label className="mt-6 block text-xs font-bold text-[#171622]">
                Service required *

                <select
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={input}
                >
                  <option value="">
                    Select a service...
                  </option>

                  {Object.values(services).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              {/* BUDGET */}

              <div className="mt-6">
                <p className="mb-3 text-xs font-bold text-[#171622]">
                  Monthly budget
                  <span className="ml-2 font-normal text-gray-400">
                    (Optional)
                  </span>
                </p>

                <div className="flex flex-wrap gap-2">
                  {budgets.map((item) => (
                    <button
                      type="button"
                      key={item}
                      aria-pressed={budget === item}
                      onClick={() =>
                        setBudget(
                          budget === item ? "" : item
                        )
                      }
                      className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                        budget === item
                          ? "border-[#FF5A1F] bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/20"
                          : "border-[#EAE2DC] bg-white text-gray-600 hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* GOALS */}

              <label className="mt-6 block text-xs font-bold text-[#171622]">
                Tell us about your goals

                <textarea
                  name="goals"
                  rows={4}
                  maxLength={2000}
                  className={`${input} resize-y`}
                  placeholder="Tell us what you want to achieve with your business..."
                />
              </label>

              {/* SUBMIT */}

              <button
                type="submit"
                className={`${btn} mt-7 w-full bg-[#FF5A1F] text-white shadow-lg shadow-[#FF5A1F]/15 hover:bg-[#101019]`}
              >
                Send message

                <ArrowRight size={17} />
              </button>

              <p className="mt-4 text-center text-[11px] leading-5 text-gray-400">
                We typically reply within 24 hours. Your details
                are only used to respond to your enquiry.
              </p>
            </motion.form>
          </div>
        </section>

        {/* QUICK CONTACT */}

        <motion.section
          {...reveal(0, 30)}
          className="relative overflow-hidden bg-[#FFF0E6] px-5 py-16 text-center sm:py-20 lg:py-24"
        >
          <div className="pointer-events-none absolute -left-32 top-0 h-64 w-64 rounded-full bg-[#FF5A1F]/10 blur-[90px]" />

          <div className="relative mx-auto max-w-3xl">
            <p className={eyebrow}>
              — Prefer to talk?
            </p>

            <h2 className={`${h2} mt-5`}>
              We're one tap{" "}
              <span className={serif}>away.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-600">
              Have a question or ready to start your next project?
              Reach out to our team directly.
            </p>

            <div className="mx-auto mt-9 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">

              <a
                href={`tel:+${PHONE}`}
                className={`${btn} border border-[#171622]/20 bg-transparent text-[#171622] hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white`}
              >
                <Phone size={16} />
                Call us
              </a>

              <a
                href={`https://wa.me/${PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-[#25D366] text-white hover:bg-[#1DB954]`}
              >
                <MessageCircle size={16} />
                WhatsApp us
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className={`${btn} border border-[#171622]/20 bg-transparent text-[#171622] hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white`}
              >
                <Mail size={16} />
                Email us
              </a>
            </div>
          </div>
        </motion.section>

        {/* BRANDS */}

        <section className="bg-[#FFF8F3] px-5 py-16 sm:px-10 lg:py-24">

          <div className="mx-auto max-w-[1180px]">

            <motion.div
              {...reveal()}
              className="mb-10 grid items-end gap-5 md:grid-cols-2 lg:mb-14"
            >
              <div>
                <p className={eyebrow}>
                  — Brands we've worked with
                </p>

                <h2 className={`${h2} mt-4`}>
                  Trusted by{" "}
                  <span className={serif}>
                    50+ brands.
                  </span>
                </h2>
              </div>

              <p className="text-sm leading-7 text-gray-500 sm:text-base">
                From startups and D2C labels to listed companies —
                marketing, websites, design and technology for
                brands across travel, education, health, energy,
                finance and retail.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-7">

              {brands.map((brand, i) => (
                <motion.div
                  key={brand}
                  {...reveal(0, 20, (i % 7) * 0.035)}
                >
                  <Tilt
                    max={5}
                    className="group flex h-[76px] items-center justify-center rounded-2xl border border-[#EFE8E2] bg-white p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5A1F]/50 hover:shadow-lg hover:shadow-black/[0.04] sm:h-24 sm:p-4"
                  >
                    <Logo name={brand} />
                  </Tilt>
                </motion.div>
              ))}

            </div>
          </div>
        </section>

        {/* FOOTER */}

        <Footer />

        {/* FLOATING WHATSAPP */}

       

      </main>
    </MotionConfig>
  );
}
