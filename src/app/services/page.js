
"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowRight,
  ArrowUp,
  Check,
  MessageCircle,
  Share2,
  Megaphone,
  Search,
  Monitor,
  ShoppingCart,
  Database,
  Target,
  Smartphone,
  Palette,
  Video,
  Zap,
  ShieldCheck,
  Building2,
  Mail,
} from "lucide-react";

import {
  Bricolage_Grotesque,
  DM_Sans,
  Instrument_Serif,
} from "next/font/google";

import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// FONTS

const body = DM_Sans({
  subsets: ["latin"],
  display: "swap",
});

const headFont = Bricolage_Grotesque({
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

// TYPOGRAPHY

const serif =
  "font-[family-name:var(--serif)] font-normal italic text-[#FF5A1F]";

const head =
  "font-[family-name:var(--head)] font-extrabold tracking-tight";

const eyebrow =
  "text-[10px] font-bold uppercase tracking-[2.5px] text-[#FF5A1F]";

const orangeButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E94C16] active:scale-95";

// ANIMATION

const fade = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1],
  },
};

// SERVICE DATA

const raw = [
  [
    "social",
    "Social Media",
    "Social Media Marketing",
    "Turn followers into",
    "customers.",
    "Grow my social media",
    "We run your Instagram, Facebook, LinkedIn and YouTube like an in-house team — planning, designing, posting and replying — so your brand shows up consistently and builds real trust.",
    "Monthly content calendar & strategy|Reels, carousels & story design|Captions, hashtags & copywriting|Community management & DMs|Influencer & creator collaborations|Monthly insights & growth report",
    [["Daily", "content & monitoring"], ["4", "platforms managed"]],
  ],
  [
    "ads",
    "Meta & Google Ads",
    "Meta & Google Ads",
    "Ads that pay for",
    "themselves.",
    "Start my ad campaign",
    "Performance campaigns on Facebook, Instagram, Google Search, Shopping, Display and YouTube — built on audience research, sharp creatives and relentless testing.",
    "Campaign strategy & full setup|Pixel, Conversions API & GA4 tracking|Audience research & targeting|Ad creatives & copy that convert|A/B testing, retargeting & lookalikes|Weekly reporting & budget scaling",
    [["3x–10x", "average ROAS"], ["24/7", "monitoring"]],
  ],
  [
    "seo",
    "SEO",
    "SEO & Local SEO",
    "Be found on",
    "Page 1.",
    "Boost my rankings",
    "Rank higher on Google and earn free, consistent traffic with a proven framework — technical fixes, keyword strategy, content and authority building.",
    "Full technical SEO audit|Keyword & competitor research|On-page optimisation & schema|Blog & content strategy|Link building & off-page SEO|Google Business Profile & local SEO",
    [["Page #1", "our goal for every client"]],
  ],
  [
    "web",
    "Websites",
    "Website Development",
    "Websites that",
    "wow & convert.",
    "Build my website",
    "Modern, animated, lightning-fast websites — like this one — designed around your customer and engineered to rank and convert.",
    "Corporate & business websites|Landing pages & lead funnels|UI/UX design & prototyping|Animations & interactions|Speed, SEO & Core Web Vitals|Hosting, security & maintenance",
    [["Mobile-first", "SEO-ready builds"]],
  ],
  [
    "ecommerce",
    "E-commerce",
    "E-commerce Stores",
    "Sell online,",
    "24/7.",
    "Launch my store",
    "Complete online stores with product catalogues, carts, UPI/card/COD checkout, verified payments and automatic order emails.",
    "Custom store design & product pages|Manager — edit carts, no coding|Cash on delivery & shipping|Customer accounts & wishlist|Order emails & WhatsApp alerts|Shopify / WooCommerce / custom",
    [["8", "payment options setup"], ["100%", "secure checkout"]],
  ],
  [
    "crm",
    "CRM Software",
    "CRM & Custom Software",
    "Software built",
    "around your team.",
    "Build my CRM",
    "Custom CRMs and dashboards that match the way your team already works.",
    "Lead & sales pipeline|Role-based access & attendance|Custom dashboards & reports|AI assistants via the Claude API|WhatsApp & email integration|Training & support",
    [["6,000+", "leads in client CRMs"], ["20", "modules built"]],
  ],
  [
    "leads",
    "Lead Generation",
    "Lead Generation",
    "Sales-ready",
    "leads, not junk.",
    "Get more leads",
    "End-to-end lead systems that attract, capture, qualify and nurture your ideal customers — delivered straight to your sales team's phone.",
    "Funnel strategy & build|High-converting landing pages|Lead forms & instant alerts|Lead qualification & scoring|Follow-up automation|Cost-per-lead reporting",
    [],
  ],
  [
    "apps",
    "Apps",
    "App Development",
    "Your brand, in",
    "their pocket.",
    "Build my app",
    "Custom iOS and Android apps that engage customers, streamline operations and open new revenue channels.",
    "iOS & Android apps|Flutter / React Native cross-platform|UI/UX design & prototypes|API & backend development|App Store Optimisation (ASO)|Maintenance & support",
    [],
  ],
  [
    "branding",
    "Branding",
    "Branding & Design",
    "A brand people",
    "remember.",
    "Design my brand",
    "Identity and design that make your business look consistent everywhere.",
    "Logo & identity design|Brand guidelines|Social media creatives|Brochures & print design|Packaging design|Brand strategy",
    [],
  ],
  [
    "video",
    "Video & Reels",
    "Video & Reels",
    "Stop the",
    "scroll.",
    "Create my videos",
    "Short-form video is the fastest way to grow today. We script, shoot, edit and animate content made for Reels, Shorts and ads.",
    "Reel & Shorts scripting|Product & factory shoots|Editing, captions & sound|Motion graphics & explainers|UGC-style ad videos|YouTube channel management",
    [],
  ],
  [
    "automation",
    "Automation",
    "Marketing Automation",
    "Follow up on",
    "autopilot.",
    "Automate my follow-ups",
    "WhatsApp and email journeys that nurture every lead without manual chasing.",
    "WhatsApp API automation|Email drip sequences|Lead nurture journeys|Chatbots|CRM triggers|Performance analytics",
    [],
  ],
  [
    "email",
    "Email Marketing",
    "Email Marketing",
    "Emails that turn",
    "leads into loyal customers.",
    "Grow with email marketing",
    "Build stronger customer relationships with strategic email campaigns, automated journeys and useful updates that bring people back to your business.",
    "Email campaign strategy|Newsletter design & copywriting|Welcome and nurture sequences|Customer segmentation|Abandoned cart emails|Campaign testing & reporting",
    [["Automated", "customer journeys"], ["Targeted", "email campaigns"]],
  ],
  [
    "reputation",
    "Reputation",
    "Reputation Management",
    "Be the brand",
    "people trust.",
    "Protect my reputation",
    "Reviews and ratings win customers. We help you collect, monitor and answer them.",
    "Google review generation|Review response management|Brand monitoring|Negative feedback handling|Listing management|Monthly reputation report",
    [],
  ],
  [
    "structural",
    "Structural Engineering",
    "Structural Design & Engineering",
    "We engineer the",
    "bigger picture.",
    "Explore structural services",
    "Structural design and drawing services for safe, buildable projects.",
    "Structural analysis & design|2D drafting|3D modelling|Detailing & drawings|BOQ & estimation|Site support",
    [["4", "structural services"], ["2D/3D", "detailing"]],
  ],
];

