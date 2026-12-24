
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Search,
  CalendarDays,
  Clock3,
  Mail,
} from "lucide-react";

import {
  Bricolage_Grotesque,
  DM_Sans,
  Instrument_Serif,
} from "next/font/google";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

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

const blogPosts = [
  {
    id: 1,
    category: "Digital Marketing",
    date: "December 18, 2026",
    readTime: "6 min read",
    title: "Digital Marketing Strategies That Help Businesses Grow in 2026",
    excerpt: "Discover practical digital marketing strategies to improve your online visibility, attract the right audience, and generate consistent business growth.",
    graphicTitle: "Digital Marketing",
    graphicSubtitle: "Build • Grow • Convert",
    graphic: "orange",
    tags: ["Marketing", "Business Growth"],
    slug: "digital-marketing-strategies-2026",
  },
  {
    id: 2,
    category: "SEO",
    date: "December 15, 2026",
    readTime: "8 min read",
    title: "SEO Trends Every Business Should Know in 2026",
    excerpt: "Explore the latest SEO practices, search experience updates, and ways to build a stronger organic presence for your business.",
    graphicTitle: "SEO Strategy",
    graphicSubtitle: "Rank Higher on Google",
    graphic: "dark",
    tags: ["SEO", "Google"],
    slug: "seo-trends-2026",
  },
  {
    id: 3,
    category: "Social Media",
    date: "December 12, 2026",
    readTime: "5 min read",
    title: "How to Build a Strong Social Media Presence for Your Brand",
    excerpt: "Learn how to create meaningful content, connect with your audience, and turn social media engagement into business opportunities.",
    graphicTitle: "Social Media",
    graphicSubtitle: "Connect • Engage • Grow",
    graphic: "peach",
    tags: ["Social Media", "Branding"],
    slug: "build-social-media-presence",
  },
  {
    id: 4,
    category: "Web Development",
    date: "December 10, 2026",
    readTime: "7 min read",
    title: "Why Your Business Needs a Professional Website",
    excerpt: "Your website is often the first interaction customers have with your brand. Discover what makes a website effective and trustworthy.",
    graphicTitle: "Web Development",
    graphicSubtitle: "Websites That Convert",
    graphic: "dark",
    tags: ["Website", "Development"],
    slug: "professional-business-website",
  },
  {
    id: 5,
    category: "Google Ads",
    date: "December 08, 2026",
    readTime: "6 min read",
    title: "Google Ads Tips to Generate Better Quality Leads",
    excerpt: "Understand how campaign structure, keyword targeting, and landing page improvements can help you get more from your advertising budget.",
    graphicTitle: "Google Ads",
    graphicSubtitle: "Reach the Right Audience",
    graphic: "orange",
    tags: ["Google Ads", "PPC"],
    slug: "google-ads-quality-leads",
  },
  {
    id: 6,
    category: "Branding",
    date: "December 05, 2026",
    readTime: "5 min read",
    title: "Building a Memorable Brand Identity for Your Business",
    excerpt: "A consistent brand identity helps customers recognize and trust your business. Learn the essential elements of strong branding.",
    graphicTitle: "Brand Identity",
    graphicSubtitle: "Make Your Brand Memorable",
    graphic: "peach",
    tags: ["Branding", "Design"],
    slug: "memorable-brand-identity",
  },
  {
    id: 7,
    category: "Digital Marketing",
    date: "December 02, 2026",
    readTime: "9 min read",
    title: "A Complete Guide to Creating a Digital Marketing Plan",
    excerpt: "Build a clear marketing roadmap with measurable goals, audience research, channel selection, and a strategy designed for growth.",
    graphicTitle: "Marketing Plan",
    graphicSubtitle: "Plan Your Next Move",
    graphic: "dark",
    tags: ["Strategy", "Planning"],
    slug: "digital-marketing-plan-guide",
  },
  {
    id: 8,
    category: "SEO",
    date: "November 28, 2026",
    readTime: "7 min read",
    title: "Local SEO: How to Get Found by Nearby Customers",
    excerpt: "Improve your local search visibility and help potential customers discover your products and services when they need them.",
    graphicTitle: "Local SEO",
    graphicSubtitle: "Get Found Locally",
    graphic: "orange",
    tags: ["Local SEO", "Google"],
    slug: "local-seo-guide",
  },
  {
    id: 9,
    category: "Social Media",
    date: "November 24, 2026",
    readTime: "6 min read",
    title: "Social Media Content Ideas to Keep Your Audience Engaged",
    excerpt: "Never run out of content ideas. Explore useful formats and creative approaches to keep your brand active and relevant.",
    graphicTitle: "Content Ideas",
    graphicSubtitle: "Create Better Content",
    graphic: "peach",
    tags: ["Content", "Engagement"],
    slug: "social-media-content-ideas",
  },
  {
    id: 10,
    category: "Web Development",
    date: "November 20, 2026",
    readTime: "8 min read",
    title: "Website Design Mistakes That Can Cost You Customers",
    excerpt: "From confusing navigation to slow loading speeds, discover common website issues and how to create a better user experience.",
    graphicTitle: "Website Design",
    graphicSubtitle: "Better User Experience",
    graphic: "dark",
    tags: ["Web Design", "UX"],
    slug: "website-design-mistakes",
  },
  {
    id: 11,
    category: "Google Ads",
    date: "November 16, 2026",
    readTime: "5 min read",
    title: "Google Ads vs Social Media Ads: Which Is Better?",
    excerpt: "Compare two popular advertising channels and understand which one may work best for your business goals and audience.",
    graphicTitle: "Paid Advertising",
    graphicSubtitle: "Choose the Right Channel",
    graphic: "orange",
    tags: ["Advertising", "PPC"],
    slug: "google-ads-vs-social-ads",
  },
  {
    id: 12,
    category: "Branding",
    date: "November 12, 2026",
    readTime: "6 min read",
    title: "How Consistent Branding Builds Customer Trust",
    excerpt: "Learn why consistent visuals, messaging, and customer experiences are important for building a recognizable business.",
    graphicTitle: "Brand Strategy",
    graphicSubtitle: "Build Customer Trust",
    graphic: "peach",
    tags: ["Brand Strategy", "Business"],
    slug: "consistent-branding-customer-trust",
  },
  {
    id: 13,
    category: "Digital Marketing",
    date: "November 08, 2026",
    readTime: "7 min read",
    title: "How to Measure the Success of Your Marketing Campaigns",
    excerpt: "Understand the key performance indicators that help you evaluate marketing performance and make smarter decisions.",
    graphicTitle: "Marketing Analytics",
    graphicSubtitle: "Measure What Matters",
    graphic: "dark",
    tags: ["Analytics", "Marketing"],
    slug: "measure-marketing-campaign-success",
  },
  {
    id: 14,
    category: "SEO",
    date: "November 04, 2026",
    readTime: "6 min read",
    title: "Keyword Research: A Beginner's Guide to Better Rankings",
    excerpt: "Learn how to find relevant search terms and organize keywords to build a useful and effective SEO strategy.",
    graphicTitle: "Keyword Research",
    graphicSubtitle: "Find Your Opportunities",
    graphic: "orange",
    tags: ["Keywords", "SEO"],
    slug: "keyword-research-beginners-guide",
  },
  {
    id: 15,
    category: "Web Development",
    date: "October 30, 2026",
    readTime: "8 min read",
    title: "Why Website Speed Matters for Your Business",
    excerpt: "A fast website creates a better experience for visitors. Discover the factors that affect performance and what you can improve.",
    graphicTitle: "Website Speed",
    graphicSubtitle: "Fast Websites Win",
    graphic: "peach",
    tags: ["Performance", "Website"],
    slug: "website-speed-business",
  },
  {
    id: 16,
    category: "Social Media",
    date: "October 26, 2026",
    readTime: "5 min read",
    title: "How to Create a Social Media Content Calendar",
    excerpt: "Organize your content, plan campaigns ahead of time, and maintain a consistent publishing schedule with a simple content calendar.",
    graphicTitle: "Content Calendar",
    graphicSubtitle: "Stay Consistent",
    graphic: "dark",
    tags: ["Planning", "Social Media"],
    slug: "social-media-content-calendar",
  },
  {
    id: 17,
    category: "Google Ads",
    date: "October 22, 2026",
    readTime: "7 min read",
    title: "Landing Page Optimization Tips for Better Ad Results",
    excerpt: "Turn more ad visitors into customers by improving your landing page messaging, layout, calls to action, and user experience.",
    graphicTitle: "Landing Pages",
    graphicSubtitle: "Turn Clicks Into Leads",
    graphic: "orange",
    tags: ["Landing Page", "Conversion"],
    slug: "landing-page-optimization-tips",
  },
  {
    id: 18,
    category: "Branding",
    date: "October 18, 2026",
    readTime: "6 min read",
    title: "The Importance of Brand Positioning in a Competitive Market",
    excerpt: "Discover how clear positioning helps your business stand out, communicate its value, and connect with the right customers.",
    graphicTitle: "Brand Positioning",
    graphicSubtitle: "Stand Out From The Crowd",
    graphic: "peach",
    tags: ["Positioning", "Strategy"],
    slug: "brand-positioning-guide",
  },
];

