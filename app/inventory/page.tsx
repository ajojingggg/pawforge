'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import { useStore, type AccessoryRarity } from '@/lib/store';
import { Package, Hammer, Check, Lock } from 'lucide-react';

const rarityColors: Record<AccessoryRarity, string> = {
  common: 'border-zinc-500/30 text-zinc-300',
  uncommon: 'border-emerald-500/30 text-emerald-300',
  rare: 'border-blue-500/30 text-blue-300',
  epic: 'border-purple-500/30 text-purple-300',
  legendary: 'border-amber-500/30 text-amber-300',
};

const rarityBgs: Record<AccessoryRarity, string> = {
  common: 'bg-zinc-500/10',
  uncommon: 'bg-emerald-500/10',
  rare: 'bg-blue-500/10',
  epic: 'bg-purple-500/10',
  legendary: 'bg-amber-500/10',
};

export default function InventoryPage() {
  const { accessories, treats, craftAccessory, equipAccessory } = useStore();
  const [tab, setTab] = useState<'accessories' | 'treats'>('accessories');

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Inventory & Forge</h1>
          <p className="text-[var(--pf-muted)] text-sm">Manage treats and craft accessories for your companion.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setTab('accessories')} className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'accessories' ? 'bg-[var(--pf-primary)] text-white' : 'bg-[var(--pf-surface)] text-[var(--pf-muted)] border border-[var(--pf-border)]'}`}>
            <Package className="w-4 h-4 inline mr-2" />Accessories
          </button>
          <button onClick={() => setTab('treats')} className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'treats' ? 'bg-[var(--pf-primary)] text-white' : 'bg-[var(--pf-surface)] text-[var(--pf-muted)] border border-[var(--pf-border)]'}`}>
            <span className="mr-2">🍖</span>Treats
          </button>
        </div>

        {/* Accessories */}
        {tab === 'accessories' && (
          <div className="grid gap-4">
            {accessories.map((acc, i) => {
              const canCraft = acc.recipe.every(r => {
                const treat = treats.find(t => t.type === r.treat);
                return treat && treat.count >= r.count;
              });
              return (
                <motion.div key={acc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className={`p-5 rounded-2xl border ${rarityColors[acc.rarity]} bg-[var(--pf-surface)]`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl ${rarityBgs[acc.rarity]} flex items-center justify-center text-2xl`}>{acc.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{acc.name}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full border capitalize">{acc.rarity}</span>
                        {acc.crafted && <Check className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <p className="text-xs text-[var(--pf-muted)] capitalize mb-2">Slot: {acc.slot}</p>
                      <div className="flex gap-3 text-xs text-[var(--pf-muted)] mb-3">
                        {acc.stats.happiness && <span>+{acc.stats.happiness} 💕</span>}
                        {acc.stats.energy && <span>+{acc.stats.energy} ⚡</span>}
                        {acc.stats.charm && <span>+{acc.stats.charm} ✨</span>}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {acc.recipe.map((r, j) => {
                          const treat = treats.find(t => t.type === r.treat);
                          const has = treat?.count || 0;
                          return (
                            <span key={j} className={`text-xs px-2 py-1 rounded-lg border ${has >= r.count ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300' : 'border-red-500/30 bg-red-500/5 text-red-300'}`}>
                              {treat?.icon} {r.count}x {treat?.name} ({has})
                            </span>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {!acc.crafted && (
                        <button onClick={() => craftAccessory(acc.id)} disabled={!canCraft}
                          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center gap-1 ${canCraft ? 'bg-[var(--pf-primary)] text-white hover:bg-[var(--pf-primary)]/80' : 'bg-zinc-700 text-zinc-400 cursor-not-allowed'}`}>
                          <Hammer className="w-3 h-3" /> Craft
                        </button>
                      )}
                      {acc.crafted && (
                        <button onClick={() => equipAccessory(acc.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${acc.equipped ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-[var(--pf-surface-2)] text-[var(--pf-muted)] border border-[var(--pf-border)]'}`}>
                          {acc.equipped ? 'Equipped' : 'Equip'}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Treats */}
        {tab === 'treats' && (
          <div className="grid grid-cols-2 gap-3">
            {treats.map((t, i) => (
              <motion.div key={t.type} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
                <span className="text-3xl block mb-2">{t.icon}</span>
                <h3 className="font-medium">{t.name}</h3>
                <p className="text-2xl font-bold mt-1">x{t.count}</p>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
