import FormField from "./FormField";
import PlanPicker from "./PlanPicker";
import PremiumHeader from "./PremiumHeader";
import PremiumShell from "./PremiumShell";

export default function PaymentForm({
  form,
  plan,
  errors,
  onChange,
  onPlanChange,
  onSubmit,
}) {
  return (
    <PremiumShell>
      <PremiumHeader />

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900"
      >
        <PlanPicker plan={plan} onPlanChange={onPlanChange} />

        <FormField
          id="cardholderName"
          label="Cardholder name"
          type="text"
          value={form.cardholderName}
          onChange={onChange}
          error={errors.cardholderName}
          autoComplete="cc-name"
        />

        <FormField
          id="cardNumber"
          label="Card number"
          type="text"
          inputMode="numeric"
          value={form.cardNumber}
          onChange={onChange}
          error={errors.cardNumber}
          autoComplete="cc-number"
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            id="expiry"
            label="Expiry date"
            type="text"
            placeholder="MM/YY"
            value={form.expiry}
            onChange={onChange}
            error={errors.expiry}
            autoComplete="cc-exp"
          />
          <FormField
            id="cvc"
            label="CVC"
            type="text"
            inputMode="numeric"
            value={form.cvc}
            onChange={onChange}
            error={errors.cvc}
            autoComplete="cc-csc"
          />
        </div>

        <FormField
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={onChange}
          error={errors.email}
          autoComplete="email"
        />

        <button
          type="submit"
          className="w-full rounded-full bg-indigo-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          Pay now
        </button>
      </form>
    </PremiumShell>
  );
}
