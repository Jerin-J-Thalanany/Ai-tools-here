import { prisma } from "./prisma";
import type { Product, ProductCategory, DeliveryType } from "@prisma/client";

export interface ProductFilterParams {
  q?: string;
  category?: string;
  delivery?: string;
  sort?: string;
  minPrice?: number;
  maxPrice?: number;
  featuredOnly?: boolean;
}

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "fallback-ai-1",
    slug: "jarvis-mark-vii-voice-ai-core",
    name: "JARVIS Mark-VII Voice AI Core",
    tagline: "Wake-word, LLM reasoning, system control & neural TTS suite",
    description:
      "A complete, modular JARVIS-inspired desktop and edge AI assistant built with Python, FastAPI, WebSockets, and local/cloud LLM routing. Features sub-300ms wake-word detection, real-time speech-to-text, OS automation plugins, memory persistence, and a futuristic HUD dashboard.",
    category: "AI_PROJECTS",
    deliveryType: "DIGITAL",
    priceInr: 4999,
    compareAtInr: 7499,
    stock: 999,
    sku: "NX-AI-001",
    badge: "Bestseller",
    featured: true,
    rating: 4.9,
    reviewCount: 42,
    imageUrl: "/images/products/jarvis-ai.svg",
    gallery: ["/images/products/jarvis-ai.svg"],
    techStack: ["Python 3.12", "FastAPI", "Whisper", "Next.js HUD", "WebSockets"],
    specs: {
      Architecture: "Modular Plugin Kernel",
      "LLM Support": "Gemini / OpenAI / Ollama Local",
      "Latency Target": "< 320ms Voice Loop",
      License: "Full Source + Commercial",
    },
    includes: [
      "Complete Python & TypeScript source code",
      "Custom wake-word & TTS pipeline",
      "HUD web interface + WebSocket bridge",
      "Step-by-step deployment & API guide",
    ],
    digitalFile: "jarvis-mark-vii-core-v2.4.zip",
    difficulty: "Intermediate",
    createdAt: new Date("2026-01-10"),
    updatedAt: new Date("2026-01-10"),
  },
  {
    id: "fallback-ai-2",
    slug: "nexora-rag-enterprise-chatbot",
    name: "Nexora RAG Enterprise Chatbot Engine",
    tagline: "Multi-tenant vector search AI agent with citations & analytics",
    description:
      "Production-ready Retrieval-Augmented Generation (RAG) chatbot platform powered by Next.js, pgvector, and streaming tool calls.",
    category: "AI_PROJECTS",
    deliveryType: "DIGITAL",
    priceInr: 3499,
    compareAtInr: 4999,
    stock: 999,
    sku: "NX-AI-002",
    badge: "Top Rated",
    featured: true,
    rating: 4.8,
    reviewCount: 29,
    imageUrl: "/images/products/rag-chatbot.svg",
    gallery: ["/images/products/rag-chatbot.svg"],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Streaming AI"],
    specs: {
      "Vector DB": "PostgreSQL + pgvector",
      Chunking: "Semantic + Hybrid BM25",
      "Widget Size": "18KB Embeddable Script",
    },
    includes: [
      "Full-stack Next.js + Prisma repository",
      "Document ingestion & embedding pipeline",
      "Admin analytics & prompt playground",
    ],
    digitalFile: "nexora-rag-engine-v1.8.zip",
    difficulty: "Intermediate",
    createdAt: new Date("2026-01-11"),
    updatedAt: new Date("2026-01-11"),
  },
  {
    id: "fallback-hw-1",
    slug: "esp32-s3-neural-edge-sentinel",
    name: "ESP32-S3 Neural Edge Sentinel Kit",
    tagline: "Dual-core Wi-Fi/BLE microcontroller with OLED, camera & TinyML",
    description:
      "Hardware developer kit centered on the ESP32-S3 N16R8 with vector-accelerated AI instructions, OV2640 camera module, 1.3-inch OLED telemetry display, PIR motion sensor, and pre-flashed MQTT firmware.",
    category: "HARDWARE_PROJECTS",
    deliveryType: "PHYSICAL",
    priceInr: 3799,
    compareAtInr: 4699,
    stock: 24,
    sku: "NX-HW-001",
    badge: "In Stock",
    featured: true,
    rating: 4.9,
    reviewCount: 37,
    imageUrl: "/images/products/esp32-sentinel.svg",
    gallery: ["/images/products/esp32-sentinel.svg"],
    techStack: ["ESP32-S3", "C++ / Arduino", "TinyML", "MQTT", "OV2640"],
    specs: {
      MCU: "ESP32-S3 Dual-Core 240MHz",
      Memory: "16MB Flash / 8MB PSRAM",
      Connectivity: "Wi-Fi 802.11n + BLE 5.0",
    },
    includes: [
      "ESP32-S3 N16R8 Dev Board + OV2640 Camera",
      "1.3-inch I2C OLED + PIR + BME280 Sensor",
      "Custom 3D enclosure & jumper harness",
    ],
    digitalFile: null,
    difficulty: "Beginner",
    createdAt: new Date("2026-01-12"),
    updatedAt: new Date("2026-01-12"),
  },
  {
    id: "fallback-hw-2",
    slug: "arduino-mega-6dof-robotic-arm",
    name: "Arduino Mega 6-DOF Robotic Arm Kit",
    tagline: "Precision metal-gear servo manipulator with inverse kinematics",
    description:
      "Build and program an industrial-style 6-axis desktop robotic arm with anodized aluminum brackets, high-torque MG996R metal servos, PCA9685 PWM driver, and inverse kinematics firmware.",
    category: "HARDWARE_PROJECTS",
    deliveryType: "PHYSICAL",
    priceInr: 6499,
    compareAtInr: 8299,
    stock: 11,
    sku: "NX-HW-002",
    badge: "Limited Stock",
    featured: true,
    rating: 4.8,
    reviewCount: 25,
    imageUrl: "/images/products/robotic-arm.svg",
    gallery: ["/images/products/robotic-arm.svg"],
    techStack: ["Arduino Mega", "PCA9685", "Inverse Kinematics", "C++"],
    specs: {
      Axes: "6 Degrees of Freedom + Gripper",
      Payload: "450g at 22cm reach",
      Power: "5V 10A Regulated PSU Included",
    },
    includes: [
      "Aluminum 6-DOF frame & parallel gripper",
      "6x Metal-gear high-torque servos",
      "Arduino Mega 2560 + PCA9685 shield",
    ],
    digitalFile: null,
    difficulty: "Intermediate",
    createdAt: new Date("2026-01-13"),
    updatedAt: new Date("2026-01-13"),
  },
  {
    id: "fallback-int-1",
    slug: "jarvis-smart-room-automation-hub",
    name: "JARVIS Smart Room Automation Hub",
    tagline: "Voice AI controller + 4x ESP32 relay/sensor nodes + Next.js app",
    description:
      "Flagship Software + Hardware integrated system. Control lights, AC IR, fans, door sensors, and energy meters using natural JARVIS voice commands or the included real-time web dashboard.",
    category: "INTEGRATED_SYSTEMS",
    deliveryType: "HYBRID",
    priceInr: 7999,
    compareAtInr: 10999,
    stock: 14,
    sku: "NX-INT-001",
    badge: "Flagship Bundle",
    featured: true,
    rating: 4.9,
    reviewCount: 51,
    imageUrl: "/images/products/jarvis-hub.svg",
    gallery: ["/images/products/jarvis-hub.svg"],
    techStack: ["ESP32", "MQTT", "Next.js", "JARVIS Voice AI", "Relay/IR"],
    specs: {
      Nodes: "1x Master Hub + 3x Room Nodes",
      Control: "Voice + Web UI + Automations",
      "Digital Bundle": "Full Firmware + Cloud UI Source",
    },
    includes: [
      "Pre-flashed ESP32 Master Hub & 3 Relay/Sensor Nodes",
      "IR Blaster + Current Sensor + OLED Status Panel",
      "Instant Digital Download: Next.js Dashboard + JARVIS Bridge",
    ],
    digitalFile: "jarvis-smart-room-bundle-v3.0.zip",
    difficulty: "Intermediate",
    createdAt: new Date("2026-01-14"),
    updatedAt: new Date("2026-01-14"),
  },
  {
    id: "fallback-int-2",
    slug: "autonomous-vision-rover-kit",
    name: "Autonomous Vision Rover (Pi + ESP32)",
    tagline: "4WD mecanum chassis with LiDAR, camera SLAM & web teleop",
    description:
      "Integrated robotics powerhouse combining Raspberry Pi vision processing with an ESP32 real-time motor PID controller and full ROS2/WebRTC teleop codebase.",
    category: "INTEGRATED_SYSTEMS",
    deliveryType: "HYBRID",
    priceInr: 14999,
    compareAtInr: 18499,
    stock: 6,
    sku: "NX-INT-002",
    badge: "Pro Robotics",
    featured: true,
    rating: 4.9,
    reviewCount: 22,
    imageUrl: "/images/products/vision-rover.svg",
    gallery: ["/images/products/vision-rover.svg"],
    techStack: ["ROS2", "ESP32 PID", "WebRTC", "OpenCV", "SLAM"],
    specs: {
      Drive: "4x Encoded DC Motors + Mecanum",
      Compute: "Pi + ESP32 Dual-Brain",
      Teleop: "Low-Latency WebRTC Video",
    },
    includes: [
      "4WD Mecanum Aluminum Chassis & Motors",
      "Dual-channel motor drivers + ESP32 PID board",
      "Instant Download: ROS2 SLAM & Web Teleop Suite",
    ],
    digitalFile: "autonomous-vision-rover-ros2.zip",
    difficulty: "Advanced",
    createdAt: new Date("2026-01-15"),
    updatedAt: new Date("2026-01-15"),
  },
  {
    id: "fallback-dig-1",
    slug: "ultimate-esp32-kicad-schematics-vault",
    name: "ESP32 & KiCad PCB Schematics Vault",
    tagline: "25+ production-tested KiCad 8 schematics, Gerbers & BOMs",
    description:
      "Instant digital download containing 25+ verified KiCad 8 projects including ESP32-S3 dev boards, USB-C PD power stages, BMS chargers, LoRa nodes, and motor drivers.",
    category: "DIGITAL_PRODUCTS",
    deliveryType: "DIGITAL",
    priceInr: 1299,
    compareAtInr: 2499,
    stock: 999,
    sku: "NX-DIG-001",
    badge: "Instant Access",
    featured: true,
    rating: 4.9,
    reviewCount: 64,
    imageUrl: "/images/products/kicad-vault.svg",
    gallery: ["/images/products/kicad-vault.svg"],
    techStack: ["KiCad 8", "Gerber", "ESP32-S3", "USB-C PD", "BOM CSV"],
    specs: {
      Projects: "25+ Complete PCB Designs",
      Format: "KiCad 8 + Gerber + STEP 3D",
      Assembly: "Pick & Place + LCSC Part IDs",
    },
    includes: [
      "25+ KiCad 8 schematic & PCB layout files",
      "Ready-to-fabricate Gerber & drill archives",
      "LCSC / DigiKey BOM spreadsheets",
    ],
    digitalFile: "nexora-kicad-schematics-vault-2026.zip",
    difficulty: "Beginner",
    createdAt: new Date("2026-01-16"),
    updatedAt: new Date("2026-01-16"),
  },
  {
    id: "fallback-dig-2",
    slug: "ros2-slam-robotics-blueprints-code",
    name: "ROS2 + SLAM Robotics Blueprints & Code",
    tagline: "Gazebo sim, Nav2 stack, URDF models & 120-page engineering guide",
    description:
      "Master autonomous mobile robotics with ready-to-run ROS2 Humble/Jazzy packages, custom URDF/Xacro rover models, Gazebo simulation worlds, and a 120-page architecture manual.",
    category: "DIGITAL_PRODUCTS",
    deliveryType: "DIGITAL",
    priceInr: 1899,
    compareAtInr: 2999,
    stock: 999,
    sku: "NX-DIG-002",
    badge: "Digital Bundle",
    featured: false,
    rating: 4.8,
    reviewCount: 31,
    imageUrl: "/images/products/ros2-blueprints.svg",
    gallery: ["/images/products/ros2-blueprints.svg"],
    techStack: ["ROS2", "Nav2", "Gazebo", "URDF", "C++ / Python"],
    specs: {
      "ROS2 Version": "Humble & Jazzy LTS",
      Documentation: "120-Page Illustrated PDF",
      Simulation: "3 Gazebo Worlds Included",
    },
    includes: [
      "Complete ROS2 Nav2 & SLAM Toolbox workspace",
      "Parametric URDF/Xacro robot models",
      "120-page engineering & tuning handbook",
    ],
    digitalFile: "ros2-slam-blueprints-pack.zip",
    difficulty: "Intermediate",
    createdAt: new Date("2026-01-17"),
    updatedAt: new Date("2026-01-17"),
  },
];

