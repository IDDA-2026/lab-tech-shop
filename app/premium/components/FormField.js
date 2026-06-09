export default function FormField({
  id,
  label,
  error,
  className = "",
  ...inputProps
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="w-full rounded-lg border border-black/15 px-3 py-2 dark:border-white/15 dark:bg-zinc-800"
        {...inputProps}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
