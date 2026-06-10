'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const premiumFlag = localStorage.getItem('isPremium') === 'true';
    setIsPremium(premiumFlag);
  }, []);

  useEffect(() => {
    const checkPremium = () => {
      setIsPremium(localStorage.getItem('isPremium') === 'true');
    };
    window.addEventListener('premium-change', checkPremium);
    window.addEventListener('storage', checkPremium);
    return () => {
      window.removeEventListener('premium-change', checkPremium);
      window.removeEventListener('storage', checkPremium);
    };
  }, []);

  const isHomeActive = pathname === '/';
  const isPremiumActive = pathname === '/premium';

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur dark:border-white/5 dark:bg-black/70">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className={`text-lg font-bold tracking-tight transition-colors ${
              isHomeActive
                ? 'text-zinc-900 dark:text-white'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            ⚡ TechCart
          </Link>

          {isMounted && isPremium && (
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Premium
            </span>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/premium"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
              isMounted && isPremium
                ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm border border-emerald-600'
                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm border border-indigo-600'
            } ${
              isPremiumActive
                ? 'ring-2 ring-indigo-500/30 dark:ring-indigo-400/30'
                : ''
            }`}
          >
            {isMounted && isPremium ? 'Premium ✓' : 'Go Premium'}
          </Link>
        </div>
      </nav>
    </header>
  );
}
