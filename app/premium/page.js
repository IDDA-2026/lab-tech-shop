"use client";

import { useState } from "react";
import { setPremiumStatus } from "../lib/premium";

const initialForm = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
  email: "",
};

export default function PremiumPage() {
  const [form, setForm] = useState(initialForm);
  const [paid, setPaid] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setPremiumStatus("lifetime");
    setPaid(true);
  }

  if (paid) {
    return (
      <main className="mx-auto w-full max-w-lg flex-1 px-6 py-12">
        <div className="rounded-2xl border border-green-500/30 bg-green-50 p-8 text-center dark:bg-green-950/30">
          <p className="text-2xl font-bold text-green-800 dark:text-green-200">
            ✅ Payment complete, ads removed!
          </p>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Enjoy your ad-free TechCart experience.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-6 py-12">
      <section className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Go Premium</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Pay once (mock payment) and remove every ad from TechCart.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900"
      >
        <div>
          <label htmlFor="cardholderName" className="mb-1 block text-sm font-medium">
            Cardholder name
          </label>
          <input
            id="cardholderName"
            name="cardholderName"
            type="text"
            value={form.cardholderName}
            onChange={handleChange}
            className="w-full rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-zinc-800"
            autoComplete="cc-name"
          />
        </div>

        <div>
          <label htmlFor="cardNumber" className="mb-1 block text-sm font-medium">
            Card number
          </label>
          <input
            id="cardNumber"
            name="cardNumber"
            type="text"
            inputMode="numeric"
            value={form.cardNumber}
            onChange={handleChange}
            className="w-full rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-zinc-800"
            autoComplete="cc-number"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiry" className="mb-1 block text-sm font-medium">
              Expiry date
            </label>
            <input
              id="expiry"
              name="expiry"
              type="text"
              placeholder="MM/YY"
              value={form.expiry}
              onChange={handleChange}
              className="w-full rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-zinc-800"
              autoComplete="cc-exp"
            />
          </div>
          <div>
            <label htmlFor="cvc" className="mb-1 block text-sm font-medium">
              CVC
            </label>
            <input
              id="cvc"
              name="cvc"
              type="text"
              inputMode="numeric"
              value={form.cvc}
              onChange={handleChange}
              className="w-full rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-zinc-800"
              autoComplete="cc-csc"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-zinc-800"
            autoComplete="email"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          Pay now
        </button>
      </form>
    </main>
  );
}
