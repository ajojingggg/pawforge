'use client';
import { Heart } from 'lucide-react';

export default function HappinessBadge({ happiness }: { happiness: number }) {
  const color = happiness >= 80 ? 'text-pink-400 bg-pink-500/10 border-pink-500/20' :
    happiness >= 50 ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
    'text-red-400 bg-red-500/10 border-red-500/20';
  const label = happiness >= 80 ? 'Ecstatic' : happiness >= 60 ? 'Happy' : happiness >= 40 ? 'Okay' : 'Needs Love';

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${color}`}>
      <Heart className="w-3.5 h-3.5" />
      {label} ({happiness}%)
    </div>
  );
}
