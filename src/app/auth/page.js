
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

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
      "#FF5A1F",
      "#FF7848",
      "#FF9B75",
      "#F97316",
      "#FDBA74",
    ];

    const createParticles = () => {
      const count = Math.min(
        Math.max(Math.floor(width / 15), 40),
        110
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Connecting Lines
      particles.forEach((particle, index) => {
        for (let j = index + 1; j < particles.length; j++) {
          const other = particles[j];

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 160) {
            const opacity = (1 - distance / 160) * 0.3;

            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle = `rgba(255, 90, 31, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      // Glowing Particles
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
        ctx.shadowBlur = 14;
        ctx.shadowColor = particle.color;
        ctx.fill();

        ctx.shadowBlur = 0;
      });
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
   AUTH PAGE
========================================= */

export default function AuthPage() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const isSignup = mode === "signup";

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
    setNotice("");
    setShowPassword(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (isSignup) {
        setMode("login");

        setForm((current) => ({
          ...current,
          password: "",
        }));

        setNotice(
          "Account created successfully. You can now log in."
        );
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (submitError) {
      setError(
        submitError.message || "Unable to complete your request."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#FFF8F3] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">

      {/* =====================================
          ANIMATED BACKGROUND
      ===================================== */}

      <NetworkBackground reduceMotion={shouldReduceMotion} />

      {/* Background Grid */}

      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,90,31,0.10) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,90,31,0.10) 1px, transparent 1px)
          `,
          backgroundSize: "65px 65px",
          maskImage:
            "linear-gradient(to bottom, black 20%, transparent 95%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 20%, transparent 95%)",
        }}
      />

      {/* Background Glow */}

      <div className="pointer-events-none absolute -left-40 -top-40 z-0 h-[500px] w-[500px] rounded-full bg-[#FF5A1F]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 z-0 h-[550px] w-[550px] rounded-full bg-[#FF5A1F]/10 blur-[150px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-200/20 blur-[130px]" />

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <div className="relative z-10 mx-auto w-full max-w-6xl">

        {/* Back to Website */}

        <div className="mb-6 flex items-center justify-between sm:mb-7">

          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#77717A] transition hover:text-[#FF5A1F]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Website
          </Link>

          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight text-[#101019]"
          >
            Digital<span className="text-[#FF5A1F]">Ngage</span>
            <span className="ml-1 text-[#FF5A1F]">.</span>
          </Link>

        </div>

        {/* =====================================
            MAIN AUTH CARD
        ===================================== */}

        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 25, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid overflow-hidden rounded-[28px] border border-[#E7E1DC] bg-white/95 shadow-[0_25px_90px_rgba(16,16,25,0.13)] backdrop-blur-xl lg:grid-cols-2"
        >

          {/* =====================================
              LEFT PANEL
          ===================================== */}

          <div className="relative hidden overflow-hidden bg-[#101019] p-10 text-white lg:flex lg:min-h-[680px] lg:flex-col lg:justify-between xl:p-14">

            {/* Left Panel Background Effects */}

            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FF5A1F]/20 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#FF5A1F]/15 blur-[100px]" />

            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)
                `,
                backgroundSize: "45px 45px",
              }}
            />

            {/* Left Content */}

            <div className="relative z-10">

              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { rotate: [0, 8, -8, 0], y: [0, -5, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-12 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF5A1F] shadow-lg shadow-[#FF5A1F]/25"
              >
                <Sparkles size={27} />
              </motion.div>

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF7040]">
                Welcome to DigitalNgage
              </span>

              <h1 className="mt-6 max-w-md text-4xl font-extrabold leading-[1.15] xl:text-5xl">
                Grow your business.

                <span className="mt-2 block text-[#FF5A1F]">
                  Build your future.
                </span>
              </h1>

              <p className="mt-7 max-w-md text-base leading-8 text-white/55">
                Access your account and stay connected with everything
                happening in your digital journey.
              </p>

            </div>

            {/* Bottom Content */}

            <div className="relative z-10 space-y-6">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FF7040]">
                  <ShieldCheck size={22} />
                </div>

                <div>
                  <h3 className="font-bold">
                    Your account, your space
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-white/45">
                    Sign in to access your account securely.
                  </p>
                </div>

              </div>

              <div className="h-px bg-white/10" />

              <p className="text-xs text-white/35">
                © 2026 DigitalNgage — All rights reserved.
              </p>

            </div>
          </div>

          {/* =====================================
              RIGHT PANEL - FORM
          ===================================== */}

          <div className="flex items-center justify-center px-5 py-9 sm:px-10 sm:py-14 lg:px-12 xl:px-16">

            <div className="w-full max-w-md">

              {/* Mobile Logo */}

              <div className="mb-9 text-center lg:hidden">
                <Link
                  href="/"
                  className="text-2xl font-extrabold tracking-tight text-[#101019]"
                >
                  Digital<span className="text-[#FF5A1F]">Ngage</span>.
                </Link>
              </div>

              {/* Heading */}

              <div className="mb-8">

                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E9] text-[#FF5A1F]">
                  {isSignup ? (
                    <UserRound size={23} />
                  ) : (
                    <LockKeyhole size={23} />
                  )}
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
                  {isSignup ? "Get Started" : "Welcome Back"}
                </p>

                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171622] sm:text-4xl">
                  {isSignup ? "Create Account" : "Sign In"}
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#77717A]">
                  {isSignup
                    ? "Create your account and get started with DigitalNgage."
                    : "Enter your details to access your account."}
                </p>

              </div>

              {/* Login Signup Toggle */}

              <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#F7F3EF] p-1.5">

                <button
                  type="button"
                  onClick={() => changeMode("login")}
                  className={`rounded-lg px-4 py-3 text-sm font-bold transition-all duration-300 ${
                    mode === "login"
                      ? "bg-[#101019] text-white shadow-md"
                      : "text-[#77717A] hover:text-[#FF5A1F]"
                  }`}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={() => changeMode("signup")}
                  className={`rounded-lg px-4 py-3 text-sm font-bold transition-all duration-300 ${
                    mode === "signup"
                      ? "bg-[#101019] text-white shadow-md"
                      : "text-[#77717A] hover:text-[#FF5A1F]"
                  }`}
                >
                  Sign Up
                </button>

              </div>

              {/* Success Message */}

              {notice && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0"
                  />
                  <p>{notice}</p>
                </div>
              )}

              {/* Error Message */}

              {error && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  <AlertCircle
                    size={19}
                    className="mt-0.5 shrink-0"
                  />
                  <p>{error}</p>
                </div>
              )}

              {/* Form */}

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}

                {isSignup && (
                  <label className="block">

                    <span className="mb-2 block text-sm font-bold text-[#171622]">
                      Full Name
                    </span>

                    <div className="relative">

                      <UserRound
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A39BA2]"
                      />

                      <input
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={updateField}
                        required
                        autoComplete="name"
                        placeholder="Enter your full name"
                        className="h-14 w-full rounded-xl border border-[#E7E1DC] bg-white pl-12 pr-4 text-sm text-[#171622] outline-none transition placeholder:text-[#B2ABB1] focus:border-[#FF5A1F] focus:ring-4 focus:ring-[#FF5A1F]/10"
                      />

                    </div>
                  </label>
                )}

                {/* Email */}

                <label className="block">

                  <span className="mb-2 block text-sm font-bold text-[#171622]">
                    Email Address
                  </span>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A39BA2]"
                    />

                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={updateField}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="h-14 w-full rounded-xl border border-[#E7E1DC] bg-white pl-12 pr-4 text-sm text-[#171622] outline-none transition placeholder:text-[#B2ABB1] focus:border-[#FF5A1F] focus:ring-4 focus:ring-[#FF5A1F]/10"
                    />

                  </div>
                </label>

                {/* Password */}

                <label className="block">

                  <span className="mb-2 block text-sm font-bold text-[#171622]">
                    Password
                  </span>

                  <div className="relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A39BA2]"
                    />

                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={updateField}
                      required
                      minLength={isSignup ? 8 : undefined}
                      autoComplete={
                        isSignup ? "new-password" : "current-password"
                      }
                      placeholder={
                        isSignup
                          ? "At least 8 characters"
                          : "Enter your password"
                      }
                      className="h-14 w-full rounded-xl border border-[#E7E1DC] bg-white pl-12 pr-12 text-sm text-[#171622] outline-none transition placeholder:text-[#B2ABB1] focus:border-[#FF5A1F] focus:ring-4 focus:ring-[#FF5A1F]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A39BA2] transition hover:text-[#FF5A1F]"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>

                  </div>

                  {isSignup && (
                    <p className="mt-2 text-xs text-[#A39BA2]">
                      Password must contain at least 8 characters.
                    </p>
                  )}

                </label>

                {/* Forgot Password */}

                {!isSignup && (
                  <div className="flex justify-end">
                    <Link
                      href="/forgot-password"
                      className="text-xs font-bold text-[#FF5A1F] transition hover:text-[#101019]"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                )}

                {/* Submit Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#FF5A1F] px-5 text-sm font-extrabold text-white shadow-lg shadow-[#FF5A1F]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e94b14] hover:shadow-xl hover:shadow-[#FF5A1F]/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Please wait...
                    </>
                  ) : (
                    <>
                      {isSignup
                        ? "Create My Account"
                        : "Login to Account"}

                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

              </form>

              {/* Bottom Text */}

              <p className="mt-8 text-center text-sm text-[#77717A]">

                {isSignup
                  ? "Already have an account?"
                  : "Don't have an account?"}

                <button
                  type="button"
                  onClick={() =>
                    changeMode(isSignup ? "login" : "signup")
                  }
                  className="ml-1 font-extrabold text-[#FF5A1F] transition hover:text-[#101019]"
                >
                  {isSignup ? "Login" : "Create Account"}
                </button>

              </p>

              {/* Security */}

              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#A39BA2]">
                <ShieldCheck size={15} />
                Your account information is protected.
              </div>

            </div>
          </div>

        </motion.div>

        {/* Footer */}

        <p className="mt-7 text-center text-xs text-[#A39BA2]">
          © 2026 DigitalNgage — All rights reserved.
        </p>

      </div>
    </main>
  );
}
