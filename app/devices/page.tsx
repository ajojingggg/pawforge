'use client';
import { motion } from 'framer-motion';
import NavBar from '@/components/NavBar';
import DeviceStatus from '@/components/DeviceStatus';
import { useStore } from '@/lib/store';
import { Watch, Smartphone, Camera, Wifi, Info } from 'lucide-react';

export default function DevicesPage() {
  const { devices } = useStore();
  const connectedCount = devices.filter(d => d.connected).length;

  return (
    <div className="min-h-screen lg:pl-20">
      <NavBar />
      <main className="max-w-4xl mx-auto px-6 py-8 pb-24 lg:pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Smart Devices</h1>
          <p className="text-[var(--pf-muted)] text-sm">Connect Xiaomi devices for automatic pet monitoring</p>
        </motion.div>

        <div className="flex items-center gap-2 mb-6 p-4 rounded-xl border border-[var(--pf-border)] bg-[var(--pf-surface)]">
          <Wifi className="w-5 h-5 text-[var(--pf-primary)]" />
          <span className="text-sm">{connectedCount}/{devices.length} devices connected</span>
        </div>

        <DeviceStatus />

        {/* Device Info */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="mt-8 p-6 rounded-2xl border border-purple-500/20 bg-purple-500/5">
          <h3 className="font-semibold mb-3 text-purple-300">📱 How Devices Help</h3>
          <ul className="text-sm text-[var(--pf-muted)] space-y-2">
            <li><strong>Mi Smart Band 9 Pro</strong> &rarr; Tracks your walks and playtime with your pet for bonus XP</li>
            <li><strong>Mi Pet Camera</strong> &rarr; AI mood detection when you&apos;re away, auto-feeding alerts</li>
            <li><strong>Mi Smart Feeder</strong> &rarr; Scheduled feeding, portion control, hunger tracking</li>
            <li><strong>Xiaomi 14 Ultra</strong> &rarr; MiMo VL analyzes pet behavior, suggests care tips</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
