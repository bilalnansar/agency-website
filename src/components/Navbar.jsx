
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";

import { ArrowRight, X, LogOut } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

const ease = [0.22, 1, 0.36, 1];

const entrance = (delay = 0) => ({
  initial: { opacity: 0, y: -25 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

// CUSTOM CURSOR
function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const smoothX = useSpring(x, {
    stiffness: 250,
    damping: 25,
  });

  const smoothY = useSpring(y, {
    stiffness: 250,
    damping: 25,
  });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <>
      <motion.span
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 hidden h-10 w-10 rounded-full border border-[#FF541D]/70 lg:block"
      />

      <motion.span
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] hidden h-1.5 w-1.5 rounded-full bg-[#FF541D] lg:block"
      />
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 30);
  });

  // CHECK LOGIN STATUS
  useEffect(() => {
    let active = true;

    const checkLogin = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (active) {
          setIsLoggedIn(response.ok);
        }
      } catch {
        if (active) {
          setIsLoggedIn(false);
        }
      }
    };

    checkLogin();

    return () => {
      active = false;
    };
  }, [pathname]);

  // LOGOUT FUNCTION
  const handleLogout = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsLoggedIn(false);
        setOpen(false);

        router.push("/auth");
        router.refresh();
      } else {
        console.error(data.message || "Logout failed");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // CLOSE MENU ON ROUTE CHANGE
  useEffect(() => {
    setOpen(false);
    setHovered(null);
  }, [pathname]);

  // PREVENT BACKGROUND SCROLL
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const activeLink = hovered ?? pathname;

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.07] bg-[#101018]/90 shadow-xl backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        {/* SCROLL PROGRESS */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute left-0 top-0 h-[2px] w-full origin-left bg-[#FF541D]"
        />

        <div className="relative mx-auto flex h-[76px] max-w-[1800px] items-center justify-between px-5 sm:h-[84px] sm:px-8 lg:px-12">

          {/* LOGO */}
          <motion.div
            {...entrance(0)}
            whileHover={{ scale: 1.04 }}
            className="relative z-10"
          >
            <Link href="/" className="flex items-center gap-2">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
                <span className="text-2xl font-black text-white">
                  D
                </span>

                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#FF541D] shadow-[0_0_12px_#FF541D]" />
              </div>

              <span className="text-[21px] font-extrabold tracking-[-1.2px] text-white sm:text-2xl">
                Digital<span className="text-[#FF541D]">N</span>gage
              </span>
            </Link>
          </motion.div>

          {/* DESKTOP NAVIGATION */}
          <motion.nav
            {...entrance(0.12)}
            onMouseLeave={() => setHovered(null)}
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.13] bg-white/[0.055] p-1.5 backdrop-blur-xl lg:flex"
          >
            {links.map((link) => {
              const active = activeLink === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHovered(link.href)}
                  onFocus={() => setHovered(link.href)}
                  onBlur={() => setHovered(null)}
                  className="relative whitespace-nowrap rounded-full px-5 py-3 text-[14px] font-semibold xl:px-6"
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}

                  <span
                    className={`relative z-10 transition-colors duration-300 ${
                      active ? "text-[#101018]" : "text-white"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </motion.nav>

          {/* DESKTOP LOGIN / LOGOUT */}
          <motion.div
            {...entrance(0.2)}
            className="hidden lg:block"
          >
            {isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="group flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold text-[#101018] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF541D] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging out..." : "Logout"}

                <LogOut
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            ) : (
              <Link
                href="/auth"
                className="group flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold text-[#101018] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF541D] hover:text-white"
              >
                Login

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Link>
            )}
          </motion.div>

          {/* MOBILE HAMBURGER */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-[110] flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.07] text-white backdrop-blur-xl transition-all duration-300 hover:border-[#FF541D] hover:bg-[#FF541D] lg:hidden"
          >
            <div className="flex w-[21px] flex-col items-center justify-center gap-[5px]">
              <motion.span
                animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="h-[2px] w-full rounded-full bg-current"
              />

              <motion.span
                animate={{
                  opacity: open ? 0 : 1,
                  x: open ? 10 : 0,
                }}
                className="h-[2px] w-full rounded-full bg-current"
              />

              <motion.span
                animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="h-[2px] w-full rounded-full bg-current"
              />
            </div>
          </button>
        </div>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {open && (
            <>
              {/* BACKDROP */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm lg:hidden"
              />

              {/* LEFT DRAWER */}
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed left-0 top-0 z-[100] flex h-[100dvh] w-[85%] max-w-[360px] flex-col border-r border-white/10 bg-[#101018] px-6 pb-8 pt-7 shadow-[20px_0_80px_rgba(0,0,0,0.45)] lg:hidden"
              >

                {/* DRAWER HEADER */}
                <div className="flex items-center justify-between border-b border-white/10 pb-7">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
                      <span className="text-2xl font-black text-white">
                        D
                      </span>
                    </div>

                    <span className="text-xl font-extrabold text-white">
                      Digital<span className="text-[#FF541D]">N</span>gage
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all hover:border-white hover:bg-white hover:text-black"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* MENU LABEL */}
                <div className="mb-5 mt-10 flex items-center gap-3">
                  <span className="h-[2px] w-7 rounded-full bg-[#FF541D]" />

                  <span className="text-[11px] font-bold tracking-[3px] text-gray-400">
                    MAIN MENU
                  </span>
                </div>

                {/* NAVIGATION LINKS */}
                <nav className="flex flex-col gap-2">
                  {links.map((link, index) => {
                    const active = pathname === link.href;

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.12 + index * 0.08,
                          duration: 0.4,
                          ease,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          style={{
                            backgroundColor: active ? "#FFFFFF" : "#101018",
                            borderColor: active
                              ? "#FFFFFF"
                              : "rgba(255,255,255,0.20)",
                            color: active ? "#101018" : "#FFFFFF",
                          }}
                          className="group flex items-center justify-between rounded-xl border px-4 py-4 text-[15px] font-semibold transition-all duration-300"
                        >
                          <span
                            style={{
                              color: active ? "#101018" : "#FFFFFF",
                              display: "inline-block",
                              opacity: 1,
                              visibility: "visible",
                            }}
                          >
                            {link.label}
                          </span>

                          <ArrowRight
                            size={17}
                            color={active ? "#101018" : "#FFFFFF"}
                            style={{
                              flexShrink: 0,
                              opacity: 1,
                              visibility: "visible",
                            }}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* BOTTOM CTA */}
                <div className="mt-auto">
                  <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <span className="text-[10px] font-bold tracking-[2px] text-[#FF541D]">
                      LET'S GROW TOGETHER
                    </span>

                    <h3 className="mt-3 text-xl font-extrabold leading-snug text-white">
                      Ready to grow your business?
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      Let's build something amazing together.
                    </p>
                  </div>

                  {/* MOBILE LOGIN / LOGOUT */}
                  {isLoggedIn ? (
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loading}
                      style={{
                        backgroundColor: "#101018",
                        borderColor: "rgba(255,255,255,0.25)",
                        color: "#FFFFFF",
                      }}
                      className="mb-3 flex w-full items-center justify-center gap-3 rounded-full border px-6 py-4 text-sm font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span style={{ color: "#FFFFFF" }}>
                        {loading ? "Logging out..." : "Logout"}
                      </span>

                      <LogOut size={18} color="#FFFFFF" />
                    </button>
                  ) : (
                    <Link
                      href="/auth"
                      onClick={() => setOpen(false)}
                      style={{
                        backgroundColor: "#101018",
                        borderColor: "rgba(255,255,255,0.25)",
                        color: "#FFFFFF",
                      }}
                      className="mb-3 flex w-full items-center justify-center gap-3 rounded-full border px-6 py-4 text-sm font-bold transition-all duration-300"
                    >
                      <span style={{ color: "#FFFFFF" }}>
                        Login
                      </span>

                      <ArrowRight size={18} color="#FFFFFF" />
                    </Link>
                  )}

                  {/* FREE AUDIT */}
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="group flex w-full items-center justify-center gap-3 rounded-full border border-[#FF541D] bg-[#FF541D] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                  >
                    Free Audit

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <p className="mt-6 text-center text-[10px] tracking-[2px] text-gray-500">
                    DIGITALNGAGE • GROW DIGITALLY
                  </p>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
