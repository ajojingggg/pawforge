# 🐾 PawForge — Raise Your Companion, Craft Their World

**Gamified Pet Care RPG** — Turn pet parenting into an epic adventure. Every feeding earns XP, every adventure drops treats. Craft legendary accessories with real love. Powered by Xiaomi MiMo AI.

## 🎮 Features

- **Adventure System** — Explore gardens, chase squirrels, defeat the Shadow Beast with your companion
- **4 Pet Species** — Cat (charm), Dog (happiness), Dragon (XP), Phoenix (balanced)
- **Accessory Crafting** — Collect Fish, Bones, Crystals, Star Dust from adventures → craft Common to Legendary gear
- **Care Center** — Feed, groom, play, and rest with guided interaction flows
- **Pet Stats** — Happiness, hunger, energy, cleanliness tracking with AI insights
- **XP & Leveling** — Earn XP from care and adventures, level up, unlock rewards
- **Leaderboard** — Weekly rankings with podium and bonus loot for top 3
- **Reward Shop** — Spend XP on treats, boosts, cosmetics, and mystery eggs
- **Smart Devices** — Connect Xiaomi devices for automatic pet monitoring

## 🤖 MiMo AI Integration (5 Models)

| Model | Feature | How It Works |
|-------|---------|-------------|
| **MiMo Flash** | Care Coaching | AI chat during care sessions for tips and tricks |
| **MiMo Pro** | Behavior Analysis | Learns pet personality, suggests optimal care routine |
| **MiMo VL** | Mood Detection | Camera-based pet mood analysis (14 Ultra) |
| **MiMo ASR** | Voice Commands | Voice-controlled feeding and play logging |
| **MiMo TTS** | Audio Cues | Spoken pet sounds and interaction feedback |

## 📱 Xiaomi Device Integration (4 Devices)

| Device | Use Case |
|--------|----------|
| **Xiaomi 14 Ultra** | Camera mood analysis (MiMo VL), primary interaction device |
| **Mi Smart Band 9 Pro** | Track walks and playtime, step counting with pet |
| **Mi Pet Camera** | AI mood detection when away, auto-alerts |
| **Mi Smart Feeder** | Scheduled feeding, portion control, hunger tracking |

## 🏗️ Tech Stack

- **Next.js 14** (App Router, static export)
- **TypeScript** — strict type safety
- **Tailwind CSS** — custom dark purple/teal theme
- **Framer Motion** — smooth page transitions & animations
- **Zustand** — lightweight state management
- **Lucide React** — icon system

## 📄 Pages (15)

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero + features + pet species showcase |
| Auth | `/auth` | Email + wallet authentication |
| Onboarding | `/onboarding` | 3-step: species → devices → ready |
| Dashboard | `/dashboard` | Stats, mood, XP bar, quick actions |
| Explore | `/explore` | Filterable adventure list |
| Adventure Detail | `/adventure/[id]` | Activities, rewards, start adventure |
| Care | `/care` | Feed, groom, play, rest interactions |
| Pet Stats | `/pet-stats` | Happiness trend, body metrics, AI insights |
| Inventory | `/inventory` | Forge accessories, manage treats |
| Leaderboard | `/leaderboard` | Weekly XP rankings + podium |
| Rewards | `/rewards` | XP redemption shop |
| Progress | `/progress` | Stat bars, fun chart, achievements |
| Devices | `/devices` | Xiaomi device connection hub |
| Shop | `/shop` | Premium items and cosmetics |

## 🚀 Getting Started

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 📦 Deploy

```bash
npm run build
npx vercel --prod
```

## 📜 License

MIT — Built for MiMo Orbit 100T Token Creator Program
