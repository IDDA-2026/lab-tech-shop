'use client';

import { useState, useEffect } from 'react';

export default function PremiumPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form states
  const [plan, setPlan] = useState('lifetime'); // 'monthly' | 'lifetime'
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [email, setEmail] = useState('');

  // Validation errors
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setIsMounted(true);
    const premiumFlag = localStorage.getItem('isPremium') === 'true';
    setIsPremium(premiumFlag);
  }, []);

  // Sync state when changes occur on storage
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

  // Format Card Number (XXXX XXXX XXXX XXXX)
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardNumber(formatted);
    if (errors.cardNumber) {
      setErrors((prev) => ({ ...prev, cardNumber: null }));
    }
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    let formatted = value;
    if (value.length > 2) {
      formatted = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setExpiry(formatted);
    if (errors.expiry) {
      setErrors((prev) => ({ ...prev, expiry: null }));
    }
  };

  // Handle CVC (up to 4 digits)
  const handleCvcChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCvc(value);
    if (errors.cvc) {
      setErrors((prev) => ({ ...prev, cvc: null }));
    }
  };

  const handleNameChange = (e) => {
    setCardName(e.target.value);
    if (errors.cardName) {
      setErrors((prev) => ({ ...prev, cardName: null }));
    }
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!cardName.trim()) newErrors.cardName = 'Name is required';
    
    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (cleanCardNumber.length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    } else {
      const [m, y] = expiry.split('/').map(Number);
      if (m < 1 || m > 12) {
        newErrors.expiry = 'Invalid month';
      }
    }

    if (cvc.length < 3) {
      newErrors.cvc = 'CVC must be 3 or 4 digits';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate successful payment
    localStorage.setItem('isPremium', 'true');
    localStorage.setItem('premiumPlan', plan);
    window.dispatchEvent(new Event('premium-change'));
    setSuccess(true);
    setIsPremium(true);
  };

  const handleCancel = () => {
    localStorage.setItem('isPremium', 'false');
    localStorage.removeItem('premiumPlan');
    window.dispatchEvent(new Event('premium-change'));
    setSuccess(false);
    setIsPremium(false);
  };

  if (!isMounted) {
    // Return skeletal layout for first server render to prevent flash/mismatch
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 flex items-center justify-center">
        <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl animate-pulse h-[500px]" />
      </main>
    );
  }

  // Determine displayed plan name
  const storedPlan = typeof window !== 'undefined' ? localStorage.getItem('premiumPlan') || plan : plan;

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 flex flex-col items-center justify-center">
      {isPremium ? (
        <div className="w-full max-w-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-3xl">
            ✓
          </div>
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Payment complete, ads removed!
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Thank you for supporting TechCart. You are currently on the{' '}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400 capitalize">
              {storedPlan} Plan
            </span>
            .
          </p>

          <div className="mt-8 border-t border-zinc-100 dark:border-zinc-800 pt-6">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white text-left">
              Premium Benefits Active:
            </h3>
            <ul className="mt-3 space-y-2 text-left text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> No banner ads or floating popups
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> Faster page load times
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-500">✓</span> Priority customer support
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={() => (window.location.href = '/')}
              className="w-full rounded-full bg-zinc-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Back to Shop
            </button>
            <button
              onClick={handleCancel}
              className="text-xs text-zinc-500 hover:text-red-500 transition-colors underline"
            >
              Restore ads (cancel premium)
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Plan Info & Form */}
          <div className="lg:col-span-7 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Go Premium
              </h1>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Support our store and get rid of those annoying ads forever.
              </p>
            </div>

            {/* Plan Selector */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                onClick={() => setPlan('monthly')}
                className={`flex flex-col text-left p-4 rounded-2xl border transition-all ${
                  plan === 'monthly'
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 dark:border-indigo-500'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <span className="text-xs font-semibold text-zinc-500 uppercase">Monthly</span>
                <span className="text-lg font-bold text-zinc-900 dark:text-white mt-1">$4.99</span>
                <span className="text-xs text-zinc-500 mt-2">Billed monthly</span>
              </button>
              <button
                type="button"
                onClick={() => setPlan('lifetime')}
                className={`flex flex-col text-left p-4 rounded-2xl border transition-all ${
                  plan === 'lifetime'
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 dark:border-indigo-500'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="text-xs font-semibold text-zinc-500 uppercase">Lifetime</span>
                  <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950 px-2 py-0.5 rounded-full">
                    BEST VALUE
                  </span>
                </div>
                <span className="text-lg font-bold text-zinc-900 dark:text-white mt-1">$29.99</span>
                <span className="text-xs text-zinc-500 mt-2">Pay once, own forever</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="hello@example.com"
                  className={`w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={handleNameChange}
                  placeholder="John Doe"
                  className={`w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors ${
                    errors.cardName
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500'
                  }`}
                />
                {errors.cardName && (
                  <p className="mt-1 text-xs text-red-500">{errors.cardName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="0000 0000 0000 0000"
                  className={`w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors ${
                    errors.cardNumber
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500'
                  }`}
                />
                {errors.cardNumber && (
                  <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={handleExpiryChange}
                    placeholder="MM/YY"
                    className={`w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors ${
                      errors.expiry
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.expiry && (
                    <p className="mt-1 text-xs text-red-500">{errors.expiry}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1">
                    CVC
                  </label>
                  <input
                    type="text"
                    value={cvc}
                    onChange={handleCvcChange}
                    placeholder="123"
                    className={`w-full rounded-xl border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors ${
                      errors.cvc
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-zinc-200 dark:border-zinc-800 focus:border-indigo-500'
                    }`}
                  />
                  {errors.cvc && (
                    <p className="mt-1 text-xs text-red-500">{errors.cvc}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 cursor-pointer"
              >
                Pay ${plan === 'lifetime' ? '29.99' : '4.99'} & Go Ad-Free
              </button>
            </form>
          </div>

          {/* Interactive Card Preview */}
          <div className="lg:col-span-5 sticky top-24 flex flex-col gap-6 items-center">
            {/* Visual Card */}
            <div className="relative w-full max-w-sm aspect-[1.586/1] rounded-2xl p-6 text-white shadow-2xl overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 border border-white/10 flex flex-col justify-between">
              {/* Glassmorphic sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 pointer-events-none" />
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-pink-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

              {/* Card Top */}
              <div className="flex justify-between items-start z-10">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest opacity-60 font-semibold">Premium Pass</span>
                  <span className="text-sm font-black italic tracking-wider mt-0.5">⚡ TechCart</span>
                </div>
                {/* Chip Icon */}
                <div className="w-10 h-7 rounded bg-amber-400/80 border border-amber-500/30 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-x-0 top-1.5 border-t border-black/10" />
                  <div className="absolute inset-x-0 bottom-1.5 border-t border-black/10" />
                  <div className="absolute inset-y-0 left-3 border-l border-black/10" />
                  <div className="absolute inset-y-0 right-3 border-l border-black/10" />
                </div>
              </div>

              {/* Card Number */}
              <div className="text-lg sm:text-xl font-bold tracking-widest font-mono my-4 z-10 drop-shadow">
                {cardNumber || '•••• •••• •••• ••••'}
              </div>

              {/* Card Bottom */}
              <div className="flex justify-between items-end z-10">
                <div className="flex flex-col max-w-[65%]">
                  <span className="text-[10px] uppercase tracking-wider opacity-60">Cardholder</span>
                  <span className="text-xs sm:text-sm font-semibold tracking-wide truncate">
                    {cardName.toUpperCase() || 'YOUR NAME'}
                  </span>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase tracking-wider opacity-60">Expires</span>
                    <span className="text-xs sm:text-sm font-semibold tracking-wide font-mono">
                      {expiry || 'MM/YY'}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase tracking-wider opacity-60">CVC</span>
                    <span className="text-xs sm:text-sm font-semibold tracking-wide font-mono">
                      {cvc || '•••'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Benefits list */}
            <div className="w-full max-w-sm bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl p-5 text-sm text-zinc-600 dark:text-zinc-400 shadow-sm">
              <h4 className="font-bold text-zinc-900 dark:text-white mb-2">Why Go Premium?</h4>
              <p className="text-xs leading-relaxed mb-3">
                Ads consume data and distract from finding the best deals. Remove them for the cost of a cup of coffee.
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>✦ Secure checkout</span>
                <span>•</span>
                <span>✦ Instant activation</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
