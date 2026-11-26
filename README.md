# 🌍 NexTrade EXIM – Global Trade Compliance & Protected B2B Network

A streamlined, easy-to-understand international trade platform powered by **React, Node.js, Express, and PostgreSQL**.

---

## 🌟 What's New & Key Highlights

### 1. 🐘 Complete PostgreSQL Database
- All data (Users, Trades, Inquiries, Rules) is stored inside **PostgreSQL 18** (`exim_db`).
- Clean, simple SQL tables without complex or confusing code.

### 2. 🔑 Secret Admin Shortcut (`Ctrl + Shift + 1`)
- Pressing **`Ctrl + Shift + 1`** anywhere on the website opens the secret **Admin Access Console**.
- **Admin Credentials**:
  - **Username**: `Admin.adi`
  - **Password**: `Aditya@1138`

### 3. 👑 Admin Can Access ALL User Details & Submissions
When logged in as Admin, you (Aditya, the owner) have full access to:
- **All Registered Users Dossier**: View every single detail users filled out (Full Name, Username, Work Email, Phone/WhatsApp, Company Name, Country, Import-Export Code / Tax ID, and registration date).
- **All Trade Listings (Unmasked)**: Full view of every product, price in USD, volume, Incoterms, specifications, and the user's **unmasked direct phone and email**!
- **Trade Inquiries & Commission Desk**: Every trade connection proposal showing both the Buyer's and Seller's direct contact info so you can broker the deal and collect the platform commission!

### 4. 🔒 Members-Only Platform Access
- The website is accessible exclusively to registered and logged-in members.
- Visitors who are not signed in are welcomed with a clean, friendly **Members-Only Gate** prompting them to Sign In or Register.

### 5. 🌍 Worldwide Scope & Country Rule Checker
- Features trading countries across the entire world (USA, India, China, UAE, Germany, UK, Japan, Australia, Brazil, Canada, Singapore, France, Italy, South Africa, Saudi Arabia, etc.).
- Automated compliance check determines if any product is **Eligible**, **Restricted**, or **Prohibited** before posting.

---

## 👥 Accounts Overview

| User Role | Username / Email | Password | Access Details |
|---|---|---|---|
| **👑 Website Owner & Admin** | `Admin.adi` | `Aditya@1138` | Full access to ALL user details, all trade submissions, phone numbers, and broker pipeline. Opened via `Ctrl + Shift + 1`. |
| **📦 Global Trader Demo** | `rajesh.export` | `Trader@123` | Can post trades, check country rules, and send connection inquiries. |

---

## 🚀 How to Run the Platform Locally

From the project root:
```bash
npm run dev
```

- **Frontend Application**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`
- **PostgreSQL Database**: `localhost:5434` / `exim_db`

---

## ⚡ Deploying to Vercel (Production Ready)

The project is pre-configured with `vercel.json`, root `api/index.js` (Serverless Function), and automated React Vite building.

### Step 1: Push your code to GitHub
1. Initialize a git repository if not already done:
   ```bash
   git init
   git add .
   git commit -m "NexTrade EXIM full stack production release"
   ```
2. Push to your GitHub account (e.g., `https://github.com/your-username/exim`).

### Step 2: Import into Vercel
1. Go to [vercel.com](https://vercel.com) and log in.
2. Click **"Add New..."** -> **"Project"**.
3. Import your **`exim`** GitHub repository.
4. Keep the default settings:
   - **Framework Preset**: Other (or Vite)
   - **Root Directory**: `./` (Root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `client/dist`

### Step 3: Add PostgreSQL Database
You can use any cloud PostgreSQL database (all are free to start):
- **Option A (One-click in Vercel)**: In your Vercel project, go to the **Storage** tab, click **Create Database** -> **Postgres** (Neon / Vercel Postgres). Vercel will automatically inject `POSTGRES_URL` into your environment variables!
- **Option B (Neon / Supabase / Railway / Aiven)**:
  1. Create a free PostgreSQL instance on [neon.tech](https://neon.tech) or [supabase.com](https://supabase.com).
  2. Copy the connection string (e.g. `postgresql://user:password@ep-xyz.aws.neon.tech/neondb?sslmode=require`).
  3. In your Vercel project settings under **Environment Variables**, add:
     - `DATABASE_URL` = `your_database_connection_string`
     - `JWT_SECRET` = `any_secure_random_string`

### Step 4: Click Deploy!
- Vercel will build the frontend assets into `client/dist` and deploy the Express API to `/api` serverless functions.
- On the first API call, the database tables (`users`, `trades`, `inquiries`, `country_rules`) will automatically be created and seeded with:
  - **Admin User**: Username `Admin.adi` | Password `Aditya@1138` (Shortcut: `Ctrl + Shift + 1`)
  - **Global Traders**: Sample data for Basmati Rice, Organic Turmeric, Precision CNC Gears.
  - **Country Rules**: Compliance data for import/export rules worldwide.
