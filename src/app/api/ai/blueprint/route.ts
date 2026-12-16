import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = String(body?.prompt || "").trim();
    const platform = String(body?.platform || "ESP32-S3 + AI");
    const difficulty = String(body?.difficulty || "Intermediate");

    if (!prompt) {
      return NextResponse.json(
        { error: "Project prompt is required" },
        { status: 400 }
      );
    }

    const lower = prompt.toLowerCase();
    const isRobotics =
      lower.includes("robot") || lower.includes("rover") || lower.includes("arm");
    const isVision =
      lower.includes("camera") || lower.includes("vision") || lower.includes("yolo");
    const isVoice =
      lower.includes("voice") || lower.includes("jarvis") || lower.includes("assistant");

    const title = `Nexora ${platform} — ${prompt.slice(0, 48)}${
      prompt.length > 48 ? "..." : ""
    }`;

    const bom = [
      {
        part: platform.includes("Pi")
          ? "Raspberry Pi 5 (8GB) + NVMe HAT"
          : platform.includes("Arduino")
          ? "Arduino Mega 2560 + PCA9685 Driver"
          : "ESP32-S3 N16R8 Dual-Core MCU",
        qty: "1",
        estInr: platform.includes("Pi") ? 8900 : 1250,
      },
      {
        part: isVision
          ? "OV2640 / IMX219 Wide-Angle Camera Module"
          : isRobotics
          ? "4x Encoded DC Motors + L298N / TB6612 Driver"
          : "BME280 Environmental + PIR Motion Sensor",
        qty: "1",
        estInr: isRobotics ? 2400 : 650,
      },
      {
        part: isVoice
          ? "INMP441 I2S MEMS Microphone + MAX98357A Amp"
          : "1.3-inch SH1106 I2C OLED Display",
        qty: "1",
        estInr: 480,
      },
      {
        part: "5V 3A USB-C Regulated Power Stage & Jumper Harness",
        qty: "1",
        estInr: 420,
      },
    ];

    const pinout = [
      { signal: "I2C SDA / SCL", pins: "GPIO 8 / GPIO 9", note: "OLED & Sensors" },
      {
        signal: isVoice ? "I2S Mic (BCLK/WS/SD)" : "SPI / Camera Bus",
        pins: "GPIO 14 / 15 / 16",
        note: isVoice ? "16kHz Audio Capture" : "High-speed peripheral",
      },
      {
        signal: isRobotics ? "PWM Motor A/B" : "Relay / Actuator Out",
        pins: "GPIO 4, 5, 6, 7",
        note: "Opto-isolated output",
      },
    ];

    const starterCode = platform.includes("AI") || isVoice
      ? `// Nexora JARVIS Edge Bridge (TypeScript / Node)\nimport WebSocket from "ws";\n\nconst ws = new WebSocket("ws://localhost:8080/jarvis");\nws.on("open", () => {\n  console.log("[JARVIS] Connected to ${platform} node");\n  ws.send(JSON.stringify({ intent: "INIT_TELEMETRY", prompt: ${JSON.stringify(
          prompt
        )} }));\n});`
      : `// Nexora ${platform} Firmware Starter (C++ / Arduino)\n#include <WiFi.h>\n#include <PubSubClient.h>\n\nvoid setup() {\n  Serial.begin(115200);\n  Serial.println("Initializing ${title}...");\n  // Initialize I2C & MQTT telemetry loop\n}\n\nvoid loop() {\n  // Read sensors & publish to Nexora Cloud\n  delay(250);\n}`;

    const { products } = await getProducts();
    const recommended = products
      .filter((p) => {
        const text = `${p.name} ${p.techStack.join(" ")}`.toLowerCase();
        if (isRobotics && text.includes("rover")) return true;
        if (isVoice && text.includes("jarvis")) return true;
        if (platform.toLowerCase().includes("esp32") && text.includes("esp32"))
          return true;
        return p.featured;
      })
      .slice(0, 3);

    const blueprintData = {
      title,
      platform,
      difficulty,
      summary: `End-to-end ${difficulty.toLowerCase()} architecture for "${prompt}" running on ${platform} with MQTT telemetry and a Next.js control plane.`,
      estimatedBuildTime: difficulty === "Advanced" ? "12–16 Hours" : "4–6 Hours",
      bom,
      pinout,
      starterCode,
    };

    // Persist to PostgreSQL if available
    try {
      const session = await getSession();
      await prisma.aiBlueprint.create({
        data: {
          userId: session?.userId ?? null,
          prompt,
          title,
          category: platform,
          difficulty,
          summary: blueprintData.summary,
          blueprint: blueprintData,
        },
      });
    } catch {
      // non-fatal if DB is offline
    }

    return NextResponse.json({
      blueprint: blueprintData,
      recommendedProducts: recommended.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        priceInr: p.priceInr,
        imageUrl: p.imageUrl,
        deliveryType: p.deliveryType,
        category: p.category,
      })),
    });
  } catch (err) {
    console.error("Blueprint error:", err);
    return NextResponse.json(
      { error: "Failed to generate project blueprint" },
      { status: 500 }
    );
  }
}
