# Nexora Labs — Futuristic AI, Hardware & Robotics E-Commerce Platform

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **PostgreSQL**, **Prisma ORM**, and **Razorpay (INR)**.

## Features Implemented
- **Futuristic Dark UI**: Deep-space cyber grid theme (`#040714`) with blue/purple neon accents, glassmorphism, animations, and custom SVG product artwork.
- **4 Product Verticals**:
  - **AI Projects**: JARVIS Mark-VII Voice AI Core, RAG Enterprise Chatbot, AutoFlow Vision Agent.
  - **Hardware & IoT**: ESP32-S3 Neural Edge Sentinel, Arduino Mega 6-DOF Robotic Arm, Raspberry Pi 5 Kit, LoRaWAN Agro Array.
  - **Software + Hardware**: JARVIS Smart Room Hub, Autonomous Vision Rover (ROS2 + ESP32), Biometric Edge Access Portal.
  - **Digital Vault**: KiCad 8 PCB Schematics Vault, ROS2 + SLAM Robotics Blueprints.
- **Catalog, Search, Filters & Detail Pages**: Filter by category, delivery type (`PHYSICAL`, `DIGITAL`, `HYBRID`), price sorting, and full specs/tech stack views.
- **Cart, Wishlist & Razorpay Checkout (INR)**: Persistent cart & wishlist, 18% GST + shipping calculation, Razorpay order creation & HMAC-SHA256 verification (plus built-in Razorpay Sandbox Simulator when keys are not yet configured).
- **Authentication & Dashboards**:
  - JWT HTTP-only cookie auth with `bcryptjs` hashing (`/login`, `/register`).
  - **Customer Dashboard** (`/dashboard`): Orders, courier tracking IDs, and instant verified digital file downloads (`/api/downloads/[productId]`).
  - **Admin Console** (`/admin`): Revenue/order/stock KPIs, create/delete products, inline stock updates, order fulfillment status updates, and customer directory.
- **AI Shopping Chatbot & Dedicated JARVIS AI Lab** (`/ai-lab`):
  - Floating **NEXA AI Concierge** recommending products by budget, microcontroller, or use case with 1-click Add to Cart.
  - **JARVIS Voice Core** with Web Speech API voice input & speech synthesis.
  - **AI Project Generator** producing Bill of Materials (INR), GPIO pinouts, starter firmware/code, and matching store kits.

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Update `.env` (copied from `.env.example`) with your PostgreSQL URL and optional Razorpay keys:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nexora_tech?schema=public"
   JWT_SECRET="your-secure-jwt-secret"
   RAZORPAY_KEY_ID=""
   RAZORPAY_KEY_SECRET=""
   NEXT_PUBLIC_RAZORPAY_KEY_ID=""
   ```

3. **Push Prisma schema & seed PostgreSQL**:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## Demo Accounts (Seeded)
- **Customer**: `demo@nexoratech.in` / `Demo@123`
- **Admin**: `admin@nexoratech.in` / `Admin@123`
