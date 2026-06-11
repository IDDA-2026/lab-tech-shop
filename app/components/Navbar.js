'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [isPremium, setIsPremium] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkPremium = () => {
      setIsPremium(localStorage.getItem('premium') === 'true');
    };
    checkPremium();
    window.addEventListener('storage', checkPremium);
    window.addEventListener('premium-updated', checkPremium);
    
    return () => {
      window.removeEventListener('storage', checkPremium);
      window.removeEventListener('premium-updated', checkPremium);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/70">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight flex items-center gap-2">
          ⚡ TechCart
          {mounted && isPremium && (
            <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">
              Premium ✓
            </span>
          )}
        </Link>
        <Link
          href="/premium"
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            pathname === '/premium'
              ? 'bg-indigo-800 text-white dark:bg-indigo-900'
              : 'bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-indigo-700 dark:hover:bg-indigo-600'
          }`}
        >
          Go Premium
        </Link>
      </nav>
    </header>
  );
}
