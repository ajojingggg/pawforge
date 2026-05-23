'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import { useStore } from '@/lib/store';
import { Trophy, Medal, Crown, Star } from 'lucide-react';

const leaderboard = [
  { rank: 1, name: 'PetMaster99', pet: '🐲 Dragon', level: 15, xp: 7200, adventures: 45 },
  { rank: 2, name: 'FluffyQueen', pet: '🐱 Cat', level: 13, xp: 6100, adventures: 38 },
  { rank: 3, name: 'BarkLord', pet: '🐶 Dog', level: 12, xp: 5800, adventures: 35 },
  { rank: 4, name: 'ReyPhoenix', pet: '🔥 Phoenix', level: 11, xp: 5200, adventures: 30 },
  { rank: 5, name: 'CuddleKing', pet: '🐶 Dog', level: 10, xp: 4800, adventures: 28 },
  { rank: 6, name: 'MeowArtist', pet: '🐱 Cat', level: 9, xp: 4200, adventures: 25 },
  { rank: 7, name: 'ScaleRider', pet: '🐲 Dragon', level: 8, xp: 3800, adventures: 22 },
  { rank: 8, name: 'PawPatrol', pet: '🐶 Dog', level: 7, xp: 3200, adventures: 18 },
];

const podiumColors = ['from-amber-500 to-yellow-400', 'from-zinc-400 to-zinc-300', 'from-amber-700 to-amber-600'];
const podiumIcons = [Crown, Medal, Star];

export default function LeaderboardPage() {
  const { playerName, petName, petEmoji, level, xp, totalAdventures } = useStore();
  const playerRank = leaderboard.length + 1;

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Leaderboard</h1>
          <p className="text-[var(--pf-muted)] text-sm">Weekly pet care and adventure rankings</p>
        </motion.div>

        {/* Podium */}
        <motion.div className="grid grid-cols-3 gap-3 mb-8" initial="initial" animate="animate"
          variants={{ animate: { transition: { staggerChildren: 0.1 } } }}>
          {leaderboard.slice(0, 3).map((p, i) => {
            const Icon = podiumIcons[i];
            return (
              <motion.div key={p.rank} variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                className={`p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center ${i === 0 ? 'ring-2 ring-amber-500/30' : ''}`}>
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${podiumColors[i]} flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-bold">{p.name}</p>
                <p className="text-sm text-[var(--pf-muted)]">{p.pet}</p>
                <p className="text-xs text-[var(--pf-primary)] mt-1">Lv.{p.level} · {p.xp} XP</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Full List */}
        <div className="space-y-2">
          {leaderboard.map((p, i) => (
            <motion.div key={p.rank} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
              className="flex items-center gap-4 p-4 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
              <span className="w-8 text-center font-bold text-[var(--pf-muted)]">{p.rank}</span>
              <div className="flex-1">
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-[var(--pf-muted)]">{p.pet} · Lv.{p.level}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-[var(--pf-primary)]">{p.xp} XP</p>
                <p className="text-[10px] text-[var(--pf-muted)]">{p.adventures} adventures</p>
              </div>
            </motion.div>
          ))}

          {/* Player */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="flex items-center gap-4 p-4 rounded-xl border border-[var(--pf-primary)]/30 bg-[var(--pf-primary)]/5">
            <span className="w-8 text-center font-bold text-[var(--pf-primary)]">{playerRank}</span>
            <div className="flex-1">
              <p className="font-medium text-[var(--pf-primary)]">{playerName || 'You'} (you)</p>
              <p className="text-xs text-[var(--pf-muted)]">{petEmoji} {petName} · Lv.{level}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-[var(--pf-primary)]">{xp} XP</p>
              <p className="text-[10px] text-[var(--pf-muted)]">{totalAdventures} adventures</p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
