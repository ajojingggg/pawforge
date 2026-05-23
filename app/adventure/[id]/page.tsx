'use client';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import { useStore } from '@/lib/store';
import { ArrowLeft, Clock, Zap, Gift, CheckCircle2, Play, Lock } from 'lucide-react';

const diffColors: Record<string, string> = {
  easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  hard: 'text-red-400 bg-red-500/10 border-red-500/20',
  boss: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
};

const typeEmojis: Record<string, string> = {
  explore: '🗺️', hunt: '🎯', train: '🏋️', play: '🎾', boss: '⚔️',
};

const activities: Record<string, string[]> = {
  explore: ['Sniff interesting spots', 'Chase butterflies', 'Discover hidden paths', 'Rest under a tree', 'Find a secret treat stash'],
  hunt: ['Track the scent', 'Sprint and pounce', 'Catch the target', 'Celebrate the catch', 'Bring trophy home'],
  train: ['Warm-up stretches', 'Agility jumps', 'Balance beam walk', 'Speed tunnel run', 'Cool-down massage'],
  play: ['Fetch the ball', 'Tug of war', 'Splash in puddles', 'Roll in the grass', 'Nap together'],
  boss: ['Enter the dark forest', 'Face minor enemies', 'Solve the puzzle gate', 'Confront the Shadow Beast', 'Victory celebration'],
};

export default function AdventureDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { adventures, completeAdventure, petEmoji, petName, treats } = useStore();
  const adventure = adventures.find(a => a.id === params.id);

  if (!adventure) return <div className="min-h-screen flex items-center justify-center text-[var(--pf-muted)]">Adventure not found</div>;

  const acts = activities[adventure.type] || activities.explore;
  const treatInfo = treats.find(t => t.type === adventure.treatReward.type);

  const handleComplete = () => {
    completeAdventure(adventure.id);
  };

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-2xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-[var(--pf-muted)] hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Explore
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-3xl">
              {typeEmojis[adventure.type] || '🗺️'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold">{adventure.title}</h1>
                {adventure.completed && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                {adventure.locked && <Lock className="w-5 h-5 text-zinc-500" />}
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-xs font-medium ${diffColors[adventure.difficulty]}`}>{adventure.difficulty}</span>
            </div>
          </div>

          <p className="text-[var(--pf-muted)] mb-6">{adventure.description}</p>

          {/* Info Cards */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="p-4 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
              <Clock className="w-5 h-5 text-[var(--pf-muted)] mx-auto mb-1" />
              <p className="text-sm font-medium">{adventure.duration}</p>
              <p className="text-[10px] text-[var(--pf-muted)]">Duration</p>
            </div>
            <div className="p-4 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
              <Zap className="w-5 h-5 text-[var(--pf-primary)] mx-auto mb-1" />
              <p className="text-sm font-medium">+{adventure.xpReward}</p>
              <p className="text-[10px] text-[var(--pf-muted)]">XP Reward</p>
            </div>
            <div className="p-4 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center">
              <Gift className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <p className="text-sm font-medium">{adventure.treatReward.count}x</p>
              <p className="text-[10px] text-[var(--pf-muted)]">{treatInfo?.name || 'Treat'}</p>
            </div>
          </div>

          {/* Activity List */}
          <div className="mb-8">
            <h3 className="font-semibold mb-4">Activities</h3>
            <div className="space-y-3">
              {acts.map((act, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-sm font-bold text-purple-400">{i + 1}</div>
                  <span className="text-sm">{act}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Pet & Action */}
          {!adventure.completed && !adventure.locked && (
            <div className="text-center">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2 }}
                className="text-5xl mb-4 inline-block">{petEmoji}</motion.div>
              <p className="text-sm text-[var(--pf-muted)] mb-4">{petName} is ready for this adventure!</p>
              <button onClick={handleComplete}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--pf-primary)] hover:bg-[var(--pf-primary)]/80 text-white font-semibold glow-paw transition-all">
                <Play className="w-4 h-4" /> Start Adventure
              </button>
            </div>
          )}

          {adventure.completed && (
            <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
              <h3 className="font-bold text-lg text-emerald-300">Adventure Complete!</h3>
              <p className="text-sm text-emerald-200/60 mt-1">+{adventure.xpReward} XP · +{adventure.treatReward.count} {treatInfo?.name}</p>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
