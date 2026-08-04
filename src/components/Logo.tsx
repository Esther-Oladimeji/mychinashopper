/**
 * Wordmark. Swap this for a real logo file when you have one — everything
 * that shows the brand name goes through this component.
 */
export default function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const base = variant === "light" ? "text-white" : "text-ink";

  return (
    <span
      className={`font-display text-2xl leading-none tracking-tight ${base}`}
    >
      My<span className="text-brand">China</span>Shopper
      <span className="text-brand">.</span>
    </span>
  );
}
