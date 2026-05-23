'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import XPBar from '@/components/XPBar';
import { useStore } from '@/lib/store';
import { BarChart3, Flame, Trophy, Clock, PawPrint, Zap, Star } from 'lucide-react';

const weeklyFun = [120, 180, 90, 250, 200, 150, 180];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function ProgressPage() {
  const { xp, level, streak, totalAdventures, totalFun, totalMinutes, happiness, energy } = useStore();
  const maxFun = Math.max(...weeklyFun);

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Progress</h1>
          <p className="text-[var(--pf-muted)] text-sm">Track your pet care journey and achievements</p>
        </motion.div>

        <div className="mb-8">
          <XPBar xp={xp} level={level} />
        </div>

        {/* Stats Cards */}
        <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8" initial="initial" animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.05 } } }}>
          {[
            { label: 'Care Streak', value: `${streak} days`, icon: Flame, color: 'text-orange-400' },
            { label: 'Adventures', value: totalAdventures, icon: PawPrint, color: 'text-purple-400' },
            { label: 'Total Fun', value: totalFun, icon: Star, color: 'text-amber-400' },
            { label: 'Time Together', value: `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`, icon: Clock, color: 'text-cyan-400' },
          ].map((s) => (
            <motion.div key={s.label} variants={{ initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 } }}
              className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
              <s.icon className={`w-5 h-5 ${s.color} mb-3`} />
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-[var(--pf-muted)] mt-1">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Weekly Fun Chart */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] mb-8">
          <h3 className="font-semibold mb-6">Weekly Fun Points</h3>
          <div className="flex items-end gap-3 h-40">
            {weeklyFun.map((f, i) => {
              const h = (f / maxFun) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-[var(--pf-muted)]">{f}</span>
                  <motion.div initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-purple-500 to-cyan-400 min-h-[4px]" />
                  <span className="text-xs text-[var(--pf-muted)]">{days[i]}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="font-semibold mb-4">Achievements</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'First Steps', desc: 'Complete first adventure', icon: '🐾', unlocked: true },
              { name: 'Gourmet Chef', desc: 'Feed 10 different treats', icon: '👨‍🍳', unlocked: true },
              { name: 'Fashionista', desc: 'Craft 3 accessories', icon: '👗', unlocked: false },
              { name: 'Explorer', desc: 'Complete all easy adventures', icon: '🗺️', unlocked: false },
              { name: 'Best Friends', desc: 'Reach 100% happiness', icon: '💕', unlocked: false },
              { name: 'Shadow Slayer', desc: 'Defeat the Shadow Beast', icon: '⚔️', unlocked: false },
            ].map((a, i) => (
              <div key={i} className={`p-4 rounded-xl border ${a.unlocked ? 'border-amber-500/30 bg-amber-500/5' : 'border-[var(--pf-border)] bg-[var(--pf-surface)] opacity-50'}`}>
                <span className="text-2xl block mb-2">{a.icon}</span>
                <p className="font-medium text-sm">{a.name}</p>
                <p className="text-[10px] text-[var(--pf-muted)]">{a.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
