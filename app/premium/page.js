"use client";

import { useState } from "react";
import {
  PREMIUM_CHANGE_EVENT,
  PREMIUM_STORAGE_KEY,
} from "../lib/premium";

const initialForm = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvc: "",
  email: "",
};

export default function PremiumPage() {
  const [form, setForm] = useState(initialForm);
  const [isComplete, setIsComplete] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const digitsOnlyCardNumber = form.cardNumber.replace(/\D/g, "");
    if (digitsOnlyCardNumber.length < 12) {
      setError("Enter a valid mock card number before completing payment.");
      return;
    }

    localStorage.setItem(PREMIUM_STORAGE_KEY, "true");
    window.dispatchEvent(new Event(PREMIUM_CHANGE_EVENT));
    setIsComplete(true);
    setError("");
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
      <section className="mx-auto max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          TechCart Premium
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Remove every ad
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Complete this mock payment and TechCart will remember your premium
          status in this browser.
        </p>

        {isComplete ? (
          <div className="mt-10 rounded-lg border border-emerald-500/30 bg-emerald-50 p-6 text-emerald-950 shadow-sm dark:bg-emerald-950 dark:text-emerald-50">
            <h2 className="text-2xl font-bold">
              Payment complete, ads removed!
            </h2>
            <p className="mt-2 text-sm">
              Your premium flag is saved in this browser, so the ads will stay
              gone after you refresh or come back later.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 rounded-lg border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900"
          >
            <div>
              <label
                htmlFor="cardholderName"
                className="block text-sm font-semibold"
              >
                Cardholder name
              </label>
              <input
                id="cardholderName"
                name="cardholderName"
                value={form.cardholderName}
                onChange={handleChange}
                required
                autoComplete="cc-name"
                className="mt-2 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-black"
              />
            </div>

            <div>
              <label
                htmlFor="cardNumber"
                className="block text-sm font-semibold"
              >
                Card number
              </label>
              <input
                id="cardNumber"
                name="cardNumber"
                value={form.cardNumber}
                onChange={handleChange}
                required
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
                className="mt-2 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-black"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="expiryDate"
                  className="block text-sm font-semibold"
                >
                  Expiry date
                </label>
                <input
                  id="expiryDate"
                  name="expiryDate"
                  value={form.expiryDate}
                  onChange={handleChange}
                  required
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  className="mt-2 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-black"
                />
              </div>

              <div>
                <label htmlFor="cvc" className="block text-sm font-semibold">
                  CVC
                </label>
                <input
                  id="cvc"
                  name="cvc"
                  value={form.cvc}
                  onChange={handleChange}
                  required
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  className="mt-2 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-black"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="mt-2 w-full rounded-md border border-black/15 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/15 dark:bg-black"
              />
            </div>

            {error ? (
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-md bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
            >
              Complete mock payment
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
