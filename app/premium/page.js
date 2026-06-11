'use client';

import { useState } from 'react';

export default function PremiumPage() {
  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    email: '',
    plan: 'monthly',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.cardNumber.length < 16) {
      setError('Card number must be at least 16 digits.');
      return;
    }
    setError('');
    localStorage.setItem('premium', 'true');
    localStorage.setItem('premium-plan', formData.plan);
    window.dispatchEvent(new Event('premium-updated'));
    setIsSubmitted(true);
  };

  const handleRestoreAds = () => {
    localStorage.removeItem('premium');
    localStorage.removeItem('premium-plan');
    window.dispatchEvent(new Event('premium-updated'));
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <main className="mx-auto max-w-xl px-6 py-12 text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">✅ Payment complete, ads removed!</h1>
        <p className="text-lg mb-8">Thank you for subscribing to the {formData.plan} plan. You can now enjoy a clean, ad-free experience.</p>
        <button
          onClick={handleRestoreAds}
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-500"
        >
          Restore ads (Cancel Premium)
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="mb-6 text-3xl font-black">Go Premium</h1>
      <p className="mb-8 text-gray-600">Pay once to remove all ads forever (mock payment).</p>
      
      {error && <div className="mb-4 text-red-600 font-semibold">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Plan</label>
          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 p-2"
          >
            <option value="monthly">Monthly ($4.99)</option>
            <option value="lifetime">Lifetime ($49.99)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Cardholder Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 p-2 text-black dark:text-white dark:bg-zinc-800"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Card Number</label>
          <input
            type="text"
            name="cardNumber"
            required
            maxLength="16"
            value={formData.cardNumber}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 p-2 text-black dark:text-white dark:bg-zinc-800"
          />
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Expiry Date</label>
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              required
              value={formData.expiry}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 p-2 text-black dark:text-white dark:bg-zinc-800"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">CVC</label>
            <input
              type="text"
              name="cvc"
              required
              maxLength="3"
              value={formData.cvc}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 p-2 text-black dark:text-white dark:bg-zinc-800"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 p-2 text-black dark:text-white dark:bg-zinc-800"
          />
        </div>
        <button
          type="submit"
          className="mt-4 w-full rounded-md bg-indigo-600 p-3 text-white font-bold hover:bg-indigo-500 transition-colors"
        >
          Pay & Remove Ads
        </button>
      </form>
    </main>
  );
}
