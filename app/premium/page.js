"use client";

import { useState } from "react";

export default function Page() {
  const [name, setName] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [email, setEmail] = useState("");
  const [paid, setPaid] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // mock payment: persist premium flag in localStorage
    localStorage.setItem("premium", "true");
    // notify other client listeners in same tab
    window.dispatchEvent(new Event("premiumChanged"));
    setPaid(true);
  }

  if (paid) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <h1 className="text-2xl font-bold">✅ Payment complete, ads removed!</h1>
        <p className="mt-4">Thanks for supporting the site. Refresh to confirm ads are gone.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Go Premium</h1>
      <p className="mt-2">Fill the mock payment form to remove ads.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="text-sm font-medium">Cardholder name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Card number</span>
          <input
            required
            minLength={12}
            value={card}
            onChange={(e) => setCard(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
            inputMode="numeric"
          />
        </label>

        <div className="grid grid-cols-3 gap-4">
          <label className="block">
            <span className="text-sm font-medium">Expiry</span>
            <input
              required
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              placeholder="MM/YY"
            />
          </label>
          <label className="block col-span-1">
            <span className="text-sm font-medium">CVC</span>
            <input
              required
              minLength={3}
              value={cvc}
              onChange={(e) => setCvc(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              inputMode="numeric"
            />
          </label>
          <label className="block col-span-1">
            <span className="text-sm font-medium">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
            />
          </label>
        </div>

        <button className="mt-2 rounded bg-blue-600 px-4 py-2 text-white" type="submit">
          Pay (mock)
        </button>
      </form>
    </main>
  );
}
