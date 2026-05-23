'use client';
import { motion } from 'framer-motion';

export default function PetCard({ emoji, name, species, level }: { emoji: string; name: string; species: string; level: number }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="p-6 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] flex items-center gap-4">
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-3xl">
        {emoji}
      </motion.div>
      <div>
        <h3 className="text-lg font-bold">{name}</h3>
        <p className="text-sm text-[var(--pf-muted)] capitalize">{species}</p>
        <p className="text-xs text-[var(--pf-primary)] mt-1">Level {level}</p>
      </div>
    </motion.div>
  );
}
