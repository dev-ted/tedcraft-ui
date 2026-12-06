/** The TedCraft mark, drawn with theme tokens so it follows light and dark mode. */
export function TedCraftMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="3" y="2.5" width="18" height="6" rx="3" className="fill-foreground" />
      <rect x="9" y="9.5" width="6" height="12" rx="3" className="fill-brand" />
    </svg>
  );
}
