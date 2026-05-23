import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PawForge — Raise Your Companion, Craft Their World',
  description: 'Gamified pet care RPG. Feed, groom, and adventure with your virtual companion. Craft accessories, level up, and explore. Powered by MiMo AI.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