const categories = [
  "All Articles",
  "Digital Marketing",
  "SEO",
  "Social Media",
  "Web Development",
  "Google Ads",
  "Branding",
];

const graphicStyles = {
  orange: "from-[#FF5A1F] via-[#E94C16] to-[#101019]",
  dark: "from-[#101019] via-[#292431] to-[#FF5A1F]",
  peach: "from-[#FFB18D] via-[#FF5A1F] to-[#A93220]",
};

function BlogCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E7E1DC] bg-white transition-all duration-300 hover:-translate-y-2 hover:border-[#FF5A1F]/60 hover:shadow-[0_20px_50px_rgba(16,16,25,0.10)]"
    >
      <Link
        href={`/blogs/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className={`relative block aspect-[16/9] overflow-hidden bg-gradient-to-br ${graphicStyles[post.graphic]} p-5 sm:p-6`}
      >
        <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full border border-white/20" />
        <div className="absolute -right-2 -top-5 h-32 w-32 rounded-full border border-white/20" />
        <div className="absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-white/10 blur-2xl" />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/40 bg-white/15 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md sm:text-[10px]">
              {post.category}
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition-all group-hover:rotate-45 group-hover:bg-white group-hover:text-[#FF5A1F]">
              <ArrowUpRight size={18} />
            </span>
          </div>

          <div>
            <div className="mb-3 h-[2px] w-10 rounded-full bg-white/80" />
            <h3 className="max-w-[270px] text-xl font-extrabold leading-tight text-white sm:text-2xl">
              {post.graphicTitle}
            </h3>
            <p className="mt-2 text-xs font-medium tracking-wide text-white/80">
              {post.graphicSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">
              SEHAT BRIDGE INSIGHTS
            </span>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#77717A]">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={13} className="text-[#FF5A1F]" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock3 size={13} className="text-[#FF5A1F]" />
            {post.readTime}
          </span>
        </div>

        <Link href={`/blogs/${post.slug}`}>
          <h2 className="text-lg font-extrabold leading-snug text-[#171622] transition-colors group-hover:text-[#FF5A1F] sm:text-xl">
            {post.title}
          </h2>
        </Link>

        <p className="mt-3 flex-1 text-sm leading-7 text-[#77717A]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FFF0E8] px-3 py-1.5 text-[10px] font-bold text-[#FF5A1F]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 border-t border-[#E7E1DC] pt-4">
          <Link
            href={`/blogs/${post.slug}`}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FF5A1F] transition-all hover:gap-3"
          >
            Read Full Article
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [visiblePosts, setVisiblePosts] = useState(9);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All Articles" ||
        post.category === activeCategory;

      const searchText =
        `${post.title} ${post.excerpt} ${post.category} ${post.tags.join(" ")}`.toLowerCase();

      return (
        matchesCategory &&
        searchText.includes(searchQuery.trim().toLowerCase())
      );
    });
  }, [activeCategory, searchQuery]);

  const displayedPosts = filteredPosts.slice(0, visiblePosts);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisiblePosts(9);
  };

  return (
    <main
      className={`${body.className} ${headFont.variable} ${serifFont.variable} min-h-screen overflow-x-clip bg-[#FFF8F3] text-[#171622] antialiased`}
    >
      <Navbar />

      {/* COMPACT HERO */}

      <section className="relative isolate overflow-hidden bg-[#101019] px-5 pb-14 pt-24 text-white sm:px-8 sm:pb-16 sm:pt-28 lg:px-10 lg:pb-20 lg:pt-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#FF5A1F]/15 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-[#FF5A1F]/10 blur-[110px]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "75px 75px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-3 rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[2px] text-[#FF5A1F] sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
              Our Blog & Insights
            </span>

            <h1 className="mx-auto mt-6 max-w-5xl text-[38px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[65px]">
              Ideas That Inspire.
              <span className="mt-2 block font-[family-name:var(--serif)] font-normal italic tracking-normal text-[#FF5A1F]">
                Insights That Grow.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#B8B8C8] sm:text-base">
              Explore expert insights, practical tips, and the latest trends
              in digital marketing, SEO, branding, and web development.
            </p>
          </motion.div>

          <div className="mx-auto mt-7 max-w-xl">
            <div className="flex items-center rounded-full border border-white/15 bg-white p-1.5 pl-4 shadow-xl transition focus-within:border-[#FF5A1F]">
              <Search size={18} className="shrink-0 text-[#FF5A1F]" />

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisiblePosts(9);
                }}
                placeholder="Search articles or topics..."
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#171622] outline-none placeholder:text-[#A39DA4]"
              />

              <button
                type="button"
                onClick={() => setVisiblePosts(9)}
                className="flex shrink-0 items-center gap-2 rounded-full bg-[#FF5A1F] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#E94C16] sm:px-5"
              >
                Search
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-7 sm:gap-12">
            <div>
              <p className="text-xl font-extrabold text-white">
                {blogPosts.length}+
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/50">
                Articles
              </p>
            </div>

            <div className="h-8 w-px bg-white/15" />

            <div>
              <p className="text-xl font-extrabold text-white">
                {categories.length - 1}
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/50">
                Categories
              </p>
            </div>

            <div className="h-8 w-px bg-white/15" />

            <div>
              <p className="text-xl font-extrabold text-[#FF5A1F]">
                100%
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-white/50">
                Useful Insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG LISTING */}

      <section className="bg-[#FCF8F4] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[2.5px] text-[#FF5A1F] sm:text-xs">
                Explore Our Articles
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171622] sm:text-4xl">
                Latest Insights{" "}
                <span className="font-[family-name:var(--serif)] font-normal italic text-[#FF5A1F]">
                  & Resources
                </span>
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#77717A]">
                Fresh ideas and strategies to help your business succeed.
              </p>
            </div>

            <p className="text-xs font-bold text-[#77717A]">
              Showing{" "}
              <span className="text-[#FF5A1F]">
                {displayedPosts.length}
              </span>{" "}
              of {filteredPosts.length} articles
            </p>
          </div>

          {/* CATEGORY FILTERS */}

          <div className="mb-9 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`shrink-0 rounded-full border px-5 py-3 text-xs font-bold transition-all ${
                    isActive
                      ? "border-[#FF5A1F] bg-[#FF5A1F] text-white shadow-[0_5px_18px_rgba(255,90,31,0.20)]"
                      : "border-[#E7E1DC] bg-white text-[#77717A] hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* BLOG GRID */}

          {displayedPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {displayedPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="rounded-[25px] border border-dashed border-[#E7E1DC] bg-white px-5 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E8] text-[#FF5A1F]">
                <Search size={25} />
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-[#171622]">
                No articles found
              </h3>

              <p className="mt-2 text-sm text-[#77717A]">
                Try another keyword or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Articles");
                  setVisiblePosts(9);
                }}
                className="mt-6 rounded-full bg-[#FF5A1F] px-7 py-3 text-xs font-bold text-white hover:bg-[#101019]"
              >
                Clear Filters
              </button>
            </div>
          )}

          {visiblePosts < filteredPosts.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisiblePosts((prev) => prev + 6)}
                className="group inline-flex items-center gap-3 rounded-full border border-[#FF5A1F] px-8 py-4 text-sm font-extrabold text-[#FF5A1F] transition hover:-translate-y-1 hover:bg-[#FF5A1F] hover:text-white"
              >
                Load More Articles
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}

      <section className="bg-[#FFF8F3] px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="relative isolate overflow-hidden rounded-[25px] bg-[#101019] px-6 py-12 text-center sm:rounded-[35px] sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#FF5A1F]/25 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-[#FF5A1F]/20 blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#FF5A1F] text-white">
                <Mail size={25} />
              </div>

              <span className="mt-6 block text-[10px] font-extrabold uppercase tracking-[2.5px] text-[#FF5A1F] sm:text-xs">
                Stay Updated
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Get Marketing Insights
                <span className="mt-2 block font-[family-name:var(--serif)] font-normal italic text-[#FF5A1F]">
                  in Your Inbox.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                Get useful marketing tips, industry updates, and expert
                insights delivered straight to your inbox.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!email.trim()) return;
                  setSubscribed(true);
                  setEmail("");
                }}
                className="mx-auto mt-8 flex max-w-lg flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row sm:rounded-full"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-[#171622] outline-none placeholder:text-[#A39DA4]"
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#E94C16]"
                >
                  Subscribe
                  <ArrowRight size={16} />
                </button>
              </form>

              <p className="mt-4 text-xs text-white/50" aria-live="polite">
                {subscribed
                  ? "Thank you! Your email was submitted in this demo."
                  : "No spam. Just valuable insights for your business."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
