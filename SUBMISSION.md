# PawForge — MiMo Orbit Submission

## Project Summary
PawForge is a gamified pet care RPG that transforms virtual pet parenting into an engaging gaming experience. Users choose pet species, complete care-based adventures, earn treats, craft legendary accessories, and level up their companions — all powered by Xiaomi MiMo AI models.

## Problem It Solves
Virtual pet apps are either too simple (Tamagotchi clones) or too complex (simulation games). PawForge bridges the gap by applying proven RPG mechanics (adventures, loot, crafting, leveling) to pet care — making every feeding and play session feel like meaningful game progression.

## Target Audience
- Pet lovers who want a fun virtual companion experience
- Gamers who enjoy casual RPG progression mechanics
- Xiaomi ecosystem users looking for integrated smart pet monitoring
- Young adults and teens (14–30) who love cute + gamified apps

## How It Uses MiMo Models

### MiMo Flash (Chat/Reasoning)
- **Feature:** Real-time care coaching
- **Implementation:** In-app AI chat for feeding tips, grooming advice, and play suggestions
- **Why MiMo:** Fast response time needed for real-time interaction during care sessions

### MiMo Pro (Advanced Reasoning)
- **Feature:** Personalized care plan generation
- **Implementation:** Analyzes pet stats, species traits, adventure history, and mood patterns to create custom care routines
- **Why MiMo:** Deep reasoning required for multi-factor pet behavior optimization

### MiMo VL (Vision-Language)
- **Feature:** Pet mood detection via camera
- **Implementation:** Uses Xiaomi 14 Ultra camera to analyze pet body language, identifies mood states, suggests care actions
- **Why MiMo:** On-device VL model processes camera feed with low latency for real-time mood feedback

### MiMo ASR (Speech Recognition)
- **Feature:** Voice-controlled pet logging
- **Implementation:** Users speak to log feeding, switch activities, or navigate the app hands-free while playing with pets
- **Why MiMo:** Hands are often occupied during pet interactions — voice is the natural input

### MiMo TTS (Text-to-Speech)
- **Feature:** Audio pet interaction cues
- **Implementation:** Pet sounds, spoken care instructions, and motivational feedback during adventures
- **Why MiMo:** Audio guidance creates immersive pet interaction without looking at screens

## Xiaomi Device Integration

| Device | Role | Features Used |
|--------|------|---------------|
| Xiaomi 14 Ultra | Primary device | Camera (mood analysis), display, AI processing |
| Mi Smart Band 9 Pro | Activity tracker | Walk tracking, playtime detection, step counting with pet |
| Mi Pet Camera | Remote monitoring | AI mood detection, auto-alerts, away-mode care |
| Mi Smart Feeder | Auto-feeding | Scheduled feeding, portion control, hunger tracking |

## Unique Design Decisions
- **Purple/teal dark UI** — conveys warmth and magic matching the pet care RPG theme
- **4 pet species** with distinct stat bonuses mirror real pet personality types
- **Crafting system** ties treat rewards to adventure difficulty (bosses drop rare materials)
- **Progressive unlock** — harder adventures unlock only after completing prerequisite challenges
- **Zustand state** for instant UI updates without API latency

## Pages (16 total)
Landing, Auth, Onboarding, Dashboard, Explore, Adventure Detail (dynamic), Care, Pet Stats, Inventory/Forge, Leaderboard, Rewards, Progress, Devices, Shop

## Tech Stack
Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Zustand, Lucide React

## Links
- **Live Demo:** https://pawforge.vercel.app
- **GitHub:** https://github.com/ajojingggg/pawforge
