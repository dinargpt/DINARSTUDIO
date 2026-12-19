# DinarStudio

**AI image and video generation, paid in Algerian dinars, with no subscription.**

DinarStudio is an AI creative studio for Algerian creators, marketers and small businesses. Users generate and edit images and short videos with leading generative models, and pay per creation in dinars.

🌐 Live: [dinarstudio.com](https://dinarstudio.com)

## The problem

Generative AI tools are priced in dollars and sold as monthly subscriptions paid by foreign card. Algerian creators who only need a few visuals a month have no simple way to use them.

## What DinarStudio does

- **Text to image** with Flux models (Schnell, Dev, Pro, Ultra)
- **Image to image** editing from an uploaded photo
- **Text and image to video** with Kling, Veo and Seedance
- **Pay as you go** in dinars: no subscription, no foreign card
- **Gallery, model pages and guides** to help beginners get good results

## Tech stack

| Layer | Tools |
|---|---|
| Front end | Next.js 15, React 19, Tailwind CSS, shadcn/ui, Framer Motion |
| Back end | Next.js API routes on Vercel, webhooks |
| AI | fal.ai (Flux, Kling, Veo, Seedance) |
| Data & auth | Supabase (Postgres, Auth, Storage) |
| Email | Resend, EmailJS |

## Run locally

```bash
npm install
cp .env.example .env.local   # add your own keys
npm run dev
```

## About

Built by **Adil Amroune**, marketing director in medical diagnostics (Algeria / France), with [Claude](https://claude.ai) and Claude Code.

[LinkedIn](https://www.linkedin.com/in/adil-amroune-15874a183)
