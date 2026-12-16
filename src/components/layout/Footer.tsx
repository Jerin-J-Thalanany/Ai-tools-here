import Link from "next/link";
import { Cpu, ShieldCheck, Truck, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030510] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-purple-600">
                <Cpu className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                NEXORA LABS
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Engineering-grade AI assistants, ESP32/Arduino/Raspberry Pi kits,
              integrated robotics, and instant digital schematics built for
              builders, startups, and researchers.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/products?category=AI_PROJECTS" className="hover:text-sky-400">
                  AI Projects & JARVIS Cores
                </Link>
              </li>
              <li>
                <Link href="/products?category=HARDWARE_PROJECTS" className="hover:text-sky-400">
                  Arduino, ESP32 & Pi Kits
                </Link>
              </li>
              <li>
                <Link href="/products?category=INTEGRATED_SYSTEMS" className="hover:text-sky-400">
                  Software + Hardware Bundles
                </Link>
              </li>
              <li>
                <Link href="/products?category=DIGITAL_PRODUCTS" className="hover:text-sky-400">
                  KiCad Schematics & Code
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/ai-lab" className="hover:text-purple-400">
                  JARVIS Voice AI Lab
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-sky-400">
                  Customer Dashboard & Downloads
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-sky-400">
                  Shopping Cart & Checkout
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-amber-400">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">
              Guarantees
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sky-400" />
                Razorpay Secured INR Payments
              </li>
              <li className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-purple-400" />
                Instant Digital File Delivery
              </li>
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-emerald-400" />
                Pan-India Express Hardware Dispatch
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Nexora Labs Pvt. Ltd. All rights reserved.</p>
          <p className="font-mono text-slate-500">
            Next.js App Router · TypeScript · PostgreSQL · Prisma · Razorpay
          </p>
        </div>
      </div>
    </footer>
  );
}
