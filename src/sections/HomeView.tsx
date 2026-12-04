import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { COURSE_ORDER, NAV_ITEMS, PACING_ROUTES } from '../data/navigation'
import { HERMES_LATEST_DATE, HERMES_LATEST_VERSION, RESEARCH_DATE } from '../data/sources'
import { Cite } from '../components/ui'
import type { GuideProgressState, PacingMode, SectionId } from '../types'

interface HomeViewProps {
  state: GuideProgressState
  onNavigate: (section: SectionId) => void
  onJumpHash: (hash: string) => void
  onSelectPacing: (mode: PacingMode) => void
  onDismissResume: () => void
}

export function HomeView({
  state,
  onNavigate,
  onJumpHash,
  onSelectPacing,
  onDismissResume,
}: HomeViewProps) {
  const showResume =
    !state.dismissedResumeBanner &&
    state.lastVisitedAt !== null &&
    state.lastRoute !== '#/home'

  const completedCount = COURSE_ORDER.filter((id) => state.completedSections[id]).length

  const startRoute = (mode: PacingMode) => {
    onSelectPacing(mode)
    onNavigate('start')
  }

  return (
    <div className="space-y-10">
      {/* "Where was I?" progress recovery banner */}
      {showResume && (
        <div
          className="rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 no-print"
          style={{
            backgroundColor: 'var(--accent-soft)',
            border: '1px solid var(--accent-border)',
          }}
          role="region"
          aria-label="Resume where you left off"
        >
          <div className="flex items-start gap-3 min-w-0">
            <Compass className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider m-0" style={{ color: 'var(--accent)' }}>
                Where was I?
              </p>
              <p className="text-sm sm:text-base font-semibold m-0 mt-0.5 truncate">
                Last visited: {state.lastRouteLabel}
              </p>
              <p className="text-xs m-0 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                {completedCount} of {COURSE_ORDER.length} modules completed · stored locally in this browser.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onJumpHash(state.lastRoute)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Pick up here <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onDismissResume}
              aria-label="Dismiss resume banner"
              className="p-2 rounded-lg cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Calm editorial Hero */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className="font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }}
          >
            Researched {RESEARCH_DATE}
          </span>
          <span
            className="font-semibold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)', border: '1px solid var(--border-subtle)' }}
          >
            Covers Hermes Agent {HERMES_LATEST_VERSION} ({HERMES_LATEST_DATE})
            <Cite k="gh-releases" />
          </span>
          <span
            className="font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1"
            style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)', border: '1px solid var(--success-border)' }}
          >
            <Lock className="w-3 h-3" /> Local-only · No login
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight m-0 max-w-3xl leading-[1.12]">
          Learn Hermes Agent &amp; Bot Mode—calmly, safely, and practically.
        </h1>

        <p className="text-base sm:text-lg m-0 prose-measure leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          A plain-English interactive field guide designed for variable attention and low cognitive load. Go from safe installation
          to isolated profiles, <strong>Bot Mode</strong>,<Cite k="docs-bot-mode" /> verified skills, and{' '}
          <strong>10 practical workflows</strong> (including UGC, video editing, and 7 additional service ideas)—with zero hype or
          walls of jargon.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
          <button
            type="button"
            onClick={() => onNavigate('start')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-bold text-white cursor-pointer"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Start Module 1 <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('use-cases')}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <Briefcase className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            Explore 10 Use Cases
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Download className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            Copy-Ready Library &amp; Pack
          </button>
        </div>
      </section>

      {/* Choose your path — 3 ADHD-informed routes */}
      <section aria-labelledby="choose-path-heading" className="space-y-4">
        <div>
          <h2 id="choose-path-heading" className="text-xl sm:text-2xl font-bold m-0">
            Choose the pace that fits your energy today
          </h2>
          <p className="text-sm m-0 mt-1" style={{ color: 'var(--ink-muted)' }}>
            Nothing is locked — switching routes just highlights your next best step so you don’t have to decide what to read.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['5min', 'quickstart', 'deepdive'] as PacingMode[]).map((mode) => {
            const route = PACING_ROUTES[mode]
            const isSelected = state.pacing === mode
            return (
              <div
                key={mode}
                className="surface-card p-5 flex flex-col justify-between gap-4 transition-colors"
                style={{
                  borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                  borderWidth: isSelected ? '2px' : '1px',
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-muted)',
                        color: isSelected ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {route.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                      <Clock className="w-3.5 h-3.5" /> {route.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold m-0">{route.title}</h3>
                  <p className="text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {route.audience}
                  </p>

                  <ol className="m-0 pl-4 space-y-1.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                    {route.stops.slice(0, 4).map((s, i) => (
                      <li key={i}>{s.note}</li>
                    ))}
                    {route.stops.length > 4 && (
                      <li className="italic">+ {route.stops.length - 4} more stops</li>
                    )}
                  </ol>
                </div>

                <button
                  type="button"
                  onClick={() => startRoute(mode)}
                  className="no-print w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-semibold cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-muted)',
                    color: isSelected ? '#ffffff' : 'var(--ink-primary)',
                    border: isSelected ? 'none' : '1px solid var(--border-subtle)',
                  }}
                >
                  {isSelected ? 'Continue this route' : 'Use this route'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Honest expectations & design principles strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="muted-card p-4 space-y-1">
          <div className="flex items-center gap-2 font-bold text-sm">
            <ShieldCheck className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            Facts vs. recommendations
          </div>
          <p className="text-xs m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Commands and configs are cited inline against official Nous Research docs (checked {RESEARCH_DATE}). Custom workflows and
            author tips are explicitly labeled.
          </p>
        </div>
        <div className="muted-card p-4 space-y-1">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--warm)' }} />
            Zero guaranteed income
          </div>
          <p className="text-xs m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            The 10 use cases share realistic, ethical services and sample pricing tiers to investigate — never promises of demand,
            clients, or revenue.
          </p>
        </div>
        <div className="muted-card p-4 space-y-1">
          <div className="flex items-center gap-2 font-bold text-sm">
            <BookOpen className="w-4 h-4" style={{ color: 'var(--success)' }} />
            ADHD-informed design
          </div>
          <p className="text-xs m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            A UX design standard (short steps, expandable depth, always-visible safety warnings, zero guilt streaks) — not a medical
            diagnosis or therapeutic promise.
          </p>
        </div>
      </section>

      {/* Full Interactive Course Map */}
      <section aria-labelledby="course-map-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 id="course-map-heading" className="text-xl sm:text-2xl font-bold m-0">
              Complete Course Map
            </h2>
            <p className="text-sm m-0 mt-1" style={{ color: 'var(--ink-muted)' }}>
              7 structured modules plus quick-reference Glossary and Source Ledger.
            </p>
          </div>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
            {completedCount} of {COURSE_ORDER.length} modules marked complete
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {NAV_ITEMS.filter((n) => n.isCourseModule).map((item) => {
            const done = Boolean(state.completedSections[item.id])
            const recommended = item.routesIncluded.includes(state.pacing)
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="surface-card p-4 sm:p-5 text-left cursor-pointer transition-colors hover:border-[#0f6e6e] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: done ? 'var(--success-soft)' : 'var(--accent-soft)',
                        color: done ? 'var(--success)' : 'var(--accent)',
                      }}
                    >
                      {done ? 'Completed' : item.moduleTag}
                    </span>
                    <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {recommended && (
                        <span
                          className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
                        >
                          On your route
                        </span>
                      )}
                      <span>~{item.estMinutes} min</span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold m-0 flex items-center gap-2">
                    {done && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--success)' }} />}
                    {item.label}
                  </h3>
                  <p className="text-sm m-0 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </div>

                <span className="text-xs font-semibold inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                  Open module <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
