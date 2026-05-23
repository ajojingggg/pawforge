'use client';
import { motion } from 'framer-motion';
import { Wifi, WifiOff, Battery, Check } from 'lucide-react';
import { useStore } from '@/lib/store';

const deviceIcons: Record<string, string> = {
  phone: '📱', band: '⌚', camera: '📷', feeder: '🍽️',
};

export default function DeviceStatus() {
  const { devices, connectDevice } = useStore();
  return (
    <div className="grid grid-cols-2 gap-3">
      {devices.map((d) => (
        <motion.div key={d.id} whileHover={{ scale: 1.02 }}
          className={`p-4 rounded-2xl border transition-all ${d.connected ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-[var(--pf-border)] bg-[var(--pf-surface)] hover:border-[var(--pf-primary)]/30'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xl">{deviceIcons[d.model] || '📱'}</span>
            {d.connected ? <Wifi className="w-4 h-4 text-emerald-400" /> : <WifiOff className="w-4 h-4 text-zinc-500" />}
          </div>
          <p className="text-sm font-medium truncate">{d.name}</p>
          {d.connected && d.battery != null && (
            <div className="flex items-center gap-1 mt-1.5">
              <Battery className="w-3 h-3 text-[var(--pf-muted)]" />
              <span className="text-xs text-[var(--pf-muted)]">{d.battery}%</span>
            </div>
          )}
          {!d.connected && (
            <button onClick={() => connectDevice(d.id)}
              className="mt-2 text-xs text-[var(--pf-primary)] hover:underline">Connect</button>
          )}
        </motion.div>
      ))}
    </div>
  );
}
