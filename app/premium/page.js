"use client";

import { useState } from "react";
import PaymentForm from "./components/PaymentForm";
import PremiumSuccess from "./components/PremiumSuccess";
import { clearPremiumStatus, setPremiumStatus } from "../lib/premium";
import { usePremiumStatus } from "../lib/usePremiumStatus";
import {
  initialPaymentForm,
  validatePaymentForm,
} from "../lib/validatePaymentForm";

export default function PremiumPage() {
  const premiumStatus = usePremiumStatus();
  const [form, setForm] = useState(initialPaymentForm);
  const [plan, setPlan] = useState("lifetime");
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validatePaymentForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setPremiumStatus(plan);
    setErrors({});
  }

  function handleRestoreAds() {
    clearPremiumStatus();
    setForm(initialPaymentForm);
    setPlan("lifetime");
    setErrors({});
  }

  if (premiumStatus) {
    return (
      <PremiumSuccess plan={premiumStatus.plan} onRestoreAds={handleRestoreAds} />
    );
  }

  return (
    <PaymentForm
      form={form}
      plan={plan}
      errors={errors}
      onChange={handleChange}
      onPlanChange={setPlan}
      onSubmit={handleSubmit}
    />
  );
}
