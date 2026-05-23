'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Sparkles, ArrowRight, Shield, Zap, Trophy, PawPrint, Star } from 'lucide-react';

const fadeUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

const features = [
  { icon: Heart, title: 'Pet Care', desc: 'Feed, groom, and play with your companion to keep them happy and healthy', color: 'text-pink-400', bg: 'bg-pink-500/10' },
  { icon: Sparkles, title: 'Adventures', desc: 'Explore gardens, chase squirrels, and defeat the Shadow Beast together', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { icon: Shield, title: 'Craft Gear', desc: 'Collect treats from adventures, craft sparkle collars and moonlight capes', color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { icon: Zap, title: 'Pet AI', desc: 'MiMo Pro learns your pet\'s personality and suggests the perfect care routine', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { icon: Star, title: 'Mood System', desc: 'Track happiness, hunger, energy, and cleanliness with real-time feedback', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { icon: Trophy, title: 'Leaderboard', desc: 'Compete with fellow pet owners on weekly care and adventure rankings', color: 'text-orange-400', bg: 'bg-orange-500/10' },
];

const species = [
  { name: 'Cat', emoji: '🐱', desc: 'Independent & curious', bonus: '+30% Charm from grooming' },
  { name: 'Dog', emoji: '🐶', desc: 'Loyal & energetic', bonus: '+30% Happiness from play' },
  { name: 'Dragon', emoji: '🐲', desc: 'Fierce & mysterious', bonus: '+30% XP from adventures' },
  { name: 'Phoenix', emoji: '🔥', desc: 'Rare & magical', bonus: '+15% all stats' },
];

export default function Landing() {
  return (
    <div className="min-h-screen grid-pattern">
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🐾</span>
            <span className="font-bold text-lg">PawForge</span>
          </div>
          <Link href="/auth" className="px-4 py-2 rounded-lg bg-[var(--pf-primary)] hover:bg-[var(--pf-primary)]/80 text-white text-sm font-medium transition-colors">
            Start Raising
          </Link>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent" />
        <motion.div className="max-w-4xl mx-auto text-center relative" initial="initial" animate="animate" variants={stagger}>
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-medium">
              <Sparkles className="w-3 h-3" /> Powered by Xiaomi MiMo · 5 AI Models
            </span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Raise Your Companion,
            <br />
            <span className="text-gradient-paw">Craft Their World</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-[var(--pf-muted)] max-w-2xl mx-auto mb-10">
            Every feeding earns XP. Every adventure drops treats. Craft legendary accessories with <strong className="text-white">real love</strong>.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--pf-primary)] hover:bg-[var(--pf-primary)]/80 text-white font-semibold transition-all glow-paw">
              Begin Your Journey <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#features" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--pf-border)] hover:border-[var(--pf-primary)]/30 text-[var(--pf-muted)] hover:text-white font-medium transition-all">
              See Features
            </a>
          </motion.div>
        </motion.div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-sm text-[var(--pf-muted)] mb-8 uppercase tracking-wider">Choose Your Companion</p>
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4" initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
            {species.map((s) => (
              <motion.div key={s.name} variants={fadeUp} className="flex flex-col items-center gap-2 p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/30 hover:bg-[var(--pf-primary)]/5 transition-all cursor-pointer text-center">
                <span className="text-3xl">{s.emoji}</span>
                <span className="font-semibold">{s.name}</span>
                <span className="text-xs text-[var(--pf-muted)]">{s.desc}</span>
                <span className="text-[10px] text-[var(--pf-primary)]">{s.bonus}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Six Ways to Bond</h2>
            <p className="text-[var(--pf-muted)] text-lg">Every feature powered by a different MiMo model.</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
            {features.map((f) => (
              <motion.div key={f.title} variants={fadeUp} className="p-6 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/20 transition-all">
                <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--pf-muted)] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <motion.div className="max-w-2xl mx-auto text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Adopt?</h2>
          <p className="text-[var(--pf-muted)] mb-8">Your companion is waiting. Start crafting their world today.</p>
          <Link href="/auth" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--pf-primary)] hover:bg-[var(--pf-primary)]/80 text-white font-semibold transition-all glow-paw">
            Enter PawForge <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-xs text-[var(--pf-muted)] mt-6 opacity-60">MIT Licensed · Built for MiMo Orbit 100T Token Creator Program</p>
        </motion.div>
      </section>

      <footer className="border-t border-[var(--pf-border)] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--pf-muted)]">
          <span>PawForge &copy; 2026 &middot; MIT License</span>
          <div className="flex items-center gap-4">
            <a href="https://mimo.xiaomi.com" className="hover:text-white transition-colors">MiMo</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
