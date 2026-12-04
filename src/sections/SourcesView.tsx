import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import {
  CONFLICTS_AND_CAVEATS,
  HERMES_CURATED_VERSION,
  HERMES_LATEST_COMMIT,
  HERMES_LATEST_DATE,
  HERMES_LATEST_VERSION,
  RESEARCH_DATE,
  SOURCES,
} from '../data/sources'
import { CiteGroup, RichInline, SafetyCallout, SectionHeader, VerificationBadge } from '../components/ui'
import type { SourceTier } from '../types'

export function SourcesView() {
  const [tier, setTier] = useState<'all' | SourceTier>('all')
  const visible = SOURCES.filter((s) => (tier === 'all' ? true : s.tier === tier))

  const tierLabel = (t: SourceTier) =>
    t === 'primary'
      ? 'Primary (Official Nous Research)'
      : t === 'secondary'
        ? 'Secondary / Reputable Coverage'
        : 'Community / Third-Party'

  const tierStyle = (t: SourceTier) =>
    t === 'primary'
      ? { backgroundColor: 'var(--success-soft)', color: 'var(--success)', border: '1px solid var(--success-border)' }
      : t === 'secondary'
        ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }
        : { backgroundColor: 'var(--warm-soft)', color: 'var(--warm)', border: '1px solid var(--warm-border)' }

  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Reference · Source Ledger"
        title="Sources, Further Reading & Version Disclosures"
        whyItMatters="Fast-moving open-source agent ecosystems change every week. Every factual claim, CLI command, and configuration key in this guide traces back to the exact sources inspected on December 4, 2026."
        estMinutes={4}
        status="verified"
      />

      {/* Research snapshot */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div className="surface-card p-4">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Research Date
          </div>
          <div className="font-extrabold text-lg mt-0.5">{RESEARCH_DATE}</div>
        </div>
        <div className="surface-card p-4">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Latest Stable Release
          </div>
          <div className="font-extrabold text-lg mt-0.5">
            {HERMES_LATEST_VERSION}{' '}
            <span className="text-xs font-mono font-normal" style={{ color: 'var(--ink-muted)' }}>
              ({HERMES_LATEST_COMMIT})
            </span>
          </div>
          <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>{HERMES_LATEST_DATE}</div>
        </div>
        <div className="surface-card p-4">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Last Curated Release
          </div>
          <div className="font-bold text-sm mt-1">{HERMES_CURATED_VERSION}</div>
        </div>
      </div>

      {/* Conflicts, version drift & unverified items */}
      <section className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold m-0">Known conflicts, version changes &amp; unverified caveats</h2>
        <p className="text-sm m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
          Where older tutorials, community posts, and official docs disagreed—or where a detail could not be live-executed in
          this build environment—we disclose it explicitly:
        </p>

        <div className="space-y-2.5">
          {CONFLICTS_AND_CAVEATS.map((c) => (
            <div key={c.topic} className="surface-card p-4 space-y-1.5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm sm:text-base">
                  {c.topic}
                  <CiteGroup keys={c.sourceKeys} />
                </strong>
                <VerificationBadge status={c.status} />
              </div>
              <p className="m-0 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <RichInline text={c.finding} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <SafetyCallout variant="info" title="What was tested vs. not tested in this workspace">
        <p className="m-0">
          This interactive web app itself was built, type-checked, and inspected in this workspace.{' '}
          <strong>Hermes Agent itself was NOT installed or run</strong> against live LLM APIs, messaging platforms, or external
          MCP servers here — verify CLI prompts and output on your own machine using the included safe dry-run tests.
        </p>
      </SafetyCallout>

      {/* Filterable Source Ledger */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold m-0">Complete Source Ledger ({SOURCES.length} sources)</h2>
          <div className="flex flex-wrap gap-1.5 no-print">
            {(
              [
                ['all', `All (${SOURCES.length})`],
                ['primary', `Primary (${SOURCES.filter((s) => s.tier === 'primary').length})`],
                ['secondary', `Secondary (${SOURCES.filter((s) => s.tier === 'secondary').length})`],
                ['community', `Community (${SOURCES.filter((s) => s.tier === 'community').length})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setTier(val)}
                className="text-xs font-semibold px-2.5 py-1.5 rounded-lg cursor-pointer"
                style={{
                  backgroundColor: tier === val ? 'var(--accent)' : 'var(--bg-muted)',
                  color: tier === val ? '#ffffff' : 'var(--ink-secondary)',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ol className="list-none m-0 p-0 space-y-2.5">
          {visible.map((s) => (
            <li key={s.key} className="surface-card p-4 text-sm space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="font-mono text-xs font-bold px-2 py-0.5 rounded shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    [{s.id}]
                  </span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline inline-flex items-center gap-1 break-words"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {s.title}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  </a>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style={tierStyle(s.tier)}>
                  {tierLabel(s.tier)}
                </span>
              </div>
              <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                <strong>Publisher:</strong> {s.publisher} · <strong>Status:</strong> {s.dateNote}
              </div>
              <p className="m-0 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                <strong style={{ color: 'var(--ink-primary)' }}>Supports:</strong> {s.supports}
              </p>
              <div className="text-[11px] font-mono break-all" style={{ color: 'var(--accent)' }}>
                {s.url}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  )
}
