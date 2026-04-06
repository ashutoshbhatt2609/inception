import { motion } from 'framer-motion'

type FeatureModule = {
  id: string
  title: string
  route: string
  summary: string
  reward: string
  highlights: string[]
  apis: string[]
}

const loopStages = [
  {
    title: 'Trigger',
    body: 'Daily missions, issue prompts, and ward nudges kickstart user action.',
  },
  {
    title: 'Action',
    body: 'Users report issues, complete tasks, join drives, and participate in feed loops.',
  },
  {
    title: 'Reward',
    body: 'XP, streak multipliers, and badge progression are granted instantly per activity.',
  },
  {
    title: 'Progress',
    body: 'Dashboard and profile surfaces show personal and ward level impact trends.',
  },
  {
    title: 'Social',
    body: 'Likes, comments, drive check-ins, and leaderboard visibility reinforce behavior.',
  },
]

const modules: FeatureModule[] = [
  {
    id: 'auth',
    title: 'Auth and Onboarding',
    route: '/auth',
    summary: 'JWT session flow with register/login and ward-aware onboarding.',
    reward: 'Fast entry into daily loops',
    highlights: ['Login', 'Register', 'Ward setup'],
    apis: ['/api/auth/register', '/api/auth/login', '/api/me'],
  },
  {
    id: 'dashboard',
    title: 'Habit Dashboard',
    route: '/',
    summary: 'Daily completion, quick actions, and weekly impact metrics in one pulse view.',
    reward: 'Momentum tracking',
    highlights: ['Daily pulse', 'Quick actions', 'Impact summary'],
    apis: ['/api/dashboard'],
  },
  {
    id: 'missions',
    title: 'Missions and Learning',
    route: '/missions',
    summary: 'Personal/community missions and learning quizzes with XP burst feedback.',
    reward: 'XP and streak consistency',
    highlights: ['Mission tabs', 'Learning modules', 'XP bursts'],
    apis: ['/api/missions', '/api/missions/complete', '/api/learning', '/api/learning/complete'],
  },
  {
    id: 'reporting',
    title: 'Issue Reporting',
    route: '/report',
    summary: 'Photo + location issue tickets with AI or heuristic classification and status workflow.',
    reward: 'Issue XP and resolution XP',
    highlights: ['Image upload', 'Geo capture', 'Ticket timeline'],
    apis: ['/api/reports', '/api/reports/[id]/status'],
  },
  {
    id: 'community',
    title: 'Community Feed and Drives',
    route: '/community',
    summary: 'Neighborhood feed, likes/comments, drive creation, joining, and check-ins.',
    reward: 'Social reinforcement',
    highlights: ['Feed reactions', 'Drive RSVP', 'Drive check-in'],
    apis: [
      '/api/feed',
      '/api/feed/[id]/like',
      '/api/feed/[id]/comment',
      '/api/drives',
      '/api/drives/[id]/join',
      '/api/drives/[id]/checkin',
      '/api/leaderboard?scope=ward|friends',
    ],
  },
  {
    id: 'profile',
    title: 'Profile and Retention',
    route: '/profile',
    summary: 'Personal stats, invite-code sharing, and identity context for long-term retention.',
    reward: 'Identity and social growth',
    highlights: ['Invite code', 'Performance tab', 'Impact tab'],
    apis: ['/api/profile'],
  },
]

function routeHref(route: string) {
  if (route === '/') {
    return 'http://localhost:3000/'
  }

  return `http://localhost:3000${route}`
}

export default function FeatureMerge() {
  return (
    <section className="py-24 lg:py-32 bg-[var(--color-bg-warm)]" id="feature-suite">
      <div className="max-w-[1280px] mx-auto px-[clamp(1rem,4vw,3rem)]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[var(--color-primary)] bg-[var(--color-primary)]/15 px-4 py-1.5 rounded-full mb-4">
            Web Merge
          </span>
          <h2 className="font-[var(--font-heading)] text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight">
            Your landing UI + <em className="italic text-[var(--color-primary)]">full web feature stack</em>
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-[720px] mt-4 leading-relaxed">
            This section merges the complete execution layer from the cloned web app into your landing flow,
            while preserving your existing visual language and interaction tone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-10">
          {loopStages.map((stage, i) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="rounded-2xl border border-[var(--color-primary)]/10 bg-[var(--color-bg)] p-4"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-primary)]">{stage.title}</p>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">{stage.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {modules.map((module, i) => (
            <motion.article
              key={module.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="group rounded-3xl border border-[var(--color-primary)]/10 bg-[var(--color-bg)] p-6 relative overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[var(--color-primary)]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center rounded-full border border-[var(--color-primary)]/25 bg-[var(--color-primary)]/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-[var(--color-primary)]">
                    Route {module.route}
                  </span>
                  <h3 className="font-[var(--font-heading)] text-2xl font-semibold mt-3">{module.title}</h3>
                </div>
                <a
                  href={routeHref(module.route)}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/25 px-4 py-2 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all"
                >
                  Open live
                </a>
              </div>

              <p className="relative z-10 text-sm text-[var(--color-text-secondary)] leading-relaxed">{module.summary}</p>

              <div className="relative z-10 flex flex-wrap gap-2 mt-4">
                {module.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[var(--color-text-main)]"
                  >
                    {highlight}
                  </span>
                ))}
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-white/10">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-2">API surface</p>
                <div className="flex flex-wrap gap-2">
                  {module.apis.map((api) => (
                    <span
                      key={api}
                      className="rounded-lg bg-black/25 border border-white/10 px-2.5 py-1.5 text-[11px] text-[var(--color-primary-light)]"
                    >
                      {api}
                    </span>
                  ))}
                </div>
              </div>

              <p className="relative z-10 mt-4 text-xs text-[var(--color-accent-gold)]">Reward loop: {module.reward}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 rounded-3xl border border-[var(--color-primary)]/15 bg-[var(--color-bg)] p-6 lg:p-8"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Deployment layer</p>
          <h3 className="font-[var(--font-heading)] text-2xl font-semibold mt-2">PWA and offline readiness are included</h3>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
            The cloned web app includes a standalone manifest plus service worker caching for core routes:
            /, /missions, /report, /community, /profile, and /auth. This keeps the product usable even with
            unstable connectivity.
          </p>
        </motion.div>
      </div>
    </section>
  )
}