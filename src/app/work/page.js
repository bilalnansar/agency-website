"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { DM_Sans, Instrument_Serif, Sora } from "next/font/google";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const body = DM_Sans({ subsets: ["latin"] });
const headFont = Sora({ subsets: ["latin"], variable: "--head" });
const serifFont = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--serif" });

const head = "font-[family-name:var(--head)] font-bold tracking-tight";
const serif = "font-[family-name:var(--serif)] font-normal italic text-[#ff5a1f]";
const eyebrow = "text-xs font-bold uppercase tracking-[2px] text-[#ff5a1f]";
const wrap = "mx-auto max-w-[1180px]";
const grid = "bg-[#12121c] bg-[linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] bg-[size:60px_60px]";
const fade = (delay = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay, duration: 0.6 } });

const brands = "MakeMyTrip|Luminous|Cuemath|ET Money|Mindtickle|Amagi|Loom Solar|Imarticus|Unlu|Amber|Travel Khana|Medikoe|StarQuik|Hotpack|DogSpot.in|Orion Sutures|Khanna Gems|Ojas Ayurveda|GreenSole|PowerMaster|No Scars|Ketomac|Torque|Hempstrol|MFIX|MedBilling Experts|Kiran Udyog|Solvabuild|Unlimited Greens|Letstacle|Centum|Qmaths.in|Pixel|getSmartcoders|Flatworld Edge|Entermission|Events High|IQ4I|ShoreWise|Medbill|NutriFit|Lift Up|Colonelz|NurtureLabz|Sachin Gujar & Associates|ExpressGiftService|Homz|Anthyesti|OvnTech".split("|");

/* Images public/work/ folder mein in naamon se rakhein */
const cases = [
  { name: "KIO Organics & Foods", tags: ["E-commerce", "Payments", "Social & Ads"], img: "/work/kio.png", bg: "bg-white",
    text: "Organic & natural foods · Nandyal, Andhra Pradesh. A premium e-commerce store with real brand love — plus carts, saved addresses, ranking, wallets and COD, with every payment verified on the server.",
    stats: [["7", "products on one menu"], ["8", "payment options"], ["100%", "payments verified"]] },
  { name: "Metro CRM", tags: ["Web App", "CRM", "Automation"], img: "/work/metro.png", bg: "bg-[#1c1d2b] text-white",
    text: "A custom CRM for Delta Manufacturing Solutions, Bengaluru. A sales CRM for Metro Puf Industries with lead distribution and automated follow-up.",
    stats: [["6,000+", "leads managed"], ["27,000+", "follow-ups logged"], ["83%", "mobile users adoption"]] },
  { name: "Delta Infrastructures", tags: ["Structural Design", "2D/3D Detailing", "Website & Ads"], img: "/work/delta.png", bg: "bg-white",
    text: "Pre-engineered steel buildings · Bengaluru. Structural design and detailing (2D/3D) plus the website, Meta Ads, SEO, social media marketing, and a CRM in Metro's next project.",
    stats: [["20", "completed projects"], ["7.5L+", "sq ft built up"], ["4", "states"]] },
];
const filters = ["All", "Digital Marketing", "Websites", "E-commerce", "Software", "Ads & Leads", "Structural Engineering", "Brand Partners"];

// Naya card chahiye to is list mein ek aur object add kar dein
const portfolio = [
  { name: "KIO Organics & Foods", sector: "Organic foods · D2C", logo: "K", color: "#1f6b45",
    tags: ["E-commerce", "Payments", "Social Media", "Meta Ads"], cats: ["Digital Marketing", "Websites", "E-commerce", "Ads & Leads"],
    text: "Online store with secure payments, social media management and ad campaigns for an organic foods brand.",
    site: "kioorganicfoods.com" },
];
const results = [["27,000+", "Follow-up notes tracked in CRM", true], ["8", "Payment methods live on KIO"], ["100%", "Client retention"], ["6", "Services per client on average", true]];
const heroStats = [["Brands", "50+ brands served"], ["Leads managed", "6,000+ in our CRM"], ["Retention", "100% clients stay"], ["Industries", "6 sectors served"]];

const pill = "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition hover:-translate-y-1";

