import { create } from 'zustand';

export type PetSpecies = 'cat' | 'dog' | 'dragon' | 'phoenix';
export type AccessoryRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
export type TreatType = 'fish' | 'bone' | 'crystal_fruit' | 'star_dust' | 'moon_pearl';
export type AdventureType = 'explore' | 'hunt' | 'train' | 'play' | 'boss';
export type PetMood = 'ecstatic' | 'happy' | 'neutral' | 'sad' | 'sick';

interface Device {
  id: string;
  name: string;
  model: string;
  connected: boolean;
  battery?: number;
}

interface Treat {
  type: TreatType;
  name: string;
  icon: string;
  count: number;
}

interface Accessory {
  id: string;
  name: string;
  slot: 'head' | 'neck' | 'body' | 'tail' | 'paws' | 'special';
  rarity: AccessoryRarity;
  icon: string;
  stats: { happiness?: number; energy?: number; charm?: number };
  crafted: boolean;
  equipped: boolean;
  recipe: { treat: TreatType; count: number }[];
}

interface Adventure {
  id: string;
  title: string;
  description: string;
  type: AdventureType;
  difficulty: 'easy' | 'medium' | 'hard' | 'boss';
  xpReward: number;
  treatReward: { type: TreatType; count: number };
  duration: string;
  fun: number;
  completed: boolean;
  locked: boolean;
}

interface AppState {
  isAuthenticated: boolean;
  playerName: string;
  email: string;
  petName: string;
  petSpecies: PetSpecies;
  petEmoji: string;
  level: number;
  xp: number;
  streak: number;
  happiness: number;
  hunger: number;
  energy: number;
  cleanliness: number;
  totalAdventures: number;
  totalFun: number;
  totalMinutes: number;
  charm: number;
  devices: Device[];
  treats: Treat[];
  accessories: Accessory[];
  adventures: Adventure[];
  activeAdventure: string | null;
  setAuth: (name: string, email: string) => void;
  setPet: (species: PetSpecies, name: string) => void;
  addXP: (amount: number) => void;
  feedPet: (treatType: TreatType) => void;
  groomPet: () => void;
  playWithPet: () => void;
  connectDevice: (id: string) => void;
  completeAdventure: (id: string) => void;
  setActiveAdventure: (id: string | null) => void;
  craftAccessory: (id: string) => void;
  equipAccessory: (id: string) => void;
}

const speciesEmojis: Record<PetSpecies, string> = {
  cat: '🐱', dog: '🐶', dragon: '🐲', phoenix: '🔥',
};

const speciesNames: Record<PetSpecies, string> = {
  cat: 'Cat', dog: 'Dog', dragon: 'Dragon', phoenix: 'Phoenix',
};

const mockAdventures: Adventure[] = [
  { id: 'a1', title: 'Garden Stroll', description: 'A gentle walk through the enchanted garden. Collect butterflies and sniff flowers.', type: 'explore', difficulty: 'easy', xpReward: 60, treatReward: { type: 'fish', count: 3 }, duration: '10 min', fun: 30, completed: false, locked: false },
  { id: 'a2', title: 'Squirrel Chase', description: 'Quick paws needed! Chase the sneaky squirrels through the park.', type: 'hunt', difficulty: 'medium', xpReward: 120, treatReward: { type: 'bone', count: 2 }, duration: '15 min', fun: 50, completed: false, locked: false },
  { id: 'a3', title: 'Obstacle Course', description: 'Jump, weave, and tunnel through the agility challenge.', type: 'train', difficulty: 'medium', xpReward: 150, treatReward: { type: 'crystal_fruit', count: 1 }, duration: '20 min', fun: 60, completed: false, locked: false },
  { id: 'a4', title: 'Beach Playdate', description: 'Splash in the waves and dig in the sand with new friends.', type: 'play', difficulty: 'easy', xpReward: 80, treatReward: { type: 'fish', count: 2 }, duration: '25 min', fun: 70, completed: false, locked: false },
  { id: 'a5', title: 'Shadow Beast', description: 'The legendary Shadow Beast lurks in the dark forest. Only the bravest companions dare challenge it.', type: 'boss', difficulty: 'boss', xpReward: 500, treatReward: { type: 'moon_pearl', count: 1 }, duration: '45 min', fun: 150, completed: false, locked: true },
];

const mockAccessories: Accessory[] = [
  { id: 'ac1', name: 'Sparkle Collar', slot: 'neck', rarity: 'common', icon: '💎', stats: { charm: 5 }, crafted: false, equipped: false, recipe: [{ treat: 'fish', count: 5 }] },
  { id: 'ac2', name: 'Cozy Bed', slot: 'body', rarity: 'uncommon', icon: '🛏️', stats: { energy: 10 }, crafted: false, equipped: false, recipe: [{ treat: 'bone', count: 4 }] },
  { id: 'ac3', name: 'Crystal Crown', slot: 'head', rarity: 'rare', icon: '👑', stats: { happiness: 15, charm: 5 }, crafted: false, equipped: false, recipe: [{ treat: 'crystal_fruit', count: 3 }, { treat: 'star_dust', count: 2 }] },
  { id: 'ac4', name: 'Moonlight Cape', slot: 'body', rarity: 'legendary', icon: '🌙', stats: { happiness: 20, energy: 15, charm: 10 }, crafted: false, equipped: false, recipe: [{ treat: 'moon_pearl', count: 3 }, { treat: 'star_dust', count: 2 }] },
  { id: 'ac5', name: 'Star Wand', slot: 'special', rarity: 'epic', icon: '⭐', stats: { happiness: 15, charm: 15 }, crafted: false, equipped: false, recipe: [{ treat: 'star_dust', count: 3 }, { treat: 'moon_pearl', count: 1 }] },
];

