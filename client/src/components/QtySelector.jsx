export default function QtySelector({ value, onChange, max = 10 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-plum/15 bg-white">
      <button
        type="button"
        className="px-3 py-2 text-lg leading-none text-plum"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <span className="min-w-8 text-center text-sm">{value}</span>
      <button
        type="button"
        className="px-3 py-2 text-lg leading-none text-plum"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  )
}
