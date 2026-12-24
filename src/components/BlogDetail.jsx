
"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Share2,
  Check,
  BookOpen,
  ChevronRight,
  Lightbulb,
  Target,
  TrendingUp,
  Search,
  Megaphone,
  Globe,
  Smartphone,
  Palette,
  BarChart3,
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const articles = [
  {
    slug: "digital-marketing-strategies-2026",
    category: "Digital Marketing",
    title: "Digital Marketing Strategies That Will Grow Your Business in 2026",
    excerpt:
      "Discover practical digital marketing strategies to increase visibility, attract qualified leads, and build a stronger online presence.",
    date: "December 15, 2026",
    readTime: "8 min read",
    author: "DigitalNgage Team",
    icon: Megaphone,
    color: "orange",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400",
    intro:
      "Digital marketing is constantly evolving. Businesses that want sustainable growth need a clear strategy that combines strong branding, useful content, search visibility, and measurable campaigns.",
    sections: [
      {
        heading: "Build a Strong Digital Marketing Foundation",
        content:
          "Before investing in campaigns, understand your audience, define your business goals, and identify the platforms where your potential customers spend their time. A strong foundation helps every marketing activity work toward the same objective.",
        points: [
          "Define your ideal customer.",
          "Set measurable marketing objectives.",
          "Create a consistent brand identity.",
          "Track your website and campaign performance.",
        ],
      },
      {
        heading: "Invest in Search Engine Optimization",
        content:
          "SEO helps customers discover your business when they search for products and services. Focus on useful content, relevant keywords, technical performance, and a website experience that makes information easy to find.",
        points: [
          "Research relevant search keywords.",
          "Publish helpful and original content.",
          "Improve website loading speed.",
          "Optimize pages for mobile devices.",
        ],
      },
      {
        heading: "Create Valuable Content",
        content:
          "Content marketing builds trust by answering customer questions and explaining how your products or services solve real problems. Use blogs, guides, videos, and social media content to communicate your expertise.",
        points: [
          "Write content around customer questions.",
          "Use clear and helpful headlines.",
          "Include practical examples.",
          "Publish consistently.",
        ],
      },
      {
        heading: "Use Social Media Strategically",
        content:
          "Social media is more effective when every post has a purpose. Choose platforms that match your audience and create content that encourages meaningful engagement rather than simply chasing views.",
        points: [
          "Choose the right social platforms.",
          "Maintain a consistent posting schedule.",
          "Use short-form video where appropriate.",
          "Respond to comments and messages.",
        ],
      },
      {
        heading: "Measure and Improve Campaign Performance",
        content:
          "Successful marketing depends on understanding what works. Review website traffic, conversion rates, lead quality, and campaign costs to make informed improvements.",
        points: [
          "Monitor conversions.",
          "Measure cost per lead.",
          "Compare campaign performance.",
          "Test and improve landing pages.",
        ],
      },
    ],
    takeaways: [
      "Start with clear business goals.",
      "Build long-term visibility through SEO.",
      "Publish useful and engaging content.",
      "Use social media with a defined purpose.",
      "Measure results and improve continuously.",
    ],
    faqs: [
      {
        q: "What is the most effective digital marketing strategy?",
        a: "The most effective strategy depends on your audience and business goals. A combination of SEO, content marketing, social media, and paid advertising often creates a balanced approach.",
      },
      {
        q: "How long does digital marketing take to show results?",
        a: "Paid campaigns can generate initial results quickly, while SEO and organic content generally require consistent effort over several months.",
      },
      {
        q: "Why should businesses invest in digital marketing?",
        a: "Digital marketing helps businesses reach relevant audiences, build brand awareness, generate leads, and measure campaign performance.",
      },
    ],
  },
  {
    slug: "seo-trends-2026",
    category: "SEO",
    title: "SEO Trends in 2026: How to Improve Your Google Rankings",
    excerpt:
      "Learn how modern SEO, search intent, quality content, and website performance can improve your organic visibility.",
    date: "December 12, 2026",
    readTime: "7 min read",
    author: "DigitalNgage Team",
    icon: Search,
    color: "blue",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1400",
    intro:
      "Search engine optimization is about helping search engines understand your website while giving visitors the most useful experience possible.",
    sections: [
      {
        heading: "Understand Search Intent",
        content:
          "Every search has a purpose. Some users want information, others compare options, and some are ready to purchase. Your content should match the reason behind the search.",
        points: [
          "Identify informational searches.",
          "Create comparison content.",
          "Optimize service and product pages.",
        ],
      },
      {
        heading: "Create Helpful Content",
        content:
          "Useful content should answer questions clearly and demonstrate genuine knowledge. Avoid publishing pages that repeat the same information without adding value.",
        points: [
          "Answer questions directly.",
          "Use clear headings.",
          "Include original insights.",
        ],
      },
      {
        heading: "Improve Technical SEO",
        content:
          "A technically sound website helps search engines crawl and understand your pages. Pay attention to indexing, internal links, mobile usability, and page performance.",
        points: [
          "Fix broken links.",
          "Improve page speed.",
          "Use descriptive page titles.",
        ],
      },
    ],
    takeaways: [
      "Understand what searchers want.",
      "Create original and useful content.",
      "Improve technical website health.",
      "Make pages easy to navigate.",
    ],
    faqs: [
      {
        q: "How long does SEO take?",
        a: "SEO timelines vary by competition, website condition, and content quality. Meaningful organic improvements often take several months.",
      },
      {
        q: "Is technical SEO important?",
        a: "Yes. Technical SEO helps search engines discover, crawl, and understand your website.",
      },
    ],
  },
  {
    slug: "build-social-media-presence",
    category: "Social Media",
    title: "How to Build a Powerful Social Media Presence for Your Brand",
    excerpt:
      "A practical guide to building brand awareness, creating engaging posts, and connecting with your target audience.",
    date: "December 10, 2026",
    readTime: "6 min read",
    author: "DigitalNgage Team",
    icon: Smartphone,
    color: "pink",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1400",
    intro:
      "A strong social media presence gives your business an opportunity to communicate directly with customers, demonstrate expertise, and build lasting relationships.",
    sections: [
      {
        heading: "Choose the Right Platforms",
        content:
          "Not every platform is suitable for every business. Understand where your target customers spend time and focus your resources on the channels that support your goals.",
        points: [
          "Research your target audience.",
          "Choose relevant social platforms.",
          "Focus on consistency.",
        ],
      },
      {
        heading: "Create Engaging Content",
        content:
          "Create content that educates, entertains, and helps your audience. Use a mixture of short videos, informative graphics, customer stories, and useful tips.",
        points: [
          "Share educational posts.",
          "Use strong visual branding.",
          "Showcase products and services.",
        ],
      },
      {
        heading: "Build Community and Trust",
        content:
          "Social media should be a conversation. Respond to messages, answer questions, and encourage customers to share their experiences.",
        points: [
          "Reply to comments.",
          "Ask relevant questions.",
          "Share customer feedback.",
        ],
      },
    ],
    takeaways: [
      "Select platforms based on your audience.",
      "Maintain consistent branding.",
      "Publish useful content.",
      "Build genuine customer relationships.",
    ],
    faqs: [
      {
        q: "How often should a business post?",
        a: "Choose a schedule you can maintain consistently. Content quality and relevance are more important than posting excessively.",
      },
      {
        q: "Which social media platform is best?",
        a: "The best platform depends on your audience, industry, and content format.",
      },
    ],
  },
  {
    slug: "professional-business-website",
    category: "Web Development",
    title: "Why Every Business Needs a Professional Website",
    excerpt:
      "Discover how a professional website builds credibility, improves customer experience, and supports business growth.",
    date: "December 08, 2026",
    readTime: "7 min read",
    author: "DigitalNgage Team",
    icon: Globe,
    color: "purple",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400",
    intro:
      "Your website is often the first place potential customers learn about your business. A professional website communicates credibility and makes it easier for visitors to understand your services.",
    sections: [
      {
        heading: "Create a Strong First Impression",
        content:
          "A clean design, clear messaging, and consistent branding help visitors understand your business quickly and build confidence in your services.",
        points: [
          "Use consistent brand colors.",
          "Write clear headlines.",
          "Showcase your services.",
        ],
      },
      {
        heading: "Make Your Website Mobile Friendly",
        content:
          "Visitors use different devices to browse websites. A responsive layout ensures that text, images, menus, and forms work across mobile, tablet, and desktop screens.",
        points: [
          "Use responsive layouts.",
          "Optimize images.",
          "Make navigation easy.",
        ],
      },
      {
        heading: "Turn Visitors into Customers",
        content:
          "A good website guides visitors toward useful actions. Clear contact details, service descriptions, and calls to action make it easier for people to get in touch.",
        points: [
          "Add visible contact information.",
          "Use clear calls to action.",
          "Simplify enquiry forms.",
        ],
      },
    ],
    takeaways: [
      "Build credibility with professional design.",
      "Make the website responsive.",
      "Explain your services clearly.",
      "Make it easy to contact your business.",
    ],
    faqs: [
      {
        q: "Does every small business need a website?",
        a: "A website gives small businesses a central online presence where customers can discover services and contact the company.",
      },
      {
        q: "What makes a website professional?",
        a: "Professional websites combine clear content, consistent branding, responsive design, good performance, and easy navigation.",
      },
    ],
  },
  {
    slug: "google-ads-quality-leads",
    category: "Paid Advertising",
    title: "How Google Ads Can Generate Quality Leads for Your Business",
    excerpt:
      "Learn how targeted campaigns, keyword selection, and landing page optimization can support better lead generation.",
    date: "December 05, 2026",
    readTime: "8 min read",
    author: "DigitalNgage Team",
    icon: Target,
    color: "green",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400",
    intro:
      "Google Ads can connect businesses with people actively searching for relevant products and services. A well-structured campaign focuses on relevant traffic and meaningful conversions.",
    sections: [
      {
        heading: "Define Your Campaign Goals",
        content:
          "Before launching an advertising campaign, decide what success means for your business. You may want more phone calls, enquiry forms, bookings, or online purchases.",
        points: [
          "Define a primary conversion.",
          "Identify your target audience.",
          "Set a realistic campaign budget.",
        ],
      },
      {
        heading: "Choose Relevant Keywords",
        content:
          "Keyword selection helps your ads appear for searches related to your offering. Focus on relevant search terms that reflect customer needs and commercial intent.",
        points: [
          "Research customer search terms.",
          "Organize keywords by topic.",
          "Review irrelevant search queries.",
        ],
      },
      {
        heading: "Optimize Landing Pages",
        content:
          "A landing page should continue the message of your advertisement. It needs a clear headline, useful information, and an easy way for visitors to take action.",
        points: [
          "Match the ad and page message.",
          "Use a clear call to action.",
          "Make the page mobile friendly.",
        ],
      },
    ],
    takeaways: [
      "Set measurable campaign goals.",
      "Use relevant keywords.",
      "Write clear advertisements.",
      "Improve landing page experience.",
    ],
    faqs: [
      {
        q: "How much should I spend on Google Ads?",
        a: "Your budget depends on competition, industry, location, and business objectives. Start with a manageable budget and measure performance.",
      },
      {
        q: "Can Google Ads generate leads quickly?",
        a: "Ads can begin generating traffic shortly after launch, but lead quality depends on targeting, ad relevance, and landing page experience.",
      },
    ],
  },
  {
    slug: "memorable-brand-identity",
    category: "Branding",
    title: "How to Create a Memorable Brand Identity for Your Business",
    excerpt:
      "Build a recognizable brand with consistent visuals, clear messaging, and a distinctive customer experience.",
    date: "December 02, 2026",
    readTime: "6 min read",
    author: "DigitalNgage Team",
    icon: Palette,
    color: "orange",
    image:
      "https://images.unsplash.com/photo-1634942536790-2531a5c8c4b8?w=1400",
    intro:
      "A memorable brand identity helps customers recognize your business and understand what makes it different. It combines visual elements, tone of voice, and the experience you deliver.",
    sections: [
      {
        heading: "Define Your Brand Purpose",
        content:
          "Start by understanding why your business exists, who it serves, and what makes your offering different. These foundations guide your visual and verbal identity.",
        points: [
          "Define your mission.",
          "Understand your audience.",
          "Identify your unique value.",
        ],
      },
      {
        heading: "Build a Consistent Visual Identity",
        content:
          "Your logo, colors, typography, and imagery should work together to create a recognizable visual language across your website and marketing materials.",
        points: [
          "Choose a consistent color palette.",
          "Use readable typography.",
          "Create clear logo guidelines.",
        ],
      },
      {
        heading: "Develop a Distinctive Brand Voice",
        content:
          "Your brand voice determines how your business communicates. Use language that reflects your values and feels natural to your target audience.",
        points: [
          "Choose a consistent tone.",
          "Use clear messaging.",
          "Keep communication recognizable.",
        ],
      },
    ],
    takeaways: [
      "Define your brand purpose.",
      "Create consistent visual elements.",
      "Develop a recognizable voice.",
      "Deliver a consistent customer experience.",
    ],
    faqs: [
      {
        q: "What are the elements of brand identity?",
        a: "Brand identity includes your logo, colors, typography, imagery, messaging, tone of voice, and overall customer experience.",
      },
      {
        q: "Why is brand consistency important?",
        a: "Consistency makes your business easier to recognize and helps create trust across different customer touchpoints.",
      },
    ],
  },
];

