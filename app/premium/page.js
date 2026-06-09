'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePremium } from '@/app/hooks/usePremium';

export default function Premium() {
  const { setPremium } = usePremium();
  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    email: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.cardNumber || !formData.expiry || !formData.cvc || !formData.email) {
      alert('Please fill in all fields');
      return;
    }

    // Simple card number validation (just check length for demo)
    if (formData.cardNumber.replace(/\s/g, '').length < 13) {
      alert('Please enter a valid card number');
      return;
    }

    // Simple email validation
    if (!formData.email.includes('@')) {
      alert('Please enter a valid email');
      return;
    }

    // Simulate payment processing
    setIsProcessing(true);
    setTimeout(() => {
      setPremium(true);
      setIsSubmitted(true);
      setIsProcessing(false);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
        <div className="rounded-2xl border-2 border-green-500 bg-green-50 p-8 text-center dark:border-green-400 dark:bg-green-950">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-green-700 dark:text-green-300">
            Payment Complete!
          </h1>
          <p className="mt-4 text-lg text-green-600 dark:text-green-400">
            Welcome to TechCart Premium. Enjoy your ad-free experience!
          </p>
          <p className="mt-2 text-sm text-green-600 dark:text-green-400">
            A confirmation has been sent to <strong>{formData.email}</strong>
          </p>
          <p className="mt-6 text-green-600 dark:text-green-400">
            The ads have been removed. You're all set!
          </p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <div className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-900">
        <h1 className="text-3xl font-bold tracking-tight">Go Premium</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Remove ads and enjoy a cleaner, faster TechCart experience.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Cardholder Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold">
              Cardholder Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="mt-2 w-full rounded-lg border border-black/10 px-4 py-2 dark:border-white/10 dark:bg-zinc-800"
              required
            />
          </div>

          {/* Card Number */}
          <div>
            <label htmlFor="cardNumber" className="block text-sm font-semibold">
              Card Number
            </label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              placeholder="1234 5678 9012 3456"
              className="mt-2 w-full rounded-lg border border-black/10 px-4 py-2 dark:border-white/10 dark:bg-zinc-800"
              required
            />
          </div>

          {/* Expiry and CVC */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="expiry" className="block text-sm font-semibold">
                Expiry Date
              </label>
              <input
                type="text"
                id="expiry"
                name="expiry"
                value={formData.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
                className="mt-2 w-full rounded-lg border border-black/10 px-4 py-2 dark:border-white/10 dark:bg-zinc-800"
                required
              />
            </div>
            <div>
              <label htmlFor="cvc" className="block text-sm font-semibold">
                CVC
              </label>
              <input
                type="text"
                id="cvc"
                name="cvc"
                value={formData.cvc}
                onChange={handleChange}
                placeholder="123"
                className="mt-2 w-full rounded-lg border border-black/10 px-4 py-2 dark:border-white/10 dark:bg-zinc-800"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg border border-black/10 px-4 py-2 dark:border-white/10 dark:bg-zinc-800"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="mt-8 w-full rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            {isProcessing ? 'Processing...' : 'Complete Payment'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
          This is a demo payment. No actual charge will be made.
        </p>
      </div>
    </main>
  );
}
