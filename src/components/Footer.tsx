export default function Footer() {
  const linkGroups = [
    {
      title: 'Landing Sections',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Pillars', href: '#pillars' },
        { label: 'Web Stack Merge', href: '#feature-suite' },
        { label: 'Community', href: '#community' },
      ],
    },
    {
      title: 'Live Web Routes',
      links: [
        { label: 'Auth', href: 'http://localhost:3000/auth' },
        { label: 'Missions', href: 'http://localhost:3000/missions' },
        { label: 'Report', href: 'http://localhost:3000/report' },
        { label: 'Community', href: 'http://localhost:3000/community' },
      ],
    },
    {
      title: 'API Surface',
      links: [
        { label: '/api/dashboard', href: 'http://localhost:3000/api/dashboard' },
        { label: '/api/missions', href: 'http://localhost:3000/api/missions' },
        { label: '/api/reports', href: 'http://localhost:3000/api/reports' },
        { label: '/api/profile', href: 'http://localhost:3000/api/profile' },
      ],
    },
  ]

  return (
    <footer className="bg-[var(--color-bg-darker)] text-white/60 py-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-16">
          <div>
            <a href="#" className="flex items-center gap-2 text-[var(--color-primary-lighter)] mb-4">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M14 4C14 4 8 10 8 16C8 19.3137 10.6863 22 14 22C17.3137 22 20 19.3137 20 16C20 10 14 4 14 4Z" fill="currentColor" opacity="0.3"/>
                <circle cx="14" cy="15" r="2.5" fill="currentColor"/>
              </svg>
              <span className="text-[0.65rem] font-bold tracking-[0.15em] leading-tight">CIVIC<br/>PULSE</span>
            </a>
            <p className="text-sm leading-relaxed max-w-[280px]">Turning civic action into a community game everyone wins.</p>
          </div>

          {linkGroups.map(g => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold text-white/85 mb-5 tracking-wide">{g.title}</h4>
              {g.links.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="block text-sm text-white/45 py-1 hover:text-[var(--color-primary-lighter)] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/8 gap-4">
          <p className="text-xs text-white/35">&copy; 2026 CivicPulse. Built with 💚 for cities that care.</p>
          <div className="flex gap-3">
            {['𝕏', 'GH', 'DC'].map(s => (
              <a key={s} href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-white/50 hover:bg-[var(--color-primary)] hover:text-white transition-all">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
