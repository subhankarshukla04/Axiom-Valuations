export function SectionHead({ n, label, id, title, intro }: { n: string; label: string; id: string; title: string; intro?: string }) {
  return (
    <header className="mb-10 max-w-2xl">
      <p className="eyebrow mb-4">
        <span className="num text-muted">{n}</span>
        <span aria-hidden className="eyebrow-rule" />
        {label}
      </p>
      <h2 id={id} className="h2">{title}</h2>
      {intro && <p className="mt-4 max-w-prose leading-relaxed text-muted">{intro}</p>}
    </header>
  )
}
