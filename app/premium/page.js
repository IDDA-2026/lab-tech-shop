"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const PREMIUM_STORAGE_KEY = "techcart-premium";

const initialForm = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvc: "",
  email: "",
};

export default function PremiumPage() {
  const [form, setForm] = useState(initialForm);
  const [premiumStatus, setPremiumStatus] = useState("checking");

  useEffect(() => {
    function syncPremiumStatus() {
      setPremiumStatus(
        localStorage.getItem(PREMIUM_STORAGE_KEY) === "true"
          ? "premium"
          : "standard",
      );
    }

    syncPremiumStatus();

    window.addEventListener("storage", syncPremiumStatus);
    window.addEventListener("techcart-premium-change", syncPremiumStatus);

    return () => {
      window.removeEventListener("storage", syncPremiumStatus);
      window.removeEventListener("techcart-premium-change", syncPremiumStatus);
    };
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function completePayment() {
    localStorage.setItem(PREMIUM_STORAGE_KEY, "true");
    setPremiumStatus("premium");
    window.dispatchEvent(new Event("techcart-premium-change"));
  }

  function handleSubmit(event) {
    event.preventDefault();
    completePayment();
  }

  function handlePaymentClick(event) {
    if (event.currentTarget.form?.checkValidity()) {
      completePayment();
    }
  }

  function restoreAds() {
    localStorage.removeItem(PREMIUM_STORAGE_KEY);
    setPremiumStatus("standard");
    window.dispatchEvent(new Event("techcart-premium-change"));
    setForm(initialForm);
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-12">
      <section className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          TechCart Premium
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Remove the ads
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          This mock checkout stores your premium status in this browser so the
          shop stays clean after refreshes and future visits.
        </p>
      </section>

      {premiumStatus === "premium" ? (
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-50 p-8 text-emerald-950 shadow-sm dark:border-emerald-400/30 dark:bg-emerald-950/40 dark:text-emerald-50">
          <p className="text-sm font-semibold uppercase tracking-widest">
            Payment complete
          </p>
          <h2 className="mt-3 text-3xl font-bold">Ads removed.</h2>
          <p className="mt-3 text-emerald-800 dark:text-emerald-100">
            Your premium flag is saved in localStorage. Refresh the shop and the
            top banner and corner ad will stay gone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
            >
              Back to the shop
            </Link>
            <button
              type="button"
              onClick={restoreAds}
              className="inline-flex rounded-full border border-emerald-700/30 px-5 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-300/40 dark:text-emerald-50 dark:hover:bg-emerald-900"
            >
              Restore ads
            </button>
          </div>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900"
        >
          <label className="grid gap-2 text-sm font-medium">
            Cardholder name
            <input
              name="cardholderName"
              value={form.cardholderName}
              onChange={updateField}
              required
              autoComplete="cc-name"
              className="rounded-lg border border-black/10 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Card number
            <input
              name="cardNumber"
              value={form.cardNumber}
              onChange={updateField}
              required
              inputMode="numeric"
              minLength={12}
              autoComplete="cc-number"
              placeholder="4242 4242 4242 4242"
              className="rounded-lg border border-black/10 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950"
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Expiry date
              <input
                name="expiryDate"
                value={form.expiryDate}
                onChange={updateField}
                required
                autoComplete="cc-exp"
                placeholder="MM/YY"
                className="rounded-lg border border-black/10 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950"
              />
            </label>

            <label className="grid gap-2 text-sm font-medium">
              CVC
              <input
                name="cvc"
                value={form.cvc}
                onChange={updateField}
                required
                inputMode="numeric"
                minLength={3}
                maxLength={4}
                autoComplete="cc-csc"
                className="rounded-lg border border-black/10 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950"
              />
            </label>
          </div>

          <label className="grid gap-2 text-sm font-medium">
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              required
              autoComplete="email"
              className="rounded-lg border border-black/10 bg-white px-3 py-2 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950"
            />
          </label>

          <button
            type="submit"
            onClick={handlePaymentClick}
            className="mt-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
          >
            Complete mock payment
          </button>
        </form>
      )}
    </main>
  );
}
