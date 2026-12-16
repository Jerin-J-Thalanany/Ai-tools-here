import { PrismaClient, ProductCategory, DeliveryType, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export const SAMPLE_PRODUCTS = [
  {
    slug: "jarvis-mark-vii-voice-ai-core",
    name: "JARVIS Mark-VII Voice AI Core",
    tagline: "Wake-word, LLM reasoning, system control & neural TTS suite",
    description:
      "A complete, modular JARVIS-inspired desktop and edge AI assistant built with Python, FastAPI, WebSockets, and local/cloud LLM routing. Features sub-300ms wake-word detection, real-time speech-to-text, OS automation plugins, memory persistence, and a futuristic HUD dashboard.",
    category: ProductCategory.AI_PROJECTS,
    deliveryType: DeliveryType.DIGITAL,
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
  },
  {
    slug: "nexora-rag-enterprise-chatbot",
    name: "Nexora RAG Enterprise Chatbot Engine",
    tagline: "Multi-tenant vector search AI agent with citations & analytics",
    description:
      "Production-ready Retrieval-Augmented Generation (RAG) chatbot platform powered by Next.js, pgvector, and streaming tool calls. Upload PDFs, Notion exports, or product catalogs and deploy an embeddable AI support widget in minutes.",
    category: ProductCategory.AI_PROJECTS,
    deliveryType: DeliveryType.DIGITAL,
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
      "Chunking": "Semantic + Hybrid BM25",
      "Widget Size": "18KB Embeddable Script",
      License: "Unlimited Projects",
    },
    includes: [
      "Full-stack Next.js + Prisma repository",
      "Document ingestion & embedding pipeline",
      "Admin analytics & prompt playground",
      "Docker & Vercel deployment templates",
    ],
    digitalFile: "nexora-rag-engine-v1.8.zip",
    difficulty: "Intermediate",
  },
  {
    slug: "autoflow-ai-vision-automation",
    name: "AutoFlow AI Vision & Automation Suite",
    tagline: "Autonomous browser, OCR & YOLOv8 inspection workflow engine",
    description:
      "Automate repetitive QA, invoice parsing, and real-time camera inspection pipelines. Combines computer vision detection with node-based AI decision trees and webhook triggers.",
    category: ProductCategory.AI_PROJECTS,
    deliveryType: DeliveryType.DIGITAL,
    priceInr: 2999,
    compareAtInr: 4299,
    stock: 999,
    sku: "NX-AI-003",
    badge: "New",
    featured: false,
    rating: 4.7,
    reviewCount: 18,
    imageUrl: "/images/products/autoflow-ai.svg",
    gallery: ["/images/products/autoflow-ai.svg"],
    techStack: ["Python", "YOLOv8", "OpenCV", "Playwright", "Redis"],
    specs: {
      "Vision FPS": "60 FPS on Edge GPU",
      "Triggers": "REST, MQTT, Cron, Webhook",
      "Container": "Docker Compose Ready",
    },
    includes: [
      "YOLOv8 custom training notebooks",
      "Visual workflow runner & API",
      "Sample datasets & calibration scripts",
    ],
    digitalFile: "autoflow-ai-suite-v1.2.zip",
    difficulty: "Advanced",
  },
  {
    slug: "esp32-s3-neural-edge-sentinel",
    name: "ESP32-S3 Neural Edge Sentinel Kit",
    tagline: "Dual-core Wi-Fi/BLE microcontroller with OLED, camera & TinyML",
    description:
      "Hardware developer kit centered on the ESP32-S3 N16R8 with vector-accelerated AI instructions, OV2640 camera module, 1.3-inch OLED telemetry display, PIR motion sensor, and pre-flashed MQTT firmware.",
    category: ProductCategory.HARDWARE_PROJECTS,
    deliveryType: DeliveryType.PHYSICAL,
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
      Enclosure: "3D-Printed Matte Carbon Shell",
    },
    includes: [
      "ESP32-S3 N16R8 Dev Board + OV2640 Camera",
      "1.3-inch I2C OLED + PIR + BME280 Sensor",
      "Custom CNC/3D enclosure & jumper harness",
      "USB-C braided cable & quickstart card",
    ],
    digitalFile: null,
    difficulty: "Beginner",
  },
  {
    slug: "arduino-mega-6dof-robotic-arm",
    name: "Arduino Mega 6-DOF Robotic Arm Kit",
    tagline: "Precision metal-gear servo manipulator with inverse kinematics",
    description:
      "Build and program an industrial-style 6-axis desktop robotic arm. Includes anodized aluminum brackets, high-torque MG996R metal servos, PCA9685 16-channel PWM driver, and inverse kinematics firmware.",
    category: ProductCategory.HARDWARE_PROJECTS,
    deliveryType: DeliveryType.PHYSICAL,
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
    techStack: ["Arduino Mega", "PCA9685", "Inverse Kinematics", "C++", "Serial UI"],
    specs: {
      Axes: "6 Degrees of Freedom + Gripper",
      Payload: "450g at 22cm reach",
      Power: "5V 10A Regulated PSU Included",
      Frame: "Anodized 2mm Aluminum",
    },
    includes: [
      "Aluminum 6-DOF frame & parallel gripper",
      "6x Metal-gear high-torque servos",
      "Arduino Mega 2560 + PCA9685 shield",
      "5V 10A power supply & calibration guide",
    ],
    digitalFile: null,
    difficulty: "Intermediate",
  },
  {
    slug: "raspberry-pi-5-cluster-node",
    name: "Raspberry Pi 5 Edge AI & Telemetry Kit",
    tagline: "8GB Pi 5 + NVMe HAT + Active Armor Cooler & GPIO Breakout",
    description:
      "High-speed edge compute kit engineered for local LLMs, Home Assistant, Docker microservices, and robotics telemetry. Ships with PCIe Gen3 NVMe adapter, anodized heatsink case, and 27W GaN PSU.",
    category: ProductCategory.HARDWARE_PROJECTS,
    deliveryType: DeliveryType.PHYSICAL,
    priceInr: 11999,
    compareAtInr: 13999,
    stock: 9,
    sku: "NX-HW-003",
    badge: "Pro Hardware",
    featured: false,
    rating: 5.0,
    reviewCount: 19,
    imageUrl: "/images/products/pi5-cluster.svg",
    gallery: ["/images/products/pi5-cluster.svg"],
    techStack: ["Raspberry Pi 5", "Linux ARM64", "NVMe PCIe", "Docker", "GPIO"],
    specs: {
      CPU: "Quad-Core Cortex-A76 @ 2.4GHz",
      RAM: "8GB LPDDR4X",
      Storage: "M.2 NVMe HAT (PCIe Gen3)",
      Power: "27W USB-C PD Official Spec",
    },
    includes: [
      "Raspberry Pi 5 (8GB) Mainboard",
      "PCIe M.2 NVMe Base HAT + Ribbon",
      "Active PWM Aluminum Armor Case",
      "27W USB-C Power Supply + MicroHDMI",
    ],
    digitalFile: null,
    difficulty: "Intermediate",
  },
  {
    slug: "lorawan-smart-agro-sensor-array",
    name: "LoRaWAN Smart Agro & Weather Array",
    tagline: "Long-range solar IoT node for soil, humidity & air telemetry",
    description:
      "Deployable 5km-range LoRaWAN environmental monitoring station with ESP32, SX1278 transceiver, capacitive soil moisture probe, BME280, solar MPPT charger, and IP65 weatherproof enclosure.",
    category: ProductCategory.HARDWARE_PROJECTS,
    deliveryType: DeliveryType.PHYSICAL,
    priceInr: 4299,
    compareAtInr: 5499,
    stock: 16,
    sku: "NX-HW-004",
    badge: "IoT Ready",
    featured: false,
    rating: 4.7,
    reviewCount: 14,
    imageUrl: "/images/products/lora-agro.svg",
    gallery: ["/images/products/lora-agro.svg"],
    techStack: ["LoRa SX1278", "ESP32", "Solar MPPT", "MQTT", "InfluxDB"],
    specs: {
      Range: "Up to 5 km Line-of-Sight",
      Frequency: "865-867 MHz (India ISM)",
      Battery: "18650 Li-Ion + 5W Solar Panel",
      Rating: "IP65 Outdoor Enclosure",
    },
    includes: [
      "ESP32 + SX1278 LoRa Node PCB",
      "Capacitive soil + BME280 + UV sensors",
      "5W Solar panel & MPPT charge controller",
      "IP65 enclosure & SMA high-gain antenna",
    ],
    digitalFile: null,
    difficulty: "Intermediate",
  },
  {
    slug: "jarvis-smart-room-automation-hub",
    name: "JARVIS Smart Room Automation Hub",
    tagline: "Voice AI controller + 4x ESP32 relay/sensor nodes + Next.js app",
    description:
      "Our flagship Software + Hardware integrated system. Control lights, AC IR, fans, door sensors, and energy meters using natural JARVIS voice commands or the included real-time web dashboard.",
    category: ProductCategory.INTEGRATED_SYSTEMS,
    deliveryType: DeliveryType.HYBRID,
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
      Safety: "Optocoupler Isolated 10A Relays",
    },
    includes: [
      "Pre-flashed ESP32 Master Hub & 3 Relay/Sensor Nodes",
      "IR Blaster + Current Sensor + OLED Status Panel",
      "Instant Digital Download: Next.js Dashboard + JARVIS Bridge",
      "Complete wiring diagrams & KiCad files",
    ],
    digitalFile: "jarvis-smart-room-bundle-v3.0.zip",
    difficulty: "Intermediate",
  },
  {
    slug: "autonomous-vision-rover-kit",
    name: "Autonomous Vision Rover (Pi + ESP32)",
    tagline: "4WD mecanum chassis with LiDAR, camera SLAM & web teleop",
    description:
      "An integrated robotics powerhouse combining Raspberry Pi vision processing with an ESP32 real-time motor PID controller. Includes 4WD aluminum chassis, mecanum wheels, RPLiDAR mount, and full ROS2/WebRTC teleop codebase.",
    category: ProductCategory.INTEGRATED_SYSTEMS,
    deliveryType: DeliveryType.HYBRID,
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
      "Digital Bundle": "ROS2 Workspace + PCB Files",
    },
    includes: [
      "4WD Mecanum Aluminum Chassis & Motors",
      "Dual-channel motor drivers + ESP32 PID board",
      "Wide-angle CSI/USB camera + IMU + Ultrasonic",
      "Instant Download: ROS2 SLAM & Web Teleop Suite",
    ],
    digitalFile: "autonomous-vision-rover-ros2.zip",
    difficulty: "Advanced",
  },
  {
    slug: "biometric-edge-access-dashboard",
    name: "Biometric Edge Access & Cloud Log",
    tagline: "RFID + Optical Fingerprint ESP32 lock with Next.js audit portal",
    description:
      "End-to-end smart lab security system. Hardware kit with capacitive fingerprint sensor, MFRC522 RFID reader, electromagnetic lock relay, plus full-stack Next.js + PostgreSQL attendance & access portal.",
    category: ProductCategory.INTEGRATED_SYSTEMS,
    deliveryType: DeliveryType.HYBRID,
    priceInr: 5499,
    compareAtInr: 6999,
    stock: 18,
    sku: "NX-INT-003",
    badge: "Lab Favorite",
    featured: false,
    rating: 4.8,
    reviewCount: 16,
    imageUrl: "/images/products/biometric-access.svg",
    gallery: ["/images/products/biometric-access.svg"],
    techStack: ["ESP32", "R307 Fingerprint", "RFID", "Next.js", "PostgreSQL"],
    specs: {
      Capacity: "1,000 Fingerprints + Unlimited RFID",
      Sync: "Real-Time Webhooks + Offline Cache",
      "Digital Bundle": "Admin Portal + Firmware Source",
    },
    includes: [
      "ESP32 Controller + R307 Optical Fingerprint Sensor",
      "MFRC522 RFID Reader + 5 Keycards + Relay",
      "Instant Download: Next.js Security Dashboard",
    ],
    digitalFile: "biometric-access-portal-v1.5.zip",
    difficulty: "Beginner",
  },
  {
    slug: "ultimate-esp32-kicad-schematics-vault",
    name: "ESP32 & KiCad PCB Schematics Vault",
    tagline: "25+ production-tested KiCad 8 schematics, Gerbers & BOMs",
    description:
      "Save months of hardware R&D. Instant digital download containing 25+ verified KiCad 8 projects including ESP32-S3 dev boards, USB-C PD power stages, BMS chargers, LoRa nodes, and motor drivers with JLCPCB/PCBWay BOMs.",
    category: ProductCategory.DIGITAL_PRODUCTS,
    deliveryType: DeliveryType.DIGITAL,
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
      Updates: "Lifetime Free Revisions",
    },
    includes: [
      "25+ KiCad 8 schematic & PCB layout files",
      "Ready-to-fabricate Gerber & drill archives",
      "LCSC / DigiKey BOM spreadsheets",
      "3D STEP models for enclosure CAD",
    ],
    digitalFile: "nexora-kicad-schematics-vault-2026.zip",
    difficulty: "Beginner",
  },
  {
    slug: "ros2-slam-robotics-blueprints-code",
    name: "ROS2 + SLAM Robotics Blueprints & Code",
    tagline: "Gazebo sim, Nav2 stack, URDF models & 120-page engineering guide",
    description:
      "Master autonomous mobile robotics with ready-to-run ROS2 Humble/Jazzy packages, custom URDF/Xacro rover models, Gazebo simulation worlds, Nav2 tuning profiles, and a comprehensive 120-page architecture manual.",
    category: ProductCategory.DIGITAL_PRODUCTS,
    deliveryType: DeliveryType.DIGITAL,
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
  },
];

