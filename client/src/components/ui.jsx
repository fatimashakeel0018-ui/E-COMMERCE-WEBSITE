export const btn = {
  solid: 'inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm tracking-wide text-cream transition hover:bg-ink',
  peach: 'inline-flex items-center justify-center gap-2 rounded-full bg-peach px-6 py-3 text-sm tracking-wide text-ink transition hover:bg-[#ffc8b3]',
  ghost: 'inline-flex items-center justify-center gap-2 rounded-full border border-cream/50 px-6 py-3 text-sm tracking-wide text-cream transition hover:bg-cream hover:text-plum',
  line: 'inline-flex items-center justify-center gap-2 rounded-full border border-plum/20 px-6 py-3 text-sm tracking-wide text-plum transition hover:border-plum hover:bg-white',
}

export function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-plum/70">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-sm text-plum">{error}</span> : null}
    </label>
  )
}
