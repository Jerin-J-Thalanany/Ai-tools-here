"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bot, Send, Sparkles, X, ShoppingCart, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatInr } from "@/lib/currency";

interface RecommendedProduct {
  id: string;
  slug: string;
  name: string;
  priceInr: number;
  imageUrl: string;
  deliveryType: "PHYSICAL" | "DIGITAL" | "HYBRID";
  category: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendations?: RecommendedProduct[];
}

const QUICK_PROMPTS = [
  "Recommend a JARVIS voice + ESP32 project",
  "Best hardware kit under ₹5,000",
  "I want KiCad PCB schematics & digital files",
  "Robotics kit with ROS2 and camera",
];

export function AiShoppingChatbot() {
  const { chatbotOpen, setChatbotOpen, addToCart } = useStore();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm **NEXA**, your AI hardware & software shopping architect. Tell me your budget, microcontroller preference (ESP32, Arduino, Raspberry Pi), or AI goal and I'll recommend the exact kits and digital bundles.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, chatbotOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content:
            data.reply ||
            "Here are the best matches from our Nexora Labs catalog:",
          recommendations: data.recommendations || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            "Neural link interrupted. Please try again or browse our catalog directly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating trigger button */}
      {!chatbotOpen && (
        <button
          type="button"
          onClick={() => setChatbotOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-gradient-to-r from-sky-500 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-500/30 transition hover:scale-105"
        >
          <Bot className="h-5 w-5" />
          <span className="hidden sm:inline">AI Shopping Assistant</span>
        </button>
      )}

      {/* Drawer */}
      {chatbotOpen && (
        <div className="fixed bottom-4 right-4 z-50 flex h-[540px] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-sky-400/30 bg-[#070c1d]/95 shadow-2xl shadow-sky-500/20 backdrop-blur-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-sky-500/15 to-purple-600/15 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-purple-600">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">NEXA AI Concierge</div>
                <div className="text-[11px] text-sky-300">
                  Live Catalog & Spec Recommendations
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatbotOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close AI Assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-sky-500 to-purple-600 text-white"
                      : "border border-white/10 bg-slate-900/90 text-slate-200"
                  }`}
                >
                  {msg.content}
                </div>

                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="mt-2.5 w-full space-y-2">
                    {msg.recommendations.map((rec) => (
                      <div
                        key={rec.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-sky-400/20 bg-slate-900/80 p-2.5"
                      >
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/products/${rec.slug}`}
                            onClick={() => setChatbotOpen(false)}
                            className="line-clamp-1 text-xs font-semibold text-sky-300 hover:underline"
                          >
                            {rec.name}
                          </Link>
                          <div className="mt-0.5 text-[11px] font-bold text-white">
                            {formatInr(rec.priceInr)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              productId: rec.id,
                              slug: rec.slug,
                              name: rec.name,
                              priceInr: rec.priceInr,
                              imageUrl: rec.imageUrl,
                              deliveryType: rec.deliveryType,
                              category: rec.category,
                            })
                          }
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sky-500/20 px-2.5 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/30"
                        >
                          <ShoppingCart className="h-3 w-3" />
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs text-sky-300">
                <span className="h-2 w-2 animate-ping rounded-full bg-sky-400" />
                Analyzing catalog & specs...
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-white/5 px-3 py-2">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                className="shrink-0 rounded-full border border-white/10 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-sky-400/40 hover:text-sky-300"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-slate-950/90 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for kits, AI cores, or budget..."
              className="flex-1 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-sky-400/50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white disabled:opacity-40"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <Link
            href="/ai-lab"
            onClick={() => setChatbotOpen(false)}
            className="flex items-center justify-center gap-1.5 border-t border-white/10 bg-purple-500/10 py-2 text-[11px] font-semibold text-purple-300 hover:bg-purple-500/20"
          >
            Open Full JARVIS Voice AI Lab
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}
    </>
  );
}
