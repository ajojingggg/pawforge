'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import { useStore } from '@/lib/store';
import { ShoppingBag, Star, Gem, Crown } from 'lucide-react';

const shopItems = [
  { id: 's1', name: 'Premium Collar', desc: 'Exclusive golden collar', price: 1000, icon: '👑', type: 'accessory' },
  { id: 's2', name: 'Rainbow Ball', desc: 'Bouncing fun guaranteed', price: 300, icon: '🌈', type: 'toy' },
  { id: 's3', name: 'Star Treat Box', desc: '5x Star Dust treats', price: 500, icon: '⭐', type: 'treat' },
  { id: 's4', name: 'Pet Costume Set', desc: '3 themed outfits', price: 800, icon: '🎭', type: 'cosmetic' },
  { id: 's5', name: 'Adventure Pass', desc: 'Unlock bonus quest', price: 1500, icon: '🎟️', type: 'pass' },
  { id: 's6', name: 'Golden Food Bowl', desc: '+10% feeding effectiveness', price: 600, icon: '🏆', type: 'upgrade' },
];

export default function ShopPage() {
  const { xp } = useStore();

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Paw Shop</h1>
          <p className="text-[var(--pf-muted)] text-sm">Premium items and cosmetics for your companion</p>
        </motion.div>

        <div className="flex items-center gap-2 mb-6 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
          <Star className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-medium">Your XP: {xp}</span>
        </div>

        <div className="grid gap-4">
          {shopItems.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] flex items-center gap-4 hover:border-[var(--pf-primary)]/30 transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl">{item.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-xs text-[var(--pf-muted)]">{item.desc}</p>
              </div>
              <button disabled={xp < item.price}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${xp >= item.price ? 'bg-amber-500 text-white hover:bg-amber-500/80' : 'bg-zinc-700 text-zinc-400 cursor-not-allowed'}`}>
                {item.price} XP
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