async function main() {
  console.log("Seeding Nexora Tech PostgreSQL database...");

  const adminPasswordHash = await bcrypt.hash("Admin@123", 12);
  const demoPasswordHash = await bcrypt.hash("Demo@123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@nexoratech.in" },
    update: {},
    create: {
      name: "Alex Vance (Admin)",
      email: "admin@nexoratech.in",
      passwordHash: adminPasswordHash,
      role: Role.ADMIN,
      phone: "+91 98765 00001",
      address: "Nexora Innovation Hub, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
    },
  });

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@nexoratech.in" },
    update: {},
    create: {
      name: "Aarav Sharma",
      email: "demo@nexoratech.in",
      passwordHash: demoPasswordHash,
      role: Role.CUSTOMER,
      phone: "+91 98201 44556",
      address: "402 Cyber Heights, Hitech City",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500081",
    },
  });

  const createdProducts = [];
  for (const item of SAMPLE_PRODUCTS) {
    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
    createdProducts.push(product);
  }

  // Seed one sample paid order for demo customer if none exists
  const existingOrders = await prisma.order.count({
    where: { userId: demoUser.id },
  });

  if (existingOrders === 0 && createdProducts.length >= 2) {
    const jarvisProduct = createdProducts[0];
    const hubProduct = createdProducts[7];
    const subtotal = jarvisProduct.priceInr + hubProduct.priceInr;
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;

    await prisma.order.create({
      data: {
        orderNumber: "NX-2026-8841",
        userId: demoUser.id,
        status: "DELIVERED",
        paymentStatus: "VERIFIED",
        subtotalInr: subtotal,
        shippingInr: 0,
        gstInr: gst,
        totalInr: total,
        razorpayOrderId: "order_demo_8841",
        razorpayPaymentId: "pay_demo_8841",
        shippingName: demoUser.name,
        shippingPhone: demoUser.phone,
        shippingAddress: demoUser.address,
        shippingCity: demoUser.city,
        shippingState: demoUser.state,
        shippingPincode: demoUser.pincode,
        trackingNumber: "NXTRK-9948201IN",
        hasDigitalItems: true,
        hasPhysicalItems: true,
        items: {
          create: [
            {
              productId: jarvisProduct.id,
              productName: jarvisProduct.name,
              productSlug: jarvisProduct.slug,
              deliveryType: jarvisProduct.deliveryType,
              quantity: 1,
              unitPriceInr: jarvisProduct.priceInr,
              totalInr: jarvisProduct.priceInr,
            },
            {
              productId: hubProduct.id,
              productName: hubProduct.name,
              productSlug: hubProduct.slug,
              deliveryType: hubProduct.deliveryType,
              quantity: 1,
              unitPriceInr: hubProduct.priceInr,
              totalInr: hubProduct.priceInr,
            },
          ],
        },
      },
    });
  }

  console.log(
    `Seeded ${createdProducts.length} products, admin (${admin.email}), and demo user (${demoUser.email}).`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
