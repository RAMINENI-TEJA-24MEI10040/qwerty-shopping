# 🛒 QWERTY SHOPPING

A modern, full-stack e-commerce store built with **Next.js 15**, **Turso (libSQL)**, and **Tailwind CSS**. Ready to deploy on Vercel in minutes.

## ✨ Features

- 🌙 Dark theme premium UI
- 🛒 Client-side cart with localStorage persistence
- 🔐 User authentication (register / login)
- 📦 Product catalogue with search & category filters
- 📱 Fully responsive (mobile-first)
- 💳 Checkout with order placement
- 📋 Order history page
- 👑 Admin dashboard (stats, orders, inventory)
- 🗄️ Turso (libSQL) serverless database
- ⚡ Vercel Edge-ready

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Seed the database
```bash
npm run db:seed
```

### 3. Start development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```
When prompted, set environment variables:
- `TURSO_DATABASE_URL`
- `TURSO_AUTH_TOKEN`
- `NEXTAUTH_SECRET` (any random 32+ char string)
- `NEXTAUTH_URL` (your Vercel URL, e.g. `https://qwerty-shopping.vercel.app`)

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Add the environment variables from `.env.example`
4. Click **Deploy** ✅

## 🔑 Test Credentials

| Role  | Email                   | Password   |
|-------|-------------------------|------------|
| Admin | admin@qwerty.shop       | admin123   |
| User  | user@example.com        | user123    |

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx           # Homepage (hero, categories, products)
│   ├── shop/page.tsx      # Shop with filters
│   ├── product/[id]/      # Product detail page
│   ├── cart/page.tsx      # Shopping cart
│   ├── checkout/page.tsx  # Checkout form
│   ├── orders/page.tsx    # Order history
│   ├── admin/page.tsx     # Admin dashboard
│   ├── login/page.tsx     # Sign in
│   ├── register/page.tsx  # Sign up
│   └── api/               # REST API routes
│       ├── auth/login/    # POST login
│       ├── auth/register/ # POST register
│       ├── orders/        # GET/POST orders
│       └── products/      # GET products
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── context/
│   ├── CartContext.tsx
│   └── AuthContext.tsx
└── lib/
    ├── db.ts              # Turso client
    └── utils.ts           # Helpers
scripts/
└── seed.mjs               # Database seeder
```

## 🛠 Tech Stack

| Layer       | Technology            |
|-------------|-----------------------|
| Framework   | Next.js 15 (App Router) |
| Database    | Turso libSQL          |
| Styling     | Tailwind CSS          |
| Language    | TypeScript            |
| Deployment  | Vercel                |
| Font        | Inter + Space Grotesk |

## 📋 Environment Variables

```env
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your_token
NEXTAUTH_URL=https://your-app.vercel.app
NEXTAUTH_SECRET=random-32-char-secret
```