function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          console.error("Unable to share article.");
        }
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-full border border-[#E7E1DC] px-5 py-3 text-sm font-semibold text-[#77717A] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
    >
      {copied ? <Check size={16} /> : <Share2 size={16} />}
      {copied ? "Copied!" : "Share Article"}
    </button>
  );
}

function TableOfContents({ sections }) {
  return (
    <div className="rounded-2xl border border-[#E7E1DC] bg-white p-6">
      <div className="mb-5 flex items-center gap-3">
        <BookOpen className="text-[#FF5A1F]" size={20} />
        <h3 className="text-lg font-bold text-[#171622]">
          Table of Contents
        </h3>
      </div>

      <nav className="space-y-3">
        {sections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group flex items-start gap-3 text-sm leading-6 text-[#77717A] transition hover:text-[#FF5A1F]"
          >
            <span className="font-bold text-[#FF5A1F]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{section.heading}</span>
          </a>
        ))}
        <a
          href="#faqs"
          className="group flex items-start gap-3 text-sm text-[#77717A] transition hover:text-[#FF5A1F]"
        >
          <span className="font-bold text-[#FF5A1F]">06</span>
          Frequently Asked Questions
        </a>
      </nav>
    </div>
  );
}

export default function BlogDetail({ params }) {
  const { slug } = use(params);

  const post = articles.find((article) => article.slug === slug);

  if (!post) {
    notFound();
  }

  const Icon = post.icon;

  const sections = post.sections.map((section, index) => ({
    ...section,
    id: `section-${index + 1}`,
  }));

  const relatedPosts = articles
    .filter((article) => article.slug !== post.slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#171622]">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#101019] pb-20 pt-32 sm:pb-24 sm:pt-40">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FF5A1F]/15 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#FF5A1F]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
         

          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#FF7B4C]">
              <Icon size={14} />
              {post.category}
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm text-white/50">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} />
                {post.readTime}
              </span>
              <span>{post.author}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE IMAGE */}
      <section className="bg-[#FCF8F4] px-5 pb-12 sm:px-8">
        <div className="mx-auto -mt-1 max-w-7xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-xl sm:aspect-[21/9]">
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="bg-[#FCF8F4] px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28">
            <TableOfContents sections={sections} />

            <div className="mt-6 rounded-2xl bg-[#101019] p-6 text-white">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF5A1F]">
                <Lightbulb size={21} />
              </div>
              <h3 className="text-lg font-bold">Need Marketing Help?</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">
                Let's build a strategy that helps your business grow.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FF7040] hover:text-white"
              >
                Get in Touch <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>

          <article className="min-w-0">
            {/* INTRO */}
            <div className="rounded-3xl border border-[#E7E1DC] bg-white p-6 sm:p-10">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-[#FF5A1F]" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A1F]">
                  Introduction
                </span>
              </div>

              <p className="text-base leading-8 text-[#77717A] sm:text-lg">
                {post.intro}
              </p>
            </div>

            {/* KEY TAKEAWAYS */}
            <div className="mt-8 rounded-3xl border border-[#FFD9C9] bg-[#FFF1E9] p-6 sm:p-9">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5A1F] text-white">
                  <Target size={20} />
                </div>
                <h2 className="text-xl font-extrabold text-[#171622]">
                  Key Takeaways
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {post.takeaways.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-1 shrink-0 text-[#FF5A1F]"
                    />
                    <p className="text-sm leading-7 text-[#625B61]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* MAIN SECTIONS */}
            <div className="mt-14 space-y-14">
              {sections.map((section, index) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5 }}
                  className="scroll-mt-28"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E9] text-sm font-extrabold text-[#FF5A1F]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#171622] sm:text-3xl">
                      {section.heading}
                    </h2>
                  </div>

                  <p className="text-base leading-8 text-[#77717A]">
                    {section.content}
                  </p>

                  <div className="mt-7 rounded-2xl border border-[#E7E1DC] bg-white p-6 sm:p-8">
                    <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#171622]">
                      Important Points
                    </h3>

                    <div className="space-y-4">
                      {section.points.map((point, pointIndex) => (
                        <div
                          key={pointIndex}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2
                            size={18}
                            className="mt-1 shrink-0 text-[#FF5A1F]"
                          />
                          <p className="text-sm leading-7 text-[#77717A]">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>

            {/* CONCLUSION */}
            <section className="mt-16 rounded-3xl bg-[#101019] p-7 text-white sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5A1F]">
                <TrendingUp size={23} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF7040]">
                Final Thoughts
              </span>

              <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                Turn Your Ideas Into Results
              </h2>

              <p className="mt-5 text-sm leading-8 text-white/60 sm:text-base">
                Consistency, planning, and a customer-focused approach make
                the difference. Start with the steps that matter most to your
                business, measure your progress, and keep improving your
                strategy over time.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FF5A1F] px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#FF5A1F]"
              >
                Let's Grow Your Business
                <ArrowRight size={17} />
              </Link>
            </section>

            {/* FAQ */}
            <section id="faqs" className="mt-16 scroll-mt-28">
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A1F]">
                  Have Questions?
                </span>
                <h2 className="mt-3 text-3xl font-extrabold text-[#171622]">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-4">
                {post.faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="group rounded-2xl border border-[#E7E1DC] bg-white p-6"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#171622]">
                      {faq.q}
                      <ChevronRight
                        size={19}
                        className="shrink-0 text-[#FF5A1F] transition group-open:rotate-90"
                      />
                    </summary>

                    <p className="mt-5 border-t border-[#E7E1DC] pt-5 text-sm leading-8 text-[#77717A]">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* AUTHOR / SHARE */}
            <div className="mt-12 flex flex-col justify-between gap-6 border-y border-[#E7E1DC] py-7 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FF5A1F]">
                  Written By
                </p>
                <h3 className="mt-2 text-lg font-extrabold text-[#171622]">
                  {post.author}
                </h3>
                <p className="mt-1 text-sm text-[#77717A]">
                  Digital Marketing & Strategy
                </p>
              </div>

              <ShareButton />
            </div>
          </article>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A1F]">
                Keep Exploring
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171622] sm:text-4xl">
                Related Articles
              </h2>
            </div>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A1F] transition hover:gap-4"
            >
              View All Blogs <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((article) => (
              <Link
                key={article.slug}
                href={`/blogs/${article.slug}`}
                className="group overflow-hidden rounded-3xl border border-[#E7E1DC] bg-white transition duration-300 hover:-translate-y-2 hover:border-[#FF5A1F] hover:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-7">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                    {article.category}
                  </span>

                  <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#171622] transition group-hover:text-[#FF5A1F]">
                    {article.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-[#77717A]">
                    {article.excerpt}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#E7E1DC] pt-5 text-xs text-[#77717A]">
                    <span>{article.readTime}</span>
                    <span className="inline-flex items-center gap-2 font-bold text-[#FF5A1F]">
                      Read Article
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
