'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import AdventureCard from '@/components/AdventureCard';
import XPBar from '@/components/XPBar';
import { useStore } from '@/lib/store';
import { Map, Filter } from 'lucide-react';
import { useState } from 'react';

const filters = ['all', 'explore', 'hunt', 'train', 'play', 'boss'] as const;

export default function ExplorePage() {
  const { adventures, xp, level } = useStore();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filtered = activeFilter === 'all' ? adventures : adventures.filter(a => a.type === activeFilter);

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Adventure Board</h1>
          <p className="text-[var(--pf-muted)] text-sm">Explore the world with your companion. Each adventure earns XP and treats.</p>
        </motion.div>

        <div className="mb-6">
          <XPBar xp={xp} level={level} />
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {filters.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize whitespace-nowrap transition-all ${activeFilter === f ? 'bg-[var(--pf-primary)] text-white' : 'bg-[var(--pf-surface)] text-[var(--pf-muted)] border border-[var(--pf-border)] hover:border-[var(--pf-primary)]/30'}`}>
              {f}
            </button>
          ))}
        </div>

        {/* Adventure List */}
        <div className="space-y-3">
          {filtered.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <AdventureCard adventure={a} />
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
