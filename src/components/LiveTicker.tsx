const items = [
  { company: 'Starbucks', text: '10% off any drink —', cost: '500 XP' },
  { company: 'Whole Foods', text: '$5 grocery voucher —', cost: '1000 XP' },
  { company: 'Lime Bikes', text: '2 free rides —', cost: '300 XP' },
  { company: 'AMC Theatres', text: 'Free movie ticket —', cost: '1500 XP' },
  { company: 'Sweetgreen', text: 'Free salad bowl —', cost: '1200 XP' },
  { company: 'City Metro', text: 'Free daily transit pass —', cost: '400 XP' },
]

export default function LiveTicker() {
  const doubled = [...items, ...items, ...items] // Triple to ensure smooth infinite scroll

  return (
    <div className="bg-[var(--color-bg-warm)] border-y border-[var(--color-primary)]/10 py-3.5 overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--color-bg-warm)] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--color-bg-warm)] to-transparent z-10 pointer-events-none" />

      <div className="flex gap-12 w-max animate-[ticker-scroll_40s_linear_infinite]">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-2 whitespace-nowrap text-sm text-[var(--color-text-secondary)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
            <strong className="text-[var(--color-text-main)] font-semibold">{item.company}</strong>
            <span className="opacity-80">{item.text}</span>
            <strong className="text-[var(--color-accent-gold)] font-semibold">{item.cost}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}

