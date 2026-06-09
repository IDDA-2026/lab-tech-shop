const PLANS = [
  { id: "monthly", label: "Monthly", price: "$4.99/mo" },
  { id: "lifetime", label: "Lifetime", price: "$29.99 once" },
];

export default function PlanPicker({ plan, onPlanChange }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">Choose your plan</legend>
      <div className="grid grid-cols-2 gap-3">
        {PLANS.map(({ id, label, price }) => (
          <label
            key={id}
            className={`cursor-pointer rounded-xl border p-4 text-center transition-colors ${
              plan === id
                ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40"
                : "border-black/15 dark:border-white/15"
            }`}
          >
            <input
              type="radio"
              name="plan"
              value={id}
              checked={plan === id}
              onChange={() => onPlanChange(id)}
              className="sr-only"
            />
            <span className="block font-semibold">{label}</span>
            <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">
              {price}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
