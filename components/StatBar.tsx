'use client';
import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

interface StatBarProps {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

export default function StatBar({ label, value, icon: Icon, color, bgColor }: StatBarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-9 h-9 rounded-xl ${bgColor} flex items-center justify-center`}>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-[var(--pf-muted)]">{label}</span>
          <span className={color}>{value}%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--pf-surface-2)] overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.6 }}
            className={`h-full rounded-full ${value > 60 ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : value > 30 ? 'bg-gradient-to-r from-amber-500 to-amber-400' : 'bg-gradient-to-r from-red-500 to-red-400'}`} />
        </div>
      </div>
    </div>
  );
}
