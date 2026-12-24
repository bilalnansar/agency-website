
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const cols = {
  Services: [
    "Social Media Marketing",
    "Meta & Google Ads",
    "SEO",
    "Website Development",
    "E-commerce Stores",
    "CRM & Custom Software",
    "Structural Design & Engineering",
  ],

  Company: [
    "About Us",
    "Our Blogs",
    "KiO Organics Case Study",
    "Metro CRM Case Study",
    "Delta Infrastructures Case Study",
   
  ],

  "Get in touch": [
    "+91 93532 41391",
    "contact@digitalngage.com",
    "WhatsApp chat",
    "Reply within 24 hours",
    "Book a free audit →",
  ],
};

const links = {
  "About Us": "/about",
  "Our Work": "/work",
  "KiO Organics Case Study": "/work",
  "Metro CRM Case Study": "/work",
  "Delta Infrastructures Case Study": "/work",
  Packages: "/packages",
  Insights: "/insights",

  "Social Media Marketing": "/services",
  "Meta & Google Ads": "/services",
  SEO: "/services",
  "Website Development": "/services",
  "E-commerce Stores": "/services",
  "CRM & Custom Software": "/services",
  "Structural Design & Engineering": "/services",

  "+91 93532 41391": "tel:+919353241391",
  "contact@digitalngage.com": "mailto:contact@digitalngage.com",
  "WhatsApp chat": "https://wa.me/919353241391",
  "Book a free audit →": "/contact",
};

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    rotateX: -20,
  },

  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Reusable Arrow Icon
function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

// Social SVG Icons
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.5Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="h-5 w-5"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

// Animated Footer Link
function AnimatedLink({ text }) {
  const href = links[text] || "/services";

  const isExternal = href.startsWith("http");

  const isContact =
    href.startsWith("tel:") ||
    href.startsWith("mailto:");

  const content = (
    <>
      <span className="relative">
        {text}

        <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#ff5a0a] transition-all duration-300 group-hover:w-full" />
      </span>

      <motion.span
        initial={{ opacity: 0, x: -5 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="opacity-0 transition-all duration-300 group-hover:opacity-100"
      >
        <ArrowIcon className="h-3 w-3" />
      </motion.span>
    </>
  );

  return (
    <motion.li
      whileHover={{ x: 7 }}
      transition={{ duration: 0.25 }}
      className="group w-fit"
    >
      {isContact ? (
        <a
          href={href}
          className="flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[#ff5a0a]"
        >
          {content}
        </a>
      ) : (
        <Link
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[#ff5a0a]"
        >
          {content}
        </Link>
      )}
    </motion.li>
  );
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative isolate overflow-hidden bg-[#0b0b15] px-5 pt-16 text-white sm:px-8 sm:pt-20 lg:px-12"
    >
      {/* Background Glow */}

      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#ff5a0a]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1400px]">

        {/* Main Footer Content */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
        >

          {/* Brand Section */}

          <motion.div
            variants={itemVariants}
            className="max-w-sm"
          >
            <motion.h3
              whileHover={{
                rotateX: 8,
                rotateY: -8,
                scale: 1.04,
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="origin-left text-3xl font-black tracking-tight sm:text-4xl"
            >
              Digital
              <span className="text-[#ff5a0a]">N</span>
              gage
            </motion.h3>

            <p className="mt-5 text-sm leading-7 text-white/55 sm:text-[15px]">
              A performance-driven digital marketing & technology
              agency. We grow brands with social media, ads, SEO,
              websites, e-commerce, apps and custom CRM software.
            </p>

            {/* Social Icons */}

            <div className="mt-7 flex items-center gap-3">

              <motion.a
                href="#"
                aria-label="Instagram"
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: 8,
                }}
                whileTap={{ scale: 0.9 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:border-[#ff5a0a] hover:bg-[#ff5a0a] hover:text-white"
              >
                <InstagramIcon />
              </motion.a>

              <motion.a
                href="#"
                aria-label="Facebook"
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: 8,
                }}
                whileTap={{ scale: 0.9 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:border-[#ff5a0a] hover:bg-[#ff5a0a] hover:text-white"
              >
                <FacebookIcon />
              </motion.a>

              <motion.a
                href="#"
                aria-label="Website"
                whileHover={{
                  y: -6,
                  scale: 1.12,
                  rotate: 8,
                }}
                whileTap={{ scale: 0.9 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 hover:border-[#ff5a0a] hover:bg-[#ff5a0a] hover:text-white"
              >
                <GlobeIcon />
              </motion.a>

            </div>
          </motion.div>

          {/* Footer Columns */}

          {Object.entries(cols).map(([title, items]) => (
            <motion.div
              key={title}
              variants={itemVariants}
              className="min-w-0"
            >
              <h4 className="mb-6 text-sm font-bold tracking-wide text-white sm:text-base">
                {title}
              </h4>

              <ul className="space-y-4 text-[13px] leading-relaxed text-white/55 sm:text-sm">
                {items.map((text) => (
                  <AnimatedLink
                    key={text}
                    text={text}
                  />
                ))}
              </ul>
            </motion.div>
          ))}

        </motion.div>

        {/* 3D Animated Typography */}

        <div
          className="relative flex min-h-[150px] items-center justify-center overflow-hidden py-12 sm:min-h-[220px] sm:py-16 lg:min-h-[300px]"
          style={{
            perspective: "1000px",
          }}
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 100,
              rotateX: -35,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{
              rotateX: 8,
              rotateY: -5,
              scale: 1.03,
            }}
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "center",
            }}
            className="select-none whitespace-nowrap text-center text-[14vw] font-black leading-none tracking-[-0.09em] text-white/[0.07] sm:text-[12vw] lg:text-[11vw]"
          >
            <span className="inline-block">Digital</span>

            <span className="inline-block text-[#ff5a0a]/30">
              N
            </span>

            <span className="inline-block">gage</span>
          </motion.div>

          {/* Floating 3D Element */}

          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute right-[8%] top-10 hidden h-12 w-12 rounded-xl border border-[#ff5a0a]/30 bg-[#ff5a0a]/10 backdrop-blur-md sm:block"
          />
        </div>

        {/* Bottom Footer */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-white/40 sm:text-sm">
© {new Date().getFullYear()} DigitalNgage — All rights reserved          </p>

          <motion.a
            href="#top"
            whileHover={{ y: -5 }}
            className="group flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-[#ff5a0a] sm:text-sm"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all group-hover:border-[#ff5a0a] group-hover:bg-[#ff5a0a] group-hover:text-white">
              <ArrowIcon />
            </span>
          </motion.a>

        </div>

      </div>
    </footer>
  );
}
