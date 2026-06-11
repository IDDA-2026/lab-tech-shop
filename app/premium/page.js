"use client";

import { useState, useEffect } from "react";

export default function PremiumPage() {
  const [isPremium, setIsPremium] = useState(false);
  const [formData, setFormData] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
    email: "",
  });

  useEffect(() => {
    setIsPremium(localStorage.getItem("isPremium") === "true");
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    localStorage.setItem("isPremium", "true");
    setIsPremium(true);
    window.location.reload();
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-2xl">

        <div className="mb-8 text-center">
          <span className="rounded-full bg-indigo-600/20 px-4 py-1 text-sm font-medium text-indigo-400">
            Premium
          </span>
          <h1 className="mt-4 text-4xl font-bold">Go Ad-Free Forever</h1>
          <p className="mt-3 text-zinc-400">
            Upgrade once and enjoy a clean shopping experience without annoying advertisements.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl">
          {isPremium ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <span className="text-6xl">🎉</span>
              <h2 className="text-2xl font-bold text-indigo-400">You are Premium!</h2>
              <p className="text-zinc-300">
                All ads have been permanently removed. Enjoy your clean experience.
              </p>
              <ul className="mt-2 space-y-1 text-sm text-zinc-400">
                <li>✓ All ads removed</li>
                <li>✓ Cleaner shopping experience</li>
                <li>✓ Faster browsing</li>
              </ul>
            </div>
          ) : (
            
            <>
              <div className="mb-6 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4">
                <h2 className="font-semibold text-indigo-400">Premium Benefits</h2>
                <ul className="mt-2 space-y-1 text-sm text-zinc-300">
                  <li>✓ Remove all ads permanently</li>
                  <li>✓ Cleaner shopping experience</li>
                  <li>✓ Faster browsing</li>
                </ul>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm text-zinc-300">Cardholder Name</label>
                  <input type="text" name="cardholderName" value={formData.cardholderName} onChange={handleChange} required className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none transition focus:border-indigo-500" />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-300">Card Number</label>
                  <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} required placeholder="1234 5678 9012 3456" className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none transition focus:border-indigo-500" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-zinc-300">Expiry Date</label>
                    <input type="text" name="expiryDate" value={formData.expiryDate} onChange={handleChange} placeholder="MM/YY" required className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none transition focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-zinc-300">CVC</label>
                    <input type="text" name="cvc" value={formData.cvc} onChange={handleChange} placeholder="123" required className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none transition focus:border-indigo-500" />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-300">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 outline-none transition focus:border-indigo-500" />
                </div>

                <button type="submit" className="w-full rounded-lg bg-indigo-600 py-3 font-semibold transition hover:bg-indigo-700">
                  Upgrade to Premium
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </main>
  );
}