// CONVERT SERVICE DATA

const services = raw.map(
  (
    [
      id,
      name,
      label,
      title,
      accent,
      cta,
      desc,
      features,
      stats,
    ],
    i
  ) => ({
    id,
    no: String(i + 1).padStart(2, "0"),
    name,
    label,
    title,
    accent,
    cta,
    desc,
    stats,
    features: features.split("|"),
  })
);

// SERVICE ICONS

const icons = [
  Share2,
  Megaphone,
  Search,
  Monitor,
  ShoppingCart,
  Database,
  Target,
  Smartphone,
  Palette,
  Video,
  Zap,
  Mail,
  ShieldCheck,
  Building2,
];

// SERVICES SECTION

function Services() {
  const [active, setActive] = useState("social");
  const reduceMotion = useReducedMotion();

  const scrollLock = useRef(false);
  const scrollTimeout = useRef(null);

  // SCROLL TO SERVICE

  const go = (id) => {
    const element = document.getElementById(id);

    if (!element) return;

    setActive(id);

    // Prevent observer from overriding active state
    // during smooth scrolling.

    scrollLock.current = true;

    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    element.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });

    scrollTimeout.current = setTimeout(() => {
      scrollLock.current = false;
      setActive(id);
    }, reduceMotion ? 100 : 1100);
  };

  // ACTIVE SERVICE OBSERVER

  useEffect(() => {
    const elements = services
      .map((service) =>
        document.getElementById(service.id)
      )
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLock.current) return;

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActive(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  const animationProps = reduceMotion ? {} : fade;

  return (
    <>
      {/* HERO SECTION */}

      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#101019] px-5 pb-16 pt-28 text-white sm:px-8 sm:pb-16 sm:pt-32 lg:min-h-[680px] lg:px-[70px] lg:pb-[90px] lg:pt-[145px]">

        <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-[#FF5A1F]/[0.07] blur-[130px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[80px] bottom-[145px]"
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

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[7.2%] top-[71%] hidden h-[50px] w-[50px] items-center justify-center rounded-full border border-[#FF5A1F]/80 lg:flex"
        >
          <span className="h-[9px] w-[9px] rounded-full bg-[#FF5A1F]" />
        </div>

        <motion.div
          {...animationProps}
          className="relative z-10 mx-auto w-full max-w-[1800px]"
        >

          <p className="mb-8 text-[13px] font-medium text-white/65 sm:mb-9 sm:text-[15px]">
            Home
            <span className="mx-3 text-white/35">/</span>
            Services
          </p>

          <h1
            className={`${head} max-w-[1500px] text-[43px] leading-[1.08] sm:text-[58px] md:text-[72px] lg:whitespace-nowrap lg:text-[clamp(64px,5.5vw,100px)]`}
          >
            14 services.{" "}
            <span className="font-[family-name:var(--serif)] font-normal italic tracking-normal text-[#FF5A1F]">
              One growth team.
            </span>
          </h1>

          <p className="mt-8 max-w-[1080px] text-[15px] leading-[1.75] text-[#B8B8C8] sm:mt-10 sm:text-[18px] lg:mt-[48px] lg:text-[24px] lg:leading-[1.7]">
            From the first impression on Instagram to the payment on your website and the follow-up in
            <br className="hidden xl:block" />
            {" "}your CRM — we plan, create, build and optimise every step of your customer's journey.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4 lg:mt-[42px]">

            <Link
              href="/contact"
              className="inline-flex min-h-[58px] items-center justify-center gap-4 rounded-full bg-[#FF5A1F] px-7 py-4 text-[14px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E94C16] active:scale-95 sm:min-h-[66px] sm:px-9 sm:text-[16px]"
            >
              Get a free consultation
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/packages"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full border-[1.5px] border-white/80 px-7 py-4 text-[14px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF5A1F] hover:text-[#101019] sm:min-h-[66px] sm:px-9 sm:text-[16px]"
            >
              View packages
            </Link>

          </div>

        </motion.div>
      </section>

      {/* SERVICES CONTENT */}

      <section className="w-full bg-[#FCF8F4]">

        <div className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[335px_minmax(0,1fr)] lg:gap-[76px] lg:px-[70px] lg:py-10">

          {/* LEFT STICKY SIDEBAR */}

          <aside className="hidden lg:block">

<div className="sticky top-5 rounded-[32px] border border-gray-200 bg-white p-8 shadow-[0_8px_30px_rgba(20,15,10,0.04)] transition-colors duration-300 hover:border-[#FF5A1F]">
              <p className="mb-7 text-[16px] font-extrabold uppercase tracking-[2px] text-[#F45B2A]">
                Our Services
              </p>

              <div className="flex flex-col gap-[2px]">

                {services.map((service) => (

                  <button
                    key={service.id}
                    type="button"
                    onClick={() => go(service.id)}
                    aria-current={
                      active === service.id ? "true" : undefined
                    }
                   className={`group relative flex w-full items-center gap-4 rounded-xl border px-3 py-[14px] text-left transition-all duration-300 ${
  active === service.id
    ? "translate-x-1 border-[#E7E1DC] bg-[#FF5A1F] text-"
    : "border-transparent text-[#17151D] hover:translate-x-1 hover:  border-[#FF5A1F] hover:bg-[#FF5A1F]"
}`}
                  >

                    <span
                      className={`min-w-[24px] text-[14px] font-extrabold transition-colors ${
                        active === service.id
                          ? "text-white"
                          : "text-[#99969D]"
                      }`}
                    >
                      {service.no}
                    </span>

                    <span className="text-[16px] font-bold tracking-[-0.3px]">
                      {service.name}
                    </span>

                    {active === service.id && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-[#F45B2A]" />
                    )}

                  </button>

                ))}

              </div>

            </div>

          </aside>

          {/* MOBILE SELECTOR */}

          <div className="sticky top-3 z-30 lg:hidden">

            <select
              aria-label="Select a service"
              value={active}
              onChange={(e) => go(e.target.value)}
              className="w-full rounded-xl border border-[#E7E1DC] bg-white p-4 text-sm font-bold text-[#17151D] outline-none"
            >

              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.no} — {service.name}
                </option>
              ))}

            </select>

          </div>

          {/* RIGHT SERVICES CONTENT */}

          <div className="min-w-0">

            {services.map((service, index) => {

              const Icon = icons[index];

              return (

                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 25 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid scroll-mt-24 grid-cols-1 items-start gap-9 border-b border-[#E7E1DC] py-14 first:pt-8 last:border-b-0 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[55px] lg:py-[90px] lg:first:pt-[70px]"
                >

                  {/* LEFT SIDE CONTENT */}

                  <div className="min-w-0">

                    <div className="mb-10 flex h-[72px] w-[72px] items-center justify-center rounded-[21px] bg-[#FFB21F] text-white shadow-[0_8px_20px_rgba(255,178,31,0.15)]">

                      <Icon size={31} strokeWidth={2.5} />

                    </div>

                    <p className="mb-5 text-[14px] font-extrabold uppercase tracking-[1.5px] text-[#F45B2A] sm:text-[17px]">
                      {service.no} — {service.label}
                    </p>

                    <h2
                      className={`${head} text-[38px] leading-[1.12] tracking-[-1.8px] text-[#17151D] sm:text-[48px] lg:text-[clamp(42px,3.5vw,66px)]`}
                    >
                      {service.title}

                      <span className={`${serif} mt-1 block text-[40px] font-normal leading-[1.15] tracking-[-1px] sm:text-[48px] lg:text-[clamp(42px,3.3vw,62px)]`}>
                        {service.accent}
                      </span>
                    </h2>

                    {/* STATS */}

                    {service.stats.length > 0 && (

                      <div className="mt-10 flex flex-wrap gap-[18px]">

                        {service.stats.map(([value, label]) => (

                          <div
                            key={label}
                            className="min-w-[155px] rounded-[23px] bg-[#0D0C15] px-7 py-6 text-white transition-transform duration-300 hover:-translate-y-1"
                          >

                            <p className="text-[34px] font-extrabold leading-none tracking-tight sm:text-[38px]">
                              {value}
                            </p>

                            <p className="mt-3 text-[13px] font-medium leading-5 text-[#B8B5C1]">
                              {label}
                            </p>

                          </div>

                        ))}

                      </div>

                    )}

                  </div>

                  {/* RIGHT SIDE CONTENT */}

                  <div className="min-w-0 lg:pt-1">

                    <p className="mb-7 text-[15px] font-normal leading-[1.75] text-[#5F5B64] sm:text-[17px] lg:text-[20px] lg:leading-[1.75]">
                      {service.desc}
                    </p>

                    {/* FEATURE CARDS */}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                      {service.features.map((feature, featureIndex) => (

                        <motion.div
                          key={feature}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, y: 12 }
                          }
                          whileInView={{
                            opacity: 1,
                            y: 0,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: reduceMotion
                              ? 0
                              : featureIndex * 0.05,
                          }}
                          className="flex min-h-[65px] items-start gap-3 rounded-[16px] border border-[#E7E1DC] bg-white px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#F45B2A]/50 hover:shadow-[0_8px_25px_rgba(20,15,10,0.05)] sm:px-5"
                        >

                          <span className="mt-[3px] flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-[#F45B2A] text-white">
                            <Check size={12} strokeWidth={3.5} />
                          </span>

                          <span className="text-[13px] font-medium leading-[1.6] text-[#27242B] sm:text-[14px] lg:text-[15px]">
                            {feature}
                          </span>

                        </motion.div>

                      ))}

                    </div>

                    {/* ACTION BUTTONS */}

                    <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-4 sm:mt-8">

                      <Link
                        href={`/contact?service=${service.id}`}
                        className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-full bg-[#F45B2A] px-6 py-4 text-[13px] font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F45B2A] hover:text-white sm:px-7 sm:text-[14px]"
                      >

                        {service.cta}

                        <ArrowRight
                          size={17}
                          className="text-black transition-transform duration-300 group-hover:translate-x-1"
                        />

                      </Link>

                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 text-[13px] font-extrabold text-[#F45B2A] transition-colors duration-300 hover:text-[#17151D] sm:text-[14px]"
                      >

                        Discuss a project

                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />

                      </Link>

                    </div>

                  </div>

                </motion.article>

              );

            })}

          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <motion.section
        {...animationProps}
        className="relative mx-4 mb-14 overflow-hidden rounded-[25px] bg-[#101019] px-5 py-12 text-center text-white sm:mx-8 sm:mb-20 sm:rounded-[30px] sm:px-8 sm:py-16 lg:mx-auto lg:max-w-[1200px] lg:rounded-[36px] lg:py-20"
      >

        <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#FF5A1F]/15 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-72 w-72 rounded-full bg-[#FF5A1F]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-3xl">

          <p className={eyebrow}>
            — Not sure where to start?
          </p>

          <h2
            className={`${head} mt-5 text-[29px] leading-tight sm:text-4xl lg:text-5xl`}
          >
            We'll find the{" "}
            <span className="font-[family-name:var(--serif)] font-normal italic text-[#FF5A1F]">
              right mix
            </span>{" "}
            for you.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-[13px] leading-7 text-white/65 sm:mt-5 sm:text-sm">
            Book a free consultation. We'll review your current
            presence and recommend the right services to help
            your business grow.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-8">

            <Link href="/contact" className={orangeButton}>
              Book free consultation
              <ArrowRight size={15} />
            </Link>

            <a
              href="https://wa.me/919353241391"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1EBE5D]"
            >
              <MessageCircle size={15} />
              WhatsApp us
            </a>

          </div>

        </div>

      </motion.section>

      {/* FLOATING BUTTONS */}

      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-2.5 sm:bottom-7 sm:right-7 sm:gap-3">

        <motion.button
          type="button"
          aria-label="Back to top"
          whileHover={reduceMotion ? {} : { scale: 1.08 }}
          whileTap={reduceMotion ? {} : { scale: 0.92 }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#101019] text-white shadow-xl transition-colors duration-300 hover:bg-[#FF5A1F] sm:h-12 sm:w-12"
        >
          <ArrowUp size={18} />
        </motion.button>

        <motion.a
          href="https://wa.me/919353241391"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          whileHover={reduceMotion ? {} : { scale: 1.08 }}
          whileTap={reduceMotion ? {} : { scale: 0.92 }}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-colors duration-300 hover:bg-[#1EBE5D] sm:h-12 sm:w-12"
        >
          <MessageCircle size={19} />
        </motion.a>

      </div>

    </>
  );
}

// MAIN PAGE

export default function Page() {
  return (
    <main
      className={`${body.className} ${headFont.variable} ${serifFont.variable} min-h-screen overflow-x-clip bg-[#FFF8F3] text-[#171622] antialiased`}
    >
      <Navbar />
      <Services />
      <Footer />
    </main>
  );
}
