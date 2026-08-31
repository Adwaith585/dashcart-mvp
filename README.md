# 🛒 DashCart

**DashCart** is a blazing-fast, visually stunning full-stack eCommerce MVP. Built with the latest cutting-edge web technologies, it features a glassmorphic design system, smooth micro-animations, secure user authentication, and a fully functional Stripe checkout process.

![DashCart Preview](https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&q=80&w=1200)

## ✨ Features

- **Storefront & Product Catalog:** Dynamic product grids with responsive filtering.
- **Persistent Cart System:** Client-side cart state using Zustand, seamlessly persisting data across hard refreshes.
- **Authentication:** enterprise-grade authentication flow strictly powered by Clerk (`@clerk/nextjs`).
- **Secure Payments:** Full backend integration with Stripe Checkout Sessions API (`/api/checkout`).
- **Premium UI/UX:** Built cleanly with Tailwind v4 utilizing bespoke glassmorphism aesthetics and complex Framer Motion transitions.

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Authentication:** Clerk
- **Database:** MongoDB & Mongoose
- **Payments:** Stripe

## 🚀 Getting Started

First, clone the repository and install the dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/dashcart-mvp.git
cd dashcart-mvp
npm install
```

### Environment Variables

Rename `.env.example` to `.env.local` and populate the required API keys. You will need:
- Your Stripe Secret and Public keys.
- A MongoDB Connection URI.
- Clerk Publishable & Secret keys.

*(Note: You can easily generate dev keys for Clerk by running `npx clerk@latest init` if you have the Clerk CLI).*

### Running the Development Server

Start up Next.js Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the live result!

## 📂 Project Architecture

```
src/
├── app/                  # Next.js App Router Pages
│   ├── api/checkout/     # Stripe API integration backend
│   ├── cart/             # Shopping Cart view
│   ├── categories/       # Category filtering layouts
│   ├── products/         # Dynamic product grids and detail views 
│   ├── success/          # Post-purchase flow
│   └── globals.css       # Core Tailwind configuration & Glassmorphism classes
├── components/           # Reusable UI elements (Navbar, Footer, ProductCards)
├── lib/                  # Utilities (Zustand Store, Mongoose Connection Cache)
└── models/               # MongoDB Database Schemas
```

## 📝 License

This project is licensed under the MIT License - feel free to use, modify, and build upon this architecture!
