export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-amber bg-amber-bg px-2 py-0.5 align-middle font-mono text-[11px] uppercase leading-4 tracking-wider text-amber-ink">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber" />
      {children}
    </span>
  )
}
