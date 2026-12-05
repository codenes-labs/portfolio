export function Wordmark({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      className={`font-display text-xl font-extrabold tracking-tight ${className}`}
    >
      {name}
      <span className="text-brand-dot" aria-hidden="true">
        .
      </span>
    </span>
  );
}
