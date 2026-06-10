'use client';

import { useState, useEffect } from 'react';

export default function PremiumPage() {
  const [formData, setFormData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    email: '',
  });

  const [isPaid, setIsPaid] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    setIsMounted(true);
    const premiumStatus = localStorage.getItem('isPremiumUser');
    if (premiumStatus === 'true') {
      setIsPaid(true);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const { cardholderName, cardNumber, expiryDate, cvc, email } = formData;
    if (!cardholderName || !cardNumber || !expiryDate || !cvc || !email) {
      setError('Please fill in all the payment fields.');
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 13) {
      setError('Please enter a valid card number.');
      return;
    }

    if (cvc.length < 3) {
      setError('Please enter a valid CVC.');
      return;
    }

    localStorage.setItem('isPremiumUser', 'true');
    setIsPaid(true);

    window.dispatchEvent(new Event('storage-update'));
  };

  const handleCancelPremium = () => {
    localStorage.removeItem('isPremiumUser');
    setIsPaid(false);
    window.dispatchEvent(new Event('storage-update'));
  };

  if (!isMounted) {
    return (
      <main className="mx-auto w-full max-w-md flex-1 px-6 py-12 flex items-center justify-center">
        <p className="text-zinc-500">Loading checkout options...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-md flex-1 px-6 py-12">
      <div className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        
        {isPaid ? (
          
          <div className="text-center py-6">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <span className="text-2xl text-green-600 dark:text-green-400">✓</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Payment Complete!</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              🎉 Thank you for upgrading. All ads have been successfully removed for good.
            </p>
            <button
              onClick={handleCancelPremium}
              className="mt-8 text-xs font-medium text-zinc-400 hover:text-zinc-600 underline transition-colors"
            >
              Restore ads (Reset testing flag)
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-bold tracking-tight">Upgrade to Premium</h1>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Support TechCart and instantly remove all distracting ads.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  name="cardholderName"
                  value={formData.cardholderName}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  maxLength="19"
                  className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700"
                  placeholder="4111 2222 3333 4444"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    maxLength="5"
                    className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                    CVC
                  </label>
                  <input
                    type="password"
                    name="cvc"
                    value={formData.cvc}
                    onChange={handleChange}
                    placeholder="123"
                    maxLength="4"
                    className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                Pay $9.99 & Block Ads
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}