function applyLocalFilters(items: Product[], params: ProductFilterParams): Product[] {
  let result = [...items];

  if (params.featuredOnly) {
    result = result.filter((p) => p.featured);
  }
  if (params.category && params.category !== "ALL") {
    result = result.filter((p) => p.category === params.category);
  }
  if (params.delivery && params.delivery !== "ALL") {
    result = result.filter((p) => p.deliveryType === params.delivery);
  }
  if (typeof params.minPrice === "number") {
    result = result.filter((p) => p.priceInr >= params.minPrice!);
  }
  if (typeof params.maxPrice === "number") {
    result = result.filter((p) => p.priceInr <= params.maxPrice!);
  }
  if (params.q && params.q.trim()) {
    const q = params.q.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }

  switch (params.sort) {
    case "price_asc":
      result.sort((a, b) => a.priceInr - b.priceInr);
      break;
    case "price_desc":
      result.sort((a, b) => b.priceInr - a.priceInr);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return result;
}

export async function getProducts(
  params: ProductFilterParams = {}
): Promise<{ products: Product[]; dbConnected: boolean }> {
  try {
    const where: Record<string, unknown> = {};
    if (params.featuredOnly) where.featured = true;
    if (params.category && params.category !== "ALL") {
      where.category = params.category as ProductCategory;
    }
    if (params.delivery && params.delivery !== "ALL") {
      where.deliveryType = params.delivery as DeliveryType;
    }
    if (typeof params.minPrice === "number" || typeof params.maxPrice === "number") {
      where.priceInr = {
        ...(typeof params.minPrice === "number" ? { gte: params.minPrice } : {}),
        ...(typeof params.maxPrice === "number" ? { lte: params.maxPrice } : {}),
      };
    }
    if (params.q && params.q.trim()) {
      const q = params.q.trim();
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { tagline: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { techStack: { has: q } },
      ];
    }

    const orderBy =
      params.sort === "price_asc"
        ? { priceInr: "asc" as const }
        : params.sort === "price_desc"
        ? { priceInr: "desc" as const }
        : params.sort === "rating"
        ? { rating: "desc" as const }
        : [{ featured: "desc" as const }, { createdAt: "desc" as const }];

    const products = await prisma.product.findMany({ where, orderBy });
    if (products.length === 0 && Object.keys(where).length === 0) {
      return { products: FALLBACK_PRODUCTS, dbConnected: true };
    }
    return { products, dbConnected: true };
  } catch {
    return {
      products: applyLocalFilters(FALLBACK_PRODUCTS, params),
      dbConnected: false,
    };
  }
}

export async function getProductBySlug(
  slug: string
): Promise<{ product: Product | null; related: Product[] }> {
  try {
    const product = await prisma.product.findUnique({ where: { slug } });
    if (!product) {
      const fallback = FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
      return {
        product: fallback,
        related: fallback
          ? FALLBACK_PRODUCTS.filter(
              (p) => p.category === fallback.category && p.slug !== slug
            ).slice(0, 3)
          : [],
      };
    }
    const related = await prisma.product.findMany({
      where: { category: product.category, NOT: { id: product.id } },
      take: 3,
    });
    return { product, related };
  } catch {
    const fallback = FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
    return {
      product: fallback,
      related: fallback
        ? FALLBACK_PRODUCTS.filter(
            (p) => p.category === fallback.category && p.slug !== slug
          ).slice(0, 3)
        : [],
    };
  }
}
