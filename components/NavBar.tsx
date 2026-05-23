'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Map, Heart, BarChart3, Trophy, Package, Watch } from 'lucide-react';

const links = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/explore', label: 'Explore', icon: Map },
  { href: '/care', label: 'Care', icon: Heart },
  { href: '/inventory', label: 'Gear', icon: Package },
  { href: '/leaderboard', label: 'Rank', icon: Trophy },
  { href: '/progress', label: 'Stats', icon: BarChart3 },
  { href: '/devices', label: 'Devices', icon: Watch },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 lg:top-0 lg:bottom-auto lg:h-screen lg:w-20 z-50 glass lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-2">
      <div className="flex lg:flex-col items-center justify-around lg:justify-center lg:gap-3 h-16 lg:h-auto px-2 w-full">
        {links.map((l) => {
          const active = pathname === l.href || pathname.startsWith(l.href + '/');
          return (
            <Link key={l.href} href={l.href} className="relative flex flex-col items-center gap-0.5 p-2 rounded-xl transition-all hover:bg-[var(--pf-primary)]/10">
              {active && <motion.div layoutId="nav" className="absolute inset-0 rounded-xl bg-[var(--pf-primary)]/10 border border-[var(--pf-primary)]/20" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <l.icon className={`w-5 h-5 relative z-10 ${active ? 'text-[var(--pf-primary)]' : 'text-[var(--pf-muted)]'}`} />
              <span className={`text-[10px] relative z-10 ${active ? 'text-[var(--pf-primary)] font-medium' : 'text-[var(--pf-muted)]'}`}>{l.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
