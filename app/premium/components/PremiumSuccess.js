import PremiumShell from "./PremiumShell";

const PLAN_LABELS = {
  monthly: "Monthly",
  lifetime: "Lifetime",
};

export default function PremiumSuccess({ plan, onRestoreAds }) {
  return (
    <PremiumShell>
      <div className="rounded-2xl border border-green-500/30 bg-green-50 p-8 text-center dark:bg-green-950/30">
        <p className="text-2xl font-bold text-green-800 dark:text-green-200">
          ✅ Payment complete, ads removed!
        </p>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          You are on the{" "}
          <span className="font-semibold">{PLAN_LABELS[plan]}</span> plan. Enjoy
          your ad-free TechCart experience.
        </p>
        <button
          type="button"
          onClick={onRestoreAds}
          className="mt-6 rounded-full border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Restore ads
        </button>
      </div>
    </PremiumShell>
  );
}
