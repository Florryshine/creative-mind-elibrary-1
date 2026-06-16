# 🚀 Creative Mind E-Library — Step-by-Step Deployment Guide

## What You Need (All Free)
- GitHub account → github.com
- Vercel account → vercel.com
- Supabase account → supabase.com
- Paystack account → paystack.com (you already have this)
- Resend account → resend.com

---

## STEP 1 — Set Up Supabase

1. Go to supabase.com → click "Start your project" → sign up/log in
2. Click "New Project" → enter a name (e.g. "creative-mind-library") → set a database password → click Create
3. Wait 1–2 minutes for your project to be ready
4. Go to **Settings → API** (left sidebar)
5. Copy these two values — you'll need them soon:
   - **Project URL** (looks like: https://xxxx.supabase.co)
   - **anon public** key (long string starting with "eyJ...")
6. Go to **Authentication → Users** → click "Invite user" or "Add user"
7. Enter YOUR email and a strong password → this is your admin login

---

## STEP 2 — Set Up Resend (for emails)

1. Go to resend.com → sign up for free
2. After login, click **"API Keys"** in the sidebar → click "Create API Key"
3. Name it "creative-mind-library" → click Create
4. **Copy your API key** (starts with "re_...") — save it somewhere safe
5. Go to **"Domains"** → Add your domain (or use the free onboarding.resend.dev for testing)
   - If you don't have a domain yet, Resend gives you a test address you can use

---

## STEP 3 — Upload Code to GitHub

1. Go to github.com → click the **"+"** icon → "New repository"
2. Name it "creative-mind-elibrary" → set to **Private** → click "Create repository"
3. On your computer, unzip the downloaded project folder
4. Open a terminal/command prompt inside the folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/creative-mind-elibrary.git
git push -u origin main
```

Replace YOUR_USERNAME with your GitHub username.

---

## STEP 4 — Deploy on Vercel

1. Go to vercel.com → sign up/log in with your GitHub account
2. Click **"New Project"** → select your "creative-mind-elibrary" repo → click Import
3. Vercel will auto-detect it as a Vite project. Leave build settings as-is.
4. Before clicking Deploy, click **"Environment Variables"** and add these one by one:

| Name | Value |
|------|-------|
| VITE_SUPABASE_URL | Your Supabase Project URL from Step 1 |
| VITE_SUPABASE_ANON_KEY | Your Supabase anon key from Step 1 |
| VITE_PAYSTACK_PUBLIC_KEY | pk_test_... (your Paystack test key) |
| RESEND_API_KEY | re_... (your Resend API key from Step 2) |

5. Click **"Deploy"** — wait 1–2 minutes
6. Vercel gives you a live URL like: https://creative-mind-elibrary.vercel.app 🎉

---

## STEP 5 — Update Email "From" Address

1. Open the file: `api/send-email.js`
2. Find this line:
   ```
   from: 'Creative Mind E-Library <noreply@yourdomain.com>',
   ```
3. Replace `yourdomain.com` with your actual domain (or use Resend's test domain)
4. Save, commit and push to GitHub — Vercel auto-redeploys

---

## STEP 6 — Add Paystack Script to index.html

The file `index.html` already has everything set up. Paystack loads automatically.

---

## STEP 7 — Update Google Drive Links

1. Open `src/data/categories.js`
2. Find each category's `driveLink` field (search for `YOUR_LINK_`)
3. Replace with your real Google Drive folder links
4. The ones from your screenshot are already filled in for categories 7, 8, 9, 10, 11, 12
5. Save, commit and push — Vercel auto-redeploys

---

## STEP 8 — Test Everything

1. Visit your Vercel URL
2. Click a category → click "Get Full Access"
3. Use Paystack test card:
   - Card: **4084 0840 8408 4081**
   - Expiry: any future date
   - CVV: 408
   - PIN: 0000
   - OTP: 123456
4. After payment, you should see the Drive link on screen and receive an email
5. Check your admin at: yoursite.vercel.app/admin

---

## STEP 9 — Go Live with Real Payments

1. Log in to Paystack dashboard → complete your business verification
2. Get your **live** public key (starts with pk_live_...)
3. In Vercel → your project → Settings → Environment Variables
4. Update `VITE_PAYSTACK_PUBLIC_KEY` to your live key
5. Redeploy

---

## Quick Reference — Your Admin Panel

- URL: yoursite.vercel.app/admin
- Login with the email/password you set in Supabase (Step 1, point 6)
- You can: add/edit/delete categories, add/edit/delete books, update Drive links

---

## Need Help?

If anything doesn't work, check:
1. Vercel → your project → "Functions" tab → click the send-email function → check logs
2. Supabase → Authentication → check if your admin user was created
3. Make sure all 4 environment variables are set in Vercel
