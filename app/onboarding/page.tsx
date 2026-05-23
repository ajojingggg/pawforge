'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, type PetSpecies } from '@/lib/store';
import { ChevronRight, Check, PawPrint } from 'lucide-react';

const species = [
  { id: 'cat' as PetSpecies, emoji: '🐱', name: 'Cat', desc: 'Independent & graceful. Bonus charm from grooming.', color: 'border-purple-500/30 bg-purple-500/5' },
  { id: 'dog' as PetSpecies, emoji: '🐶', name: 'Dog', desc: 'Loyal & playful. Bonus happiness from playtime.', color: 'border-amber-500/30 bg-amber-500/5' },
  { id: 'dragon' as PetSpecies, emoji: '🐲', name: 'Dragon', desc: 'Fierce & adventurous. Bonus XP from expeditions.', color: 'border-red-500/30 bg-red-500/5' },
  { id: 'phoenix' as PetSpecies, emoji: '🔥', name: 'Phoenix', desc: 'Rare & magical. Moderate bonus to all stats.', color: 'border-cyan-500/30 bg-cyan-500/5' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { setPet, connectDevice, devices } = useStore();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<PetSpecies>('cat');
  const [petName, setPetName] = useState('');

  const handleFinish = () => {
    setPet(selected, petName || 'Buddy');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 grid-pattern">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-lg">
        <div className="flex justify-center gap-2 mb-10">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-all ${i <= step ? 'bg-[var(--pf-primary)] w-6' : 'bg-[var(--pf-border)]'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="species" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="text-2xl font-bold text-center mb-2">Choose Your Companion</h2>
              <p className="text-[var(--pf-muted)] text-center mb-8">Each species has unique bonuses for different activities</p>
              <div className="grid grid-cols-2 gap-3">
                {species.map((s) => (
                  <button key={s.id} onClick={() => setSelected(s.id)}
                    className={`flex flex-col items-center gap-2 p-5 rounded-2xl border transition-all ${selected === s.id ? s.color : 'border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/30'}`}>
                    <span className="text-3xl">{s.emoji}</span>
                    <span className="font-semibold">{s.name}</span>
                    <span className="text-[10px] text-[var(--pf-muted)] text-center">{s.desc}</span>
                    {selected === s.id && <Check className="w-4 h-4 text-[var(--pf-primary)]" />}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <label className="text-sm text-[var(--pf-muted)] mb-1.5 block">Name your companion</label>
                <input type="text" value={petName} onChange={(e) => setPetName(e.target.value)} placeholder="e.g. Buddy, Luna, Spark..."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--pf-surface-2)] border border-[var(--pf-border)] text-white placeholder:text-zinc-600 focus:outline-none focus:border-[var(--pf-primary)]/50 transition-colors" />
              </div>
              <button onClick={() => setStep(1)} className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--pf-primary)] hover:bg-[var(--pf-primary)]/80 text-white font-semibold transition-all">
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="devices" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="text-2xl font-bold text-center mb-2">Smart Pet Gear</h2>
              <p className="text-[var(--pf-muted)] text-center mb-8">Connect Xiaomi devices for automatic pet monitoring</p>
              <div className="space-y-3">
                {[
                  { id: 'd2', name: 'Mi Smart Band 9 Pro', desc: 'Track your walks and playtime with your pet', icon: '⌚' },
                  { id: 'd3', name: 'Mi Pet Camera', desc: 'Monitor your pet when you\'re away, AI mood detection', icon: '📷' },
                  { id: 'd4', name: 'Mi Smart Feeder', desc: 'Automatic feeding schedule, portion control', icon: '🍽️' },
                ].map((d) => {
                  const connected = devices.find(s => s.id === d.id)?.connected;
                  return (
                    <button key={d.id} onClick={() => connectDevice(d.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${connected ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/30'}`}>
                      <span className="text-2xl">{d.icon}</span>
                      <div className="text-left flex-1">
                        <p className="font-medium">{d.name}</p>
                        <p className="text-xs text-[var(--pf-muted)]">{d.desc}</p>
                      </div>
                      {connected ? <Check className="w-5 h-5 text-emerald-400" /> : null}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-3 mt-8">
                <button onClick={() => setStep(0)} className="flex-1 px-4 py-3 rounded-xl border border-[var(--pf-border)] text-[var(--pf-muted)] font-medium hover:border-[var(--pf-primary)]/30 transition-all">Back</button>
                <button onClick={() => setStep(2)} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[var(--pf-primary)] text-white font-semibold hover:bg-[var(--pf-primary)]/80 transition-all">Continue <ChevronRight className="w-4 h-4" /></button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="ready" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <div className="text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 rounded-2xl bg-[var(--pf-primary)]/10 border border-[var(--pf-primary)]/20 flex items-center justify-center mx-auto mb-6 text-4xl">
                  {species.find(s => s.id === selected)?.emoji}
                </motion.div>
                <h2 className="text-2xl font-bold mb-2">Ready to Raise {petName || 'Buddy'}!</h2>
                <p className="text-[var(--pf-muted)] mb-8">
                  Your {species.find(s => s.id === selected)?.name} is excited to meet you.
                  Feed, play, and go on adventures together!
                </p>
                <button onClick={handleFinish}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[var(--pf-primary)] text-white font-semibold glow-paw transition-all hover:bg-[var(--pf-primary)]/80">
                  Start First Adventure <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
