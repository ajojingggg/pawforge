'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import StatBar from '@/components/StatBar';
import { useStore, type TreatType } from '@/lib/store';
import { Heart, Utensils, Sparkles, Gamepad2, Bath, Moon } from 'lucide-react';

const careActions = [
  { id: 'feed', label: 'Feed', icon: Utensils, color: 'text-amber-400', bg: 'bg-amber-500/10', desc: 'Give your pet a tasty treat' },
  { id: 'groom', label: 'Groom', icon: Bath, color: 'text-cyan-400', bg: 'bg-cyan-500/10', desc: 'Brush and clean your companion' },
  { id: 'play', label: 'Play', icon: Gamepad2, color: 'text-pink-400', bg: 'bg-pink-500/10', desc: 'Play fetch, tug-of-war, or hide & seek' },
  { id: 'rest', label: 'Rest', icon: Moon, color: 'text-indigo-400', bg: 'bg-indigo-500/10', desc: 'Let your pet take a cozy nap' },
];

export default function CarePage() {
  const { petName, petEmoji, happiness, hunger, energy, cleanliness, treats, feedPet, groomPet, playWithPet } = useStore();
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleFeed = (treatType: TreatType) => {
    const treat = treats.find(t => t.type === treatType);
    if (!treat || treat.count <= 0) {
      setFeedback('No treats left! Go on adventures to earn more.');
      return;
    }
    feedPet(treatType);
    setFeedback(`${petName} loved the ${treat.name}! 🎉`);
    setTimeout(() => setFeedback(null), 2000);
  };

  const handleGroom = () => {
    groomPet();
    setFeedback(`${petName} is sparkling clean! ✨`);
    setTimeout(() => setFeedback(null), 2000);
  };

  const handlePlay = () => {
    playWithPet();
    setFeedback(`${petName} had so much fun playing! 🎾`);
    setTimeout(() => setFeedback(null), 2000);
  };

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Care Center</h1>
          <p className="text-[var(--pf-muted)] text-sm">Feed, groom, and play with {petName}</p>
        </motion.div>

        {/* Pet + Mood */}
        <motion.div className="p-6 rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-surface)] text-center mb-8">
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 3 }} className="text-6xl mb-3 inline-block">
            {petEmoji}
          </motion.div>
          <h2 className="text-lg font-bold">{petName}</h2>
          {feedback && (
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-emerald-400 mt-2">{feedback}</motion.p>
          )}
        </motion.div>

        {/* Stats */}
        <div className="space-y-4 mb-8">
          <StatBar label="Happiness" value={happiness} icon={Heart} color="text-pink-400" bgColor="bg-pink-500/10" />
          <StatBar label="Hunger" value={hunger} icon={Utensils} color="text-amber-400" bgColor="bg-amber-500/10" />
          <StatBar label="Energy" value={energy} icon={Sparkles} color="text-cyan-400" bgColor="bg-cyan-500/10" />
          <StatBar label="Cleanliness" value={cleanliness} icon={Bath} color="text-emerald-400" bgColor="bg-emerald-500/10" />
        </div>

        {/* Care Actions */}
        <h3 className="font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {careActions.map((a) => (
            <button key={a.id} onClick={() => setSelectedAction(a.id === selectedAction ? null : a.id)}
              className={`p-5 rounded-2xl border transition-all text-left ${selectedAction === a.id ? 'border-[var(--pf-primary)]/40 bg-[var(--pf-primary)]/5' : 'border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/20'}`}>
              <a.icon className={`w-6 h-6 ${a.color} mb-2`} />
              <p className="font-medium">{a.label}</p>
              <p className="text-xs text-[var(--pf-muted)] mt-1">{a.desc}</p>
            </button>
          ))}
        </div>

        {/* Feed Sub-menu */}
        {selectedAction === 'feed' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 mb-6">
            <h4 className="font-medium mb-3 text-amber-300">Choose a Treat</h4>
            <div className="grid grid-cols-2 gap-2">
              {treats.map((t) => (
                <button key={t.type} onClick={() => handleFeed(t.type)} disabled={t.count <= 0}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${t.count > 0 ? 'border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10' : 'border-[var(--pf-border)] bg-[var(--pf-surface)] opacity-40'}`}>
                  <span className="text-xl">{t.icon}</span>
                  <div className="text-left">
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-[10px] text-[var(--pf-muted)]">x{t.count}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Groom Action */}
        {selectedAction === 'groom' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 mb-6 text-center">
            <Bath className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
            <p className="text-sm text-cyan-200/80 mb-4">Give {petName} a nice grooming session</p>
            <button onClick={handleGroom} className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-500/80 text-white font-medium transition-all">
              Start Grooming
            </button>
          </motion.div>
        )}

        {/* Play Action */}
        {selectedAction === 'play' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl border border-pink-500/20 bg-pink-500/5 mb-6 text-center">
            <Gamepad2 className="w-8 h-8 text-pink-400 mx-auto mb-3" />
            <p className="text-sm text-pink-200/80 mb-4">Play with {petName} — costs 10 energy</p>
            <button onClick={handlePlay} disabled={energy < 10}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all ${energy >= 10 ? 'bg-pink-500 hover:bg-pink-500/80 text-white' : 'bg-zinc-700 text-zinc-400 cursor-not-allowed'}`}>
              Start Playing
            </button>
          </motion.div>
        )}

        {/* Rest Action */}
        {selectedAction === 'rest' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 mb-6 text-center">
            <Moon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
            <p className="text-sm text-indigo-200/80">Let {petName} rest for a while. Energy recovers over time.</p>
            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 3 }} className="text-4xl mt-4">
              💤
            </motion.div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
