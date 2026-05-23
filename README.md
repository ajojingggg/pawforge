# 🐾 PawForge — Raise Your Companion, Craft Their World

**Gamified Pet Care RPG** that transforms virtual pet parenting into an epic gaming experience. Every feeding earns XP, every adventure drops treats, and every crafted accessory makes your companion stronger. Powered by **Xiaomi MiMo AI**.

🔗 **Live Demo:** [pawforge.vercel.app](https://pawforge.vercel.app)
📦 **GitHub:** [ajojingggg/pawforge](https://github.com/ajojingggg/pawforge)

---

## 🎯 Problem It Solves

Virtual pet apps are either too simple (Tamagotchi clones) or too complex (simulation games). PawForge bridges the gap by applying proven **RPG mechanics** — quests, loot, crafting, leveling — to pet care. Every feeding and play session feels like meaningful game progression.

**Target Audience:**
- Pet lovers who want a fun virtual companion experience
- Gamers who enjoy casual RPG progression mechanics
- Xiaomi ecosystem users looking for integrated smart pet monitoring
- Young adults and teens (14–30) who love cute + gamified apps

---

## 🎮 Core Features

### 🐾 Pet Species System
Choose from 4 unique species, each with distinct stat bonuses:

| Species | Emoji | Personality | Bonus |
|---------|-------|-------------|-------|
| **Cat** | 🐱 | Independent & graceful | +30% Charm from grooming |
| **Dog** | 🐶 | Loyal & playful | +30% Happiness from play |
| **Dragon** | 🐲 | Fierce & adventurous | +30% XP from adventures |
| **Phoenix** | 🔥 | Rare & magical | +15% all stats |

### ⚔️ Adventure System
5 adventure types with progressive difficulty:
- **Explore** — Garden Stroll, nature walks, butterfly chasing
- **Hunt** — Squirrel Chase, pounce and track targets
- **Train** — Obstacle Course, agility jumps and tunnels
- **Play** — Beach Playdate, splash and dig with friends
- **Boss** — Shadow Beast, the ultimate challenge in the dark forest

Each adventure rewards **XP + Treats** used for crafting.

### 🎒 Crafting & Inventory
Collect 5 treat types from adventures:
- 🐟 **Fresh Fish** — Common, from easy adventures
- 🦴 **Magic Bone** — Uncommon, from hunt adventures
- 🍇 **Crystal Fruit** — Rare, from train adventures
- ✨ **Star Dust** — Epic, from hard adventures
- 🌙 **Moon Pearl** — Legendary, from boss fights

Craft accessories in 5 rarity tiers (Common → Legendary):
- 💎 Sparkle Collar (Common) — +5 Charm
- 🛏️ Cozy Bed (Uncommon) — +10 Energy
- 👑 Crystal Crown (Rare) — +15 Happiness, +5 Charm
- 🌙 Moonlight Cape (Legendary) — +20 Happiness, +15 Energy, +10 Charm
- ⭐ Star Wand (Epic) — +15 Happiness, +15 Charm

### 💕 Care Center
4 interactive care actions:
- **Feed** — Choose from your treat inventory, reduces hunger, boosts happiness
- **Groom** — Brush and clean, boosts cleanliness + happiness
- **Play** — Fetch, tug-of-war, hide & seek (costs energy)
- **Rest** — Cozy nap, energy recovers over time

### 📊 Pet Stats
Track 4 core stats with real-time feedback:
- **Happiness** — Increased by play, feeding, grooming
- **Hunger** — Decreases over time, restored by feeding
- **Energy** — Spent on adventures and play, restored by rest
- **Cleanliness** — Decreases over time, restored by grooming

AI-powered insights analyze trends and suggest optimal care routines.

### 🏆 Leaderboard & Rewards
- Weekly XP rankings with animated podium for top 3
- Reward shop: spend XP on treat packs, energy boosts, mystery eggs
- Achievement system: First Steps, Gourmet Chef, Fashionista, Explorer, Best Friends, Shadow Slayer

---

## 🤖 MiMo AI Integration (5 Models)

| Model | Feature | How It Works | Why MiMo |
|-------|---------|-------------|----------|
| **MiMo Flash** | Care Coaching | Real-time AI chat during care sessions for tips and tricks | Fast response time for real-time interaction |
| **MiMo Pro** | Behavior Analysis | Analyzes pet stats, species traits, adventure history, mood patterns → custom care routines | Deep reasoning for multi-factor optimization |
| **MiMo VL** | Mood Detection | Camera-based pet mood analysis using Xiaomi 14 Ultra | On-device VL model with low latency |
| **MiMo ASR** | Voice Commands | Voice-controlled feeding, play logging, hands-free navigation | Hands occupied during pet interactions |
| **MiMo TTS** | Audio Cues | Pet sounds, spoken care instructions, motivational feedback | Immersive interaction without screen focus |

---

## 📱 Xiaomi Device Integration (4 Devices)

| Device | Role | Features Used |
|--------|------|---------------|
| **Xiaomi 14 Ultra** | Primary device | Camera (mood analysis via MiMo VL), display, AI processing |
| **Mi Smart Band 9 Pro** | Activity tracker | Walk tracking, playtime detection, step counting with pet |
| **Mi Pet Camera** | Remote monitoring | AI mood detection when away, auto-alerts, away-mode care |
| **Mi Smart Feeder** | Auto-feeding | Scheduled feeding, portion control, hunger tracking sync |

---

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 14** | React framework with App Router, static export |
| **TypeScript** | Strict type safety across all components |
| **Tailwind CSS** | Utility-first CSS with custom dark purple/teal theme |
| **Framer Motion** | Page transitions, hover effects, bouncing pet animations |
| **Zustand** | Lightweight state management (pet stats, inventory, adventures) |
| **Lucide React** | Consistent icon system |

---

## 📄 Pages (16)

| Page | Route | Description |
|------|-------|-------------|
| **Landing** | `/` | Hero section, feature showcase, 4 pet species cards |
| **Auth** | `/auth` | Email + wallet authentication |
| **Onboarding** | `/onboarding` | 3-step flow: choose species → name pet → connect devices |
| **Dashboard** | `/dashboard` | Pet display, 4 stat cards, XP bar, quick actions, AI insight |
| **Explore** | `/explore` | Filterable adventure board (all/explore/hunt/train/play/boss) |
| **Adventure Detail** | `/adventure/[id]` | Activity list, rewards, difficulty, start adventure button |
| **Care** | `/care` | Feed/groom/play/rest with stat bars and treat selection |
| **Pet Stats** | `/pet-stats` | Happiness trend chart, 4 metrics, lifetime stats, AI insight |
| **Inventory** | `/inventory` | Accessory forge + treat inventory with crafting recipes |
| **Leaderboard** | `/leaderboard` | Weekly rankings with animated podium, player position |
| **Rewards** | `/rewards` | XP redemption shop (treat packs, boosts, mystery eggs) |
| **Progress** | `/progress` | XP bar, weekly fun chart, 6 achievements |
| **Devices** | `/devices` | Xiaomi device connection hub with status indicators |
| **Shop** | `/shop` | Premium items and cosmetics purchasable with XP |

---

## 🎨 Design Decisions

- **Purple/teal dark theme** — Warm and magical aesthetic matching pet care RPG vibe
- **Bouncing pet animation** — Framer Motion infinite bounce loop for pet emoji on dashboard
- **Color-coded stat bars** — Green (>60%) / Amber (30-60%) / Red (<30%) for instant readability
- **Progressive unlock** — Boss adventures locked until prerequisite adventures completed
- **Rarity tiers** — Common (gray) → Uncommon (green) → Rare (blue) → Epic (purple) → Legendary (amber)
- **Grid pattern background** — Subtle purple grid lines for depth and visual interest

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/ajojingggg/pawforge.git
cd pawforge

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000
```

### Build & Deploy

```bash
# Production build
npm run build

# Deploy to Vercel
npx vercel --prod
```

---

## 📁 Project Structure

```
pawforge/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── globals.css          # Custom CSS variables, animations, theme
│   ├── page.tsx             # Landing page
│   ├── auth/page.tsx        # Authentication
│   ├── onboarding/page.tsx  # 3-step pet selection
│   ├── dashboard/page.tsx   # Main dashboard
│   ├── explore/page.tsx     # Adventure board
│   ├── adventure/[id]/page.tsx  # Adventure detail
│   ├── care/page.tsx        # Feed/groom/play/rest
│   ├── pet-stats/page.tsx   # Pet health metrics
│   ├── inventory/page.tsx   # Crafting & treats
│   ├── leaderboard/page.tsx # Rankings
│   ├── rewards/page.tsx     # XP shop
│   ├── progress/page.tsx    # Stats & achievements
│   ├── devices/page.tsx     # Smart device hub
│   └── shop/page.tsx        # Premium shop
├── components/
│   ├── NavBar.tsx           # Bottom/side navigation
│   ├── XPBar.tsx            # Animated XP progress bar
│   ├── HappinessBadge.tsx   # Mood indicator badge
│   ├── StatBar.tsx          # Animated stat bar component
│   ├── PetCard.tsx          # Pet display card with bounce
│   ├── AdventureCard.tsx    # Adventure list item
│   └── DeviceStatus.tsx     # Device connection grid
├── lib/
│   └── store.ts             # Zustand state (all game logic)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── README.md
└── SUBMISSION.md
```

---

## 📜 License

MIT — Built for **MiMo Orbit 100T Token Creator Program**

---

<p align="center">
  <strong>🐾 PawForge</strong> — Where every pet deserves an adventure.
  <br>
  <a href="https://pawforge.vercel.app">Live Demo</a> · <a href="https://github.com/ajojingggg/pawforge">GitHub</a> · <a href="https://mimo.xiaomi.com">MiMo AI</a>
</p>