export const useStore = create<AppState>((set) => ({
  isAuthenticated: false,
  playerName: '',
  email: '',
  petName: '',
  petSpecies: 'cat',
  petEmoji: '🐱',
  level: 1,
  xp: 0,
  streak: 3,
  happiness: 75,
  hunger: 60,
  energy: 80,
  cleanliness: 70,
  totalAdventures: 8,
  totalFun: 1200,
  totalMinutes: 240,
  charm: 15,
  devices: [
    { id: 'd1', name: 'Xiaomi 14 Ultra', model: 'phone', connected: true, battery: 82 },
    { id: 'd2', name: 'Mi Smart Band 9 Pro', model: 'band', connected: true, battery: 55 },
    { id: 'd3', name: 'Mi Pet Camera', model: 'camera', connected: false },
    { id: 'd4', name: 'Mi Smart Feeder', model: 'feeder', connected: false },
  ],
  treats: [
    { type: 'fish', name: 'Fresh Fish', icon: '🐟', count: 12 },
    { type: 'bone', name: 'Magic Bone', icon: '🦴', count: 6 },
    { type: 'crystal_fruit', name: 'Crystal Fruit', icon: '🍇', count: 2 },
    { type: 'star_dust', name: 'Star Dust', icon: '✨', count: 0 },
    { type: 'moon_pearl', name: 'Moon Pearl', icon: '🌙', count: 0 },
  ],
  accessories: mockAccessories,
  adventures: mockAdventures,
  activeAdventure: null,
  setAuth: (name, email) => set({ isAuthenticated: true, playerName: name, email }),
  setPet: (species, name) => set({ petSpecies: species, petName: name, petEmoji: speciesEmojis[species] }),
  addXP: (amount) => set((s) => {
    const newXP = s.xp + amount;
    return { xp: newXP, level: Math.floor(newXP / 500) + 1 };
  }),
  feedPet: (treatType) => set((s) => {
    const treat = s.treats.find(t => t.type === treatType);
    if (!treat || treat.count <= 0) return {};
    return {
      treats: s.treats.map(t => t.type === treatType ? { ...t, count: t.count - 1 } : t),
      hunger: Math.min(100, s.hunger + 20),
      happiness: Math.min(100, s.happiness + 5),
      xp: s.xp + 10,
      level: Math.floor((s.xp + 10) / 500) + 1,
    };
  }),
  groomPet: () => set((s) => ({
    cleanliness: Math.min(100, s.cleanliness + 25),
    happiness: Math.min(100, s.happiness + 10),
    xp: s.xp + 15,
    level: Math.floor((s.xp + 15) / 500) + 1,
  })),
  playWithPet: () => set((s) => ({
    happiness: Math.min(100, s.happiness + 15),
    energy: Math.max(0, s.energy - 10),
    xp: s.xp + 20,
    level: Math.floor((s.xp + 20) / 500) + 1,
  })),
  connectDevice: (id) => set((s) => ({
    devices: s.devices.map(d => d.id === id ? { ...d, connected: true } : d)
  })),
  completeAdventure: (id) => set((s) => {
    const adv = s.adventures.find(a => a.id === id);
    if (!adv || adv.completed) return {};
    const newTreats = s.treats.map(t =>
      t.type === adv.treatReward.type ? { ...t, count: t.count + adv.treatReward.count } : t
    );
    return {
      adventures: s.adventures.map(a => a.id === id ? { ...a, completed: true } : a),
      xp: s.xp + adv.xpReward,
      level: Math.floor((s.xp + adv.xpReward) / 500) + 1,
      totalFun: s.totalFun + adv.fun,
      totalMinutes: s.totalMinutes + parseInt(adv.duration),
      totalAdventures: s.totalAdventures + 1,
      treats: newTreats,
      energy: Math.max(0, s.energy - 15),
    };
  }),
  setActiveAdventure: (id) => set({ activeAdventure: id }),
  craftAccessory: (id) => set((s) => {
    const acc = s.accessories.find(a => a.id === id);
    if (!acc || acc.crafted) return {};
    const canCraft = acc.recipe.every(r => {
      const treat = s.treats.find(t => t.type === r.treat);
      return treat && treat.count >= r.count;
    });
    if (!canCraft) return {};
    const newTreats = s.treats.map(t => {
      const req = acc.recipe.find(r => r.treat === t.type);
      return req ? { ...t, count: t.count - req.count } : t;
    });
    return {
      accessories: s.accessories.map(a => a.id === id ? { ...a, crafted: true } : a),
      treats: newTreats,
    };
  }),
  equipAccessory: (id) => set((s) => ({
    accessories: s.accessories.map(a => a.id === id ? { ...a, equipped: !a.equipped } : a)
  })),
}));
