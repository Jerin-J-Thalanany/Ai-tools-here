"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  Bot,
  Check,
  Copy,
  Cpu,
  Mic,
  MicOff,
  Send,
  ShoppingCart,
  Sparkles,
  Volume2,
  VolumeX,
  Wand2,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatInr } from "@/lib/currency";

interface BlueprintResult {
  title: string;
  platform: string;
  difficulty: string;
  summary: string;
  estimatedBuildTime: string;
  bom: { part: string; qty: string; estInr: number }[];
  pinout: { signal: string; pins: string; note: string }[];
  starterCode: string;
}

interface StoreRec {
  id: string;
  slug: string;
  name: string;
  priceInr: number;
  imageUrl: string;
  deliveryType: "PHYSICAL" | "DIGITAL" | "HYBRID";
  category: string;
}

export default function AiLabPage() {
  const { addToCart } = useStore();
  const [activeTab, setActiveTab] = useState<"jarvis" | "generator">("jarvis");

  // JARVIS Voice Assistant state
  const [listening, setListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [jarvisInput, setJarvisInput] = useState("");
  const [jarvisLoading, setJarvisLoading] = useState(false);
  const [jarvisLogs, setJarvisLogs] = useState<
    { role: "user" | "jarvis"; text: string; recs?: StoreRec[] }[]
  >([
    {
      role: "jarvis",
      text: "JARVIS Mark-VII online. Systems nominal. Ask me to recommend AI hardware kits, estimate project budgets, or switch to the Project Generator to architect a custom build.",
    },
  ]);

  // Project Generator state
  const [prompt, setPrompt] = useState(
    "Voice-controlled smart room automation with ESP32 relays and energy monitoring"
  );
  const [platform, setPlatform] = useState("ESP32-S3 + AI");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [generating, setGenerating] = useState(false);
  const [blueprint, setBlueprint] = useState<BlueprintResult | null>(null);
  const [recProducts, setRecProducts] = useState<StoreRec[]>([]);
  const [copied, setCopied] = useState(false);

  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const speak = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.04;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const sendJarvisCommand = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || jarvisLoading) return;

    setJarvisLogs((prev) => [...prev, { role: "user", text: trimmed }]);
    setJarvisInput("");
    setJarvisLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      const reply =
        data.reply ||
        "Command processed. Here are the matching modules from Nexora Labs.";
      setJarvisLogs((prev) => [
        ...prev,
        { role: "jarvis", text: reply, recs: data.recommendations || [] },
      ]);
      speak(reply);
    } catch {
      setJarvisLogs((prev) => [
        ...prev,
        { role: "jarvis", text: "Unable to reach neural core. Please retry." },
      ]);
    } finally {
      setJarvisLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const SpeechRec =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRec) {
      sendJarvisCommand("Recommend a JARVIS smart room hardware kit");
      return;
    }

    const recognition = new (SpeechRec as new () => {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
      onend: () => void;
      onerror: () => void;
      start: () => void;
      stop: () => void;
    })();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      sendJarvisCommand(transcript);
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  };

  const generateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || generating) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, platform, difficulty }),
      });
      const data = await res.json();
      setBlueprint(data.blueprint || null);
      setRecProducts(data.recommendedProducts || []);
    } finally {
      setGenerating(false);
    }
  };

  const copyCode = () => {
    if (!blueprint) return;
    navigator.clipboard.writeText(blueprint.starterCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Nexora Neural Studio
          </span>
          <h1 className="mt-1 text-3xl font-bold text-white sm:text-4xl">
            JARVIS AI Lab &amp; Project Generator
          </h1>
        </div>

        <div className="flex gap-2 rounded-2xl border border-white/10 bg-slate-900/80 p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("jarvis")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === "jarvis"
                ? "bg-gradient-to-r from-sky-500 to-purple-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            JARVIS Voice Core
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("generator")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === "generator"
                ? "bg-gradient-to-r from-purple-500 to-sky-500 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Wand2 className="h-3.5 w-3.5" />
            AI Project Generator
          </button>
        </div>
      </div>

      {activeTab === "jarvis" ? (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left HUD Reactor */}
          <div className="glass-card flex flex-col items-center justify-between rounded-3xl p-8 lg:col-span-5">
            <div className="flex w-full items-center justify-between text-xs">
              <span className="font-mono text-sky-400">HUD // VOICE LINK</span>
              <button
                type="button"
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1 text-slate-300"
              >
                {voiceEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-sky-400" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-slate-500" />
                )}
                {voiceEnabled ? "TTS On" : "Muted"}
              </button>
            </div>

            <div className="relative my-10 flex items-center justify-center">
              <div
                className={`absolute h-56 w-56 rounded-full border border-dashed ${
                  listening
                    ? "animate-spin border-emerald-400/70"
                    : "animate-spin-slow border-sky-400/40"
                }`}
              />
              <div
                className={`absolute h-44 w-44 rounded-full border-2 ${
                  listening
                    ? "animate-ping border-emerald-400/40"
                    : "animate-pulse-ring border-purple-500/50"
                }`}
              />
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`relative flex h-28 w-28 flex-col items-center justify-center rounded-full shadow-2xl transition ${
                  listening
                    ? "bg-gradient-to-br from-emerald-400 to-sky-600 shadow-emerald-500/40"
                    : "bg-gradient-to-br from-sky-500 to-purple-600 shadow-sky-500/40 hover:scale-105"
                }`}
              >
                {listening ? (
                  <MicOff className="h-9 w-9 text-white" />
                ) : (
                  <Mic className="h-9 w-9 text-white" />
                )}
                <span className="mt-1 font-mono text-[10px] font-bold uppercase text-white">
                  {listening ? "Listening" : "Speak"}
                </span>
              </button>
            </div>

            <div className="w-full space-y-2 text-center">
              <p className="text-xs text-slate-400">
                Click the core to speak using Web Speech API, or type a command
                in the terminal.
              </p>
              <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                {[
                  "Best ESP32 kit under ₹5000",
                  "Show JARVIS systems",
                  "ROS2 robotics",
                ].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => sendJarvisCommand(cmd)}
                    className="rounded-full border border-white/10 bg-slate-900 px-3 py-1 text-[11px] text-sky-300 hover:border-sky-400/40"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Terminal Log */}
          <div className="glass-card flex h-[540px] flex-col overflow-hidden rounded-3xl lg:col-span-7">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5 text-xs font-mono text-sky-300">
              <Bot className="h-4 w-4" />
              JARVIS NEURAL CONSOLE
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {jarvisLogs.map((entry, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    entry.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      entry.role === "user"
                        ? "bg-gradient-to-r from-sky-500 to-purple-600 text-white"
                        : "border border-white/10 bg-slate-900/90 text-slate-200"
                    }`}
                  >
                    {entry.text}
                  </div>
                  {entry.recs && entry.recs.length > 0 && (
                    <div className="mt-2 grid w-full gap-2 sm:grid-cols-2">
                      {entry.recs.map((rec) => (
                        <div
                          key={rec.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-sky-400/20 bg-slate-900/80 p-2.5"
                        >
                          <div className="min-w-0">
                            <Link
                              href={`/products/${rec.slug}`}
                              className="line-clamp-1 text-xs font-semibold text-sky-300 hover:underline"
                            >
                              {rec.name}
                            </Link>
                            <div className="text-[11px] font-bold text-white">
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
                            className="rounded-lg bg-sky-500/20 p-2 text-sky-300 hover:bg-sky-500/30"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendJarvisCommand(jarvisInput);
              }}
              className="flex gap-2 border-t border-white/10 bg-slate-950/90 p-4"
            >
              <input
                type="text"
                value={jarvisInput}
                onChange={(e) => setJarvisInput(e.target.value)}
                placeholder="Issue a command to JARVIS..."
                className="flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400/50"
              />
              <button
                type="submit"
                disabled={jarvisLoading || !jarvisInput.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Generator Form */}
          <form
            onSubmit={generateBlueprint}
            className="glass-card space-y-5 rounded-3xl p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2 text-base font-bold text-white">
              <Sparkles className="h-5 w-5 text-purple-400" />
              Describe Your Tech Project
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-slate-400">
                Project Idea / Requirements
              </label>
              <textarea
                rows={4}
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900 p-3 text-sm text-white outline-none focus:border-purple-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs text-slate-400">
                  Target Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-xs text-white"
                >
                  <option value="ESP32-S3 + AI">ESP32-S3 + AI</option>
                  <option value="Arduino Mega">Arduino Mega</option>
                  <option value="Raspberry Pi 5">Raspberry Pi 5</option>
                  <option value="AI Software Core">AI Software Core</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-slate-400">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-xs text-white"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={generating}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-sky-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20"
            >
              <Wand2 className="h-4 w-4" />
              {generating ? "Architecting Blueprint..." : "Generate Blueprint & BOM"}
            </button>
          </form>

          {/* Blueprint Output */}
          <div className="glass-card rounded-3xl p-6 lg:col-span-7">
            {!blueprint ? (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
                <Cpu className="h-10 w-10 text-purple-400" />
                <h3 className="mt-4 text-lg font-semibold text-white">
                  AI Engineering Blueprint Ready
                </h3>
                <p className="mt-2 max-w-md text-xs text-slate-400">
                  Enter any robotics, IoT, or JARVIS AI concept on the left to
                  generate a Bill of Materials, pinout map, starter firmware, and
                  matching store kits.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-sky-400">
                      {blueprint.platform} · {blueprint.difficulty}
                    </span>
                    <span className="rounded-full bg-purple-500/20 px-3 py-0.5 text-xs text-purple-200">
                      Est. {blueprint.estimatedBuildTime}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    {blueprint.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    {blueprint.summary}
                  </p>
                </div>

                {/* BOM */}
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Bill of Materials (Est. INR)
                  </h3>
                  <div className="divide-y divide-white/5 rounded-xl border border-white/10 bg-slate-900/70 px-4 text-xs">
                    {blueprint.bom.map((row, i) => (
                      <div key={i} className="flex justify-between py-2.5">
                        <span className="text-slate-200">
                          {row.part} (×{row.qty})
                        </span>
                        <span className="font-mono font-semibold text-sky-300">
                          {formatInr(row.estInr)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pinout */}
                <div>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Pinout &amp; Bus Allocation
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {blueprint.pinout.map((p, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-white/10 bg-slate-900/70 p-3 text-xs"
                      >
                        <div className="font-semibold text-white">{p.signal}</div>
                        <div className="mt-0.5 font-mono text-sky-400">
                          {p.pins}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {p.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Starter Code */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Starter Firmware / Core
                    </h3>
                    <button
                      type="button"
                      onClick={copyCode}
                      className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950 p-4 font-mono text-xs text-sky-200">
                    {blueprint.starterCode}
                  </pre>
                </div>

                {/* Matching Store Kits */}
                {recProducts.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Recommended Nexora Kits
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {recProducts.map((p) => (
                        <div
                          key={p.id}
                          className="flex flex-col justify-between rounded-xl border border-sky-400/20 bg-slate-900/80 p-3 text-xs"
                        >
                          <Link
                            href={`/products/${p.slug}`}
                            className="line-clamp-2 font-semibold text-white hover:text-sky-300"
                          >
                            {p.name}
                          </Link>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="font-mono font-bold text-sky-300">
                              {formatInr(p.priceInr)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                addToCart({
                                  productId: p.id,
                                  slug: p.slug,
                                  name: p.name,
                                  priceInr: p.priceInr,
                                  imageUrl: p.imageUrl,
                                  deliveryType: p.deliveryType,
                                  category: p.category,
                                })
                              }
                              className="rounded-lg bg-sky-500/20 px-2 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/30"
                            >
                              + Cart
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