function PortfolioCard({ item }) {
  return (
    <motion.article {...fade()} whileHover={{ y: -8 }} className="flex flex-col rounded-3xl border border-black/5 bg-white p-6 shadow-sm hover:shadow-xl">
      <div className="flex items-center gap-3">
        <span style={{ background: item.color }} className={`${head} flex h-11 w-11 items-center justify-center rounded-xl text-white`}>{item.logo}</span>
        <div><h3 className={head}>{item.name}</h3><p className="text-xs text-gray-400">{item.sector}</p></div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">{item.tags.map((t) => <span key={t} className="rounded-full bg-[#fff0e6] px-3 py-1 text-[11px] font-semibold text-[#ff5a1f]">{t}</span>)}</div>
      <p className="mt-4 text-sm leading-6 text-gray-500">{item.text}</p>
      <a href="/contact" className="mt-5 text-sm font-bold">Case study →</a>
      <a href={`https://${item.site}`} target="_blank" rel="noreferrer" className="mt-2 text-sm font-semibold text-[#ff5a1f]">{item.site} ↗</a>
    </motion.article>
  );
}

export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const shown = portfolio.filter((p) => filter === "All" || p.cats.includes(filter));

  return (
    <main className={`${body.className} ${headFont.variable} ${serifFont.variable} bg-[#fff9f4] text-[#171622]`}>
      <Navbar />

      <section className={`${grid} px-5 pb-16 pt-36 text-white`}>
        <motion.div {...fade()} className={wrap}>
          <p className="mb-6 text-xs text-white/50">Home / Work</p>
          <h1 className={`${head} text-4xl md:text-6xl`}>Brands we&apos;ve <span className={serif}>built & grown.</span></h1>
          <p className="mt-6 max-w-xl leading-7 text-white/65">E-commerce stores, custom CRM software and full-stack digital marketing — across manufacturing, organic foods, infrastructure, engineering, energy and technology.</p>
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 md:grid-cols-4">
            {heroStats.map(([k, v]) => <div key={k}><p className="text-[10px] uppercase tracking-widest text-white/40">{k}</p><p className="mt-1 text-sm font-bold">{v}</p></div>)}
          </div>
        </motion.div>
      </section>

      <section className="px-5 py-20">
        <div className={wrap}>
          <p className={eyebrow}>— Featured case studies</p>
          <h2 className={`${head} mb-10 mt-4 text-4xl md:text-5xl`}>Deep dives into <span className={serif}>what we built.</span></h2>
          <div className="space-y-6">
            {cases.map((c) => (
              <motion.article key={c.name} {...fade()} whileHover={{ y: -5 }} className={`${c.bg} grid overflow-hidden rounded-3xl shadow-lg md:grid-cols-2`}>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2">{c.tags.map((t) => <span key={t} className="rounded-full bg-[#ff5a1f]/15 px-3 py-1 text-[11px] font-semibold text-[#ff5a1f]">{t}</span>)}</div>
                  <h3 className={`${head} mt-4 text-3xl`}>{c.name}</h3>
                  <p className="mt-3 text-sm leading-6 opacity-65">{c.text}</p>
                  <a href="/contact" className={`${pill} mt-5 bg-[#0b0b15] text-white`}>Read case study <ArrowRight size={15} /></a>
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-current/10 pt-5">
                    {c.stats.map(([n, l]) => <div key={l}><p className={`${head} text-2xl`}>{n}</p><p className="text-[11px] opacity-50">{l}</p></div>)}
                  </div>
                </div>
                <div role="img" aria-label={`${c.name} screenshot`} style={{ backgroundImage: `url(${c.img})` }} className="min-h-[260px] bg-gray-200 bg-cover bg-top" />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className={`${wrap} text-center`}>
          <p className={eyebrow}>— Client portfolio</p>
          <h2 className={`${head} mt-4 text-4xl md:text-5xl`}>Every brand, <span className={serif}>fully managed.</span></h2>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filters.map((f) => <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${filter === f ? "bg-[#0b0b15] text-white" : "bg-white"}`}>{f}</button>)}
          </div>
          <div className="mt-10 grid gap-5 text-left md:grid-cols-3">
            {shown.map((item) => <PortfolioCard key={item.name} item={item} />)}
          </div>
          {!shown.length && <p className="mt-6 text-sm text-gray-500">No projects in this category yet.</p>}
        </div>
      </section>

      <section className="bg-white px-5 py-20">
        <div className={wrap}>
          <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
            <div><p className={eyebrow}>— Brands we&apos;ve worked with</p><h2 className={`${head} mt-4 text-4xl md:text-5xl`}>Trusted by <span className={serif}>50+ brands.</span></h2></div>
            <p className="leading-7 text-gray-600">From startups and D2C labels to listed companies — marketing, websites, design and technology for brands across travel, education, health, energy, finance and retail.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {brands.map((b) => <motion.div key={b} whileHover={{ y: -5 }} className="flex h-20 items-center justify-center rounded-2xl border border-gray-100 p-3 text-center text-sm font-bold text-gray-600">{b}</motion.div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#0b0b15] px-5 py-24 text-white">
        <div className={`${wrap} text-center`}>
          <p className={eyebrow}>— Results</p>
          <h2 className={`${head} mt-4 text-4xl md:text-5xl`}>What we&apos;ve <span className={serif}>achieved together.</span></h2>
          <div className="mt-10 grid grid-cols-2 gap-4 text-left lg:grid-cols-4">
            {results.map(([n, l, orange], i) => <motion.div key={l} {...fade(i * 0.08)} className="rounded-3xl border border-white/10 bg-white/5 p-6"><p className={`${head} text-4xl ${orange ? "text-[#ff5a1f]" : ""}`}>{n}</p><p className="mt-2 text-xs text-white/50">{l}</p></motion.div>)}
          </div>
          <motion.div {...fade()} className="mt-24 rounded-3xl border border-white/10 bg-white/5 px-6 py-16">
            <p className={eyebrow}>— Your turn</p>
            <h2 className={`${head} mt-4 text-4xl md:text-6xl`}>Your brand could be <span className={serif}>next.</span></h2>
            <p className="mt-5 text-sm text-white/60">Tell us where you want to be in 6 months. We&apos;ll show you exactly how we&apos;d get you there.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="/contact" className={`${pill} bg-[#ff5a1f]`}>Work with us <ArrowRight size={15} /></a>
              <a href="https://wa.me/919353241391" className={`${pill} bg-[#25d366]`}><MessageCircle size={16} /> WhatsApp</a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <a aria-label="WhatsApp" href="https://wa.me/919353241391" className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25d366] p-4 text-white shadow-xl"><MessageCircle size={22} /></a>
    </main>
  );
}