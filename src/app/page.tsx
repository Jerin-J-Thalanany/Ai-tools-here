import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Cpu,
  Download,
  FileCode2,
  Layers,
  Mic,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/products/ProductCard";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  {
    key: "AI_PROJECTS",
    title: "AI Projects",
    desc: "JARVIS voice cores, RAG chatbots, vision agents & automation suites.",
    icon: Bot,
    accent: "from-sky-500/20 to-blue-600/10 border-sky-400/30 text-sky-300",
    countLabel: "Source + Neural Pipelines",
  },
  {
    key: "HARDWARE_PROJECTS",
    title: "Hardware & IoT",
    desc: "Arduino, ESP32-S3, Raspberry Pi 5, LoRaWAN & 6-DOF robotics kits.",
    icon: Cpu,
    accent: "from-purple-500/20 to-indigo-600/10 border-purple-400/30 text-purple-300",
    countLabel: "Pre-Tested Lab Kits",
  },
  {
    key: "INTEGRATED_SYSTEMS",
    title: "Software + Hardware",
    desc: "Full-stack physical kits paired with cloud dashboards & voice AI.",
    icon: Layers,
    accent: "from-cyan-500/20 to-purple-600/10 border-cyan-400/30 text-cyan-300",
    countLabel: "Hybrid Turnkey Systems",
  },
  {
    key: "DIGITAL_PRODUCTS",
    title: "Digital Vault",
    desc: "KiCad 8 PCB schematics, Gerbers, ROS2 SLAM blueprints & guides.",
    icon: FileCode2,
    accent: "from-fuchsia-500/20 to-purple-600/10 border-fuchsia-400/30 text-fuchsia-300",
    countLabel: "Instant Zip Downloads",
  },
];

export default async function HomePage() {
  const { products } = await getProducts({ featuredOnly: true });
  const featured = products.slice(0, 6);

  return (
    <div className="relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 cyber-grid opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[480px] w-[480px] rounded-full bg-sky-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-20 right-1/5 -z-10 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]" />

      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              Next-Gen AI, Embedded Hardware & Digital Blueprints
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build the Future with{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                JARVIS AI & Smart Hardware
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Nexora Labs is India&apos;s premier engineering marketplace for
              production-ready AI assistants, ESP32 &amp; Raspberry Pi kits,
              integrated robotics, and instant KiCad schematics — all backed by
              our interactive JARVIS AI Lab.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-sky-500/25 transition hover:from-sky-400 hover:to-purple-500"
              >
                Explore Marketplace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/ai-lab"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/10 px-6 py-3.5 text-sm font-semibold text-purple-200 transition hover:bg-purple-500/20"
              >
                <Mic className="h-4 w-4 text-purple-300" />
                Launch JARVIS AI Lab
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
              <div>
                <div className="text-2xl font-bold text-white">12+</div>
                <div className="text-xs text-slate-400">Flagship Systems</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-sky-400">Instant</div>
                <div className="text-xs text-slate-400">Digital Downloads</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-400">INR</div>
                <div className="text-xs text-slate-400">Razorpay Checkout</div>
              </div>
            </div>
          </div>

          {/* Interactive Futuristic HUD Visual */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 shadow-2xl shadow-sky-500/10">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs text-sky-400">
                  NEXORA // JARVIS-CORE v2.4
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  SYSTEM ONLINE
                </span>
              </div>

              {/* Animated Neural Orb */}
              <div className="relative my-8 flex items-center justify-center">
                <div className="animate-spin-slow absolute h-48 w-48 rounded-full border border-dashed border-sky-400/40" />
                <div className="animate-pulse-ring absolute h-36 w-36 rounded-full border-2 border-purple-500/50" />
                <div className="animate-float-slow flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 via-blue-600 to-purple-600 shadow-[0_0_50px_rgba(56,189,248,0.5)]">
                  <Bot className="h-10 w-10 text-white" />
                </div>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-slate-950/70 p-4 font-mono text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Voice Loop Latency</span>
                  <span className="text-sky-400">240 ms</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Edge Hardware Sync</span>
                  <span className="text-purple-400">ESP32-S3 + MQTT</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Project Blueprints</span>
                  <span className="text-emerald-400">AI Generator Ready</span>
                </div>
              </div>

              <Link
                href="/ai-lab"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 py-2.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Talk to JARVIS or Generate a Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Engineering Verticals
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Explore by Architecture
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-medium text-sky-400 hover:text-sky-300 sm:inline-flex"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.key}
                href={`/products?category=${cat.key}`}
                className="glass-card neon-border-hover group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${cat.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-sky-300">
                  {cat.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {cat.desc}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-mono text-slate-300">
                  <span>{cat.countLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-sky-400 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
              Curated Innovations
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Featured Kits &amp; AI Cores
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-white transition hover:border-sky-400/40"
          >
            Browse Full Catalog
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* AI LAB SPOTLIGHT BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-[#0b1330] via-[#130d2e] to-[#080d20] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200">
                <Sparkles className="h-3.5 w-3.5" />
                Dedicated AI Lab
              </div>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-4xl">
                Command JARVIS by Voice &amp; Generate Custom Project Blueprints
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Speak directly with our JARVIS-inspired neural assistant or
                describe any IoT, robotics, or AI idea. Instantly get a complete
                Bill of Materials, pinout architecture, starter firmware, and
                matching kits from our store.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/ai-lab"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:from-purple-400 hover:to-sky-400"
              >
                <Mic className="h-4 w-4" />
                Open JARVIS AI Lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY & SECURITY GUARANTEES */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass-card rounded-2xl p-6">
            <Download className="h-7 w-7 text-sky-400" />
            <h3 className="mt-4 text-base font-semibold text-white">
              Instant Digital Fulfillment
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Source code, KiCad schematics, Gerbers, and documentation unlock
              immediately in your Customer Dashboard after payment verification.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <Truck className="h-7 w-7 text-purple-400" />
            <h3 className="mt-4 text-base font-semibold text-white">
              Tracked Physical Hardware Dispatch
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Every microcontroller, sensor, and robotics chassis is QC-tested
              and shipped across India with live order tracking.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <ShieldCheck className="h-7 w-7 text-emerald-400" />
            <h3 className="mt-4 text-base font-semibold text-white">
              Razorpay INR Security
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Cryptographically verified Razorpay checkout supporting UPI, cards,
              and netbanking in INR — plus built-in sandbox mode for testing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
