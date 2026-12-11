import { Star } from 'lucide-react'

export default function Stars({ value }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-plum" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={14}
          className={index < Math.round(value) ? 'fill-peach text-peach' : 'text-plum/25'}
        />
      ))}
      <span className="ml-1 text-ink/70">{value.toFixed(1)}</span>
    </span>
  )
}
