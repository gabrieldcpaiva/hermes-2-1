import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  DollarSign,
  Filter,
  Search,
  ShieldAlert,
  UserCheck,
} from 'lucide-react'
import { USE_CASES, USE_CASE_BY_ID } from '../data/useCases'
import {
  CodeSnippet,
  InteractiveChecklist,
  RichInline,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
  VerificationBadge,
} from '../components/ui'
import type { SectionId, UseCase } from '../types'

interface UseCasesViewProps {
  selectedId: string | null
  onSelectUseCase: (id: string | null) => void
  checkedItems: Record<string, boolean>
  onToggleCheck: (id: string) => void
  onResetChecklist: (ids: string[]) => void
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

export function UseCasesView({
  selectedId,
  onSelectUseCase,
  checkedItems,
  onToggleCheck,
  onResetChecklist,
  isCompleted,
  onToggleComplete,
  onNavigate,
}: UseCasesViewProps) {
  const [levelFilter, setLevelFilter] = useState<string>('All')
  const [effortFilter, setEffortFilter] = useState<string>('All')
  const [trackFilter, setTrackFilter] = useState<string>('All')
  const [query, setQuery] = useState('')

  const activeCase: UseCase | undefined = selectedId ? USE_CASE_BY_ID[selectedId] : undefined

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return USE_CASES.filter((u) => {
      if (levelFilter !== 'All' && u.level !== levelFilter) return false
      if (effortFilter !== 'All' && u.setupEffort !== effortFilter) return false
      if (trackFilter === 'Monetizable' && !u.isMonetizable) return false
      if (trackFilter === 'Internal' && u.isMonetizable) return false
      if (
        q &&
        !`${u.title} ${u.tagline} ${u.whoItHelps} ${u.monetizationType} ${u.requiredTools.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        return false
      }
      return true
    })
  }, [levelFilter, effortFilter, trackFilter, query])

  if (activeCase) {
    const idx = USE_CASES.findIndex((u) => u.id === activeCase.id)
    const prev = idx > 0 ? USE_CASES[idx - 1] : null
    const next = idx < USE_CASES.length - 1 ? USE_CASES[idx + 1] : null

    return (
      <article className="space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-2 no-print">
          <button
            type="button"
            onClick={() => onSelectUseCase(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <ArrowLeft className="w-4 h-4" /> All 10 Use Cases
          </button>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Use Case {activeCase.number} of {USE_CASES.length}
          </span>
        </div>

        <header className="space-y-3 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              Use Case #{activeCase.number}
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-md"
              style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
            >
              {activeCase.level}
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-md"
              style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
            >
              Setup effort: {activeCase.setupEffort}
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-md inline-flex items-center gap-1"
              style={{
                backgroundColor: activeCase.isMonetizable ? 'var(--warm-soft)' : 'var(--bg-muted)',
                color: activeCase.isMonetizable ? 'var(--warm)' : 'var(--ink-secondary)',
              }}
            >
              {activeCase.isMonetizable && <DollarSign className="w-3 h-3" />}
              {activeCase.monetizationType}
            </span>
            <span className="inline-flex items-center gap-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <Clock className="w-3.5 h-3.5" /> First test: ~{activeCase.estimatedFirstTestTime}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold m-0">{activeCase.title}</h1>
          <p className="text-base m-0 prose-measure" style={{ color: 'var(--ink-secondary)' }}>
            {activeCase.tagline}
          </p>
        </header>

        {/* Special capability boundary (critical for Video Editing, UGC, Bot Mode) */}
        {activeCase.capabilityBoundary && (
          <SafetyCallout variant="info" title="Honest capability boundary — what Hermes does vs. what humans/other software do">
            <p className="m-0"><RichInline text={activeCase.capabilityBoundary} /></p>
          </SafetyCallout>
        )}

        {/* Always-visible Ethics Guardrail */}
        <SafetyCallout variant="ethics" title="Ethics & responsible-use boundary">
          <p className="m-0"><RichInline text={activeCase.ethicsGuardrail} /></p>
        </SafetyCallout>

        {/* Core Snapshot Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
          <div className="surface-card p-4 space-y-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider m-0" style={{ color: 'var(--accent)' }}>
              Who it helps
            </h2>
            <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>{activeCase.whoItHelps}</p>
          </div>
          <div className="surface-card p-4 space-y-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider m-0" style={{ color: 'var(--accent)' }}>
              Problem solved
            </h2>
            <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>{activeCase.problemSolved}</p>
          </div>
          <div className="surface-card p-4 space-y-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider m-0" style={{ color: 'var(--accent)' }}>
              Realistic deliverable
            </h2>
            <p className="m-0" style={{ color: 'var(--ink-secondary)' }}><RichInline text={activeCase.realisticDeliverable} /></p>
          </div>
          <div className="surface-card p-4 space-y-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wider m-0" style={{ color: 'var(--warm)' }}>
              Monetization path / value (not guaranteed)
            </h2>
            <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>{activeCase.monetizationPath}</p>
          </div>
        </section>

        {/* Tools, Costs & Privacy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="muted-card p-4 space-y-2.5">
            <h2 className="text-sm font-bold m-0">Tools, skills &amp; prerequisites</h2>
            <div>
              <strong>Required toolsets:</strong>{' '}
              <span className="font-mono text-xs">{activeCase.requiredTools.join(', ')}</span>
            </div>
            <div>
              <strong>Official bundled skills:</strong>{' '}
              <span className="font-mono text-xs">
                {activeCase.bundledSkills.map((s) => `/${s}`).join(', ')}
              </span>
            </div>
            <div>
              <strong>Optional integrations:</strong>
              <ul className="m-0 mt-1 pl-5 space-y-0.5" style={{ color: 'var(--ink-secondary)' }}>
                {activeCase.optionalIntegrations.map((o, i) => <li key={i}><RichInline text={o} /></li>)}
              </ul>
            </div>
            <div>
              <strong>Prerequisites:</strong>
              <ul className="m-0 mt-1 pl-5 space-y-0.5" style={{ color: 'var(--ink-secondary)' }}>
                {activeCase.prerequisites.map((p, i) => <li key={i}><RichInline text={p} /></li>)}
              </ul>
            </div>
          </div>

          <div className="muted-card p-4 space-y-2.5">
            <h2 className="text-sm font-bold m-0">Recurring costs to investigate &amp; rights/privacy</h2>
            <div>
              <strong>Costs to check:</strong>
              <ul className="m-0 mt-1 pl-5 space-y-0.5" style={{ color: 'var(--ink-secondary)' }}>
                {activeCase.recurringCosts.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            <div>
              <strong style={{ color: 'var(--danger)' }}>Privacy, rights &amp; compliance:</strong>
              <ul className="m-0 mt-1 pl-5 space-y-1" style={{ color: 'var(--ink-secondary)' }}>
                {activeCase.privacyAndRights.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Verified Hermes Configuration Approach */}
        <section className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold m-0">Verified Hermes configuration approach</h2>
          <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
            <RichInline text={activeCase.verifiedConfig.summary} />
          </p>
          <CodeSnippet
            title={`Create isolated profile: ${activeCase.verifiedConfig.profileName}`}
            language="bash"
            badge="verified"
            sourceKeys={activeCase.verifiedConfig.sourceKeys}
            code={activeCase.verifiedConfig.commands}
          />
          <CodeSnippet
            title="Profile safety config excerpt (config.yaml)"
            language="yaml"
            badge="verified"
            sourceKeys={activeCase.verifiedConfig.sourceKeys}
            code={activeCase.verifiedConfig.configYaml}
          />
        </section>

        {/* Numbered Visual Workflow with Explicit Human Approval Checkpoints */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold m-0">Step-by-step workflow &amp; human approval checkpoints</h2>
          <ol className="list-none m-0 p-0 space-y-2.5">
            {activeCase.workflow.map((w) => {
              const isGate = w.actor === 'checkpoint'
              return (
                <li
                  key={w.step}
                  className="p-4 rounded-xl flex items-start gap-3.5"
                  style={{
                    backgroundColor: isGate ? 'var(--warm-soft)' : 'var(--bg-surface)',
                    border: `1px solid ${isGate ? 'var(--warm-border)' : 'var(--border-subtle)'}`,
                    borderLeft: isGate ? '4px solid var(--warm)' : undefined,
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5"
                    style={{
                      backgroundColor:
                        w.actor === 'checkpoint'
                          ? 'var(--warm)'
                          : w.actor === 'hermes'
                            ? 'var(--accent)'
                            : 'var(--bg-subtle)',
                      color: w.actor === 'human' ? 'var(--ink-primary)' : '#ffffff',
                    }}
                  >
                    {w.step}
                  </span>
                  <div className="min-w-0 flex-1 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong>{w.title}</strong>
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor:
                            w.actor === 'checkpoint'
                              ? 'var(--bg-surface)'
                              : w.actor === 'hermes'
                                ? 'var(--accent-soft)'
                                : 'var(--bg-muted)',
                          color:
                            w.actor === 'checkpoint'
                              ? 'var(--warm)'
                              : w.actor === 'hermes'
                                ? 'var(--accent)'
                                : 'var(--ink-secondary)',
                        }}
                      >
                        {isGate && <UserCheck className="w-3 h-3" />}
                        {w.actor === 'checkpoint'
                          ? 'Human approval gate'
                          : w.actor === 'hermes'
                            ? 'Hermes assists'
                            : 'Human step'}
                      </span>
                    </div>
                    <p className="m-0 mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      <RichInline text={w.detail} />
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        {/* Complete Copy-and-Paste Starter Prompt */}
        <section className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold m-0">Copy-and-paste starter prompt</h2>
            {activeCase.relatedSkillId && (
              <button
                type="button"
                onClick={() => onNavigate('skills')}
                className="no-print text-xs font-semibold underline cursor-pointer"
                style={{ color: 'var(--accent)' }}
              >
                Matching custom SKILL.md: /{activeCase.relatedSkillId} →
              </button>
            )}
          </div>
          <CodeSnippet
            title={`Starter prompt — ${activeCase.shortTitle}`}
            language="text"
            badge="portable"
            code={activeCase.starterPrompt}
            metadata={{
              targetFile: `Paste into \`hermes -p ${activeCase.verifiedConfig.profileName.split(' ')[0]} chat\``,
              prerequisites: 'Replace bracketed [FIELDS] with your verified project facts (no passwords or private customer PII).',
              expectedResult: 'Structured draft aligned with the workflow above — pause for human review before delivering.',
              rollback: 'Drafts are text only; run `/rewind` or `/new` anytime.',
              securityNote: 'Do not paste confidential data under NDA into unapproved third-party LLM endpoints.',
            }}
          />
        </section>

        {/* Interactive Quality-Control Checklist */}
        <InteractiveChecklist
          title={`Quality-Control Checklist — ${activeCase.shortTitle}`}
          subtitle="Run through every item before sending this deliverable to a client or publishing."
          items={activeCase.qcChecklist}
          checkedItems={checkedItems}
          onToggle={onToggleCheck}
          onReset={onResetChecklist}
        />

        {/* Failure Recovery */}
        <section className="surface-card p-5 space-y-3">
          <h2 className="text-base font-bold m-0 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" style={{ color: 'var(--warm)' }} />
            When something goes wrong (failure recovery)
          </h2>
          <div className="space-y-2.5 text-sm">
            {activeCase.failureRecovery.map((fr, i) => (
              <div key={i} className="muted-card p-3">
                <strong className="block text-xs sm:text-sm">{fr.issue}</strong>
                <p className="m-0 mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  <RichInline text={fr.fix} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Small Practice Test Project */}
        <section
          className="rounded-2xl p-5 space-y-3"
          style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold m-0">
              Practice test project (do this BEFORE pitching a client)
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--accent)' }}>
              ~{activeCase.testProject.timeEstimate}
            </span>
          </div>
            <p className="font-semibold text-sm m-0"><RichInline text={activeCase.testProject.title} /></p>
          <ol className="m-0 pl-5 space-y-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {activeCase.testProject.steps.map((s, i) => <li key={i}><RichInline text={s} /></li>)}
          </ol>
          <p className="text-xs m-0 pt-1">
            <strong>How you know it worked:</strong> {activeCase.testProject.successCriteria}
          </p>
        </section>

        {/* Packaging & Pricing to Investigate */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold m-0">Packaging &amp; pricing to investigate</h2>
            <VerificationBadge status="recommendation" customLabel="Market-dependent" />
          </div>
          <p className="text-xs m-0" style={{ color: 'var(--ink-muted)' }}>
            Illustrative USD benchmarks solely to spark research. Rates vary drastically by country, niche, portfolio strength,
            and client budget — <strong>always validate locally; zero demand or income is guaranteed.</strong>
          </p>
          <div className="overflow-x-auto surface-card">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[540px]">
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-subtle)' }}>
                  <th className="p-3 font-bold">Package</th>
                  <th className="p-3 font-bold">Typical Scope</th>
                  <th className="p-3 font-bold">Range to Investigate</th>
                  <th className="p-3 font-bold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {activeCase.pricingToInvestigate.map((p) => (
                  <tr key={p.tier}>
                    <td className="p-3 font-semibold">{p.tier}</td>
                    <td className="p-3">{p.scope}</td>
                    <td className="p-3 font-mono text-xs font-bold">{p.illustrativeRange}</td>
                    <td className="p-3 text-xs" style={{ color: 'var(--ink-muted)' }}>{p.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Prev / Next use case */}
        <nav className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t no-print" style={{ borderColor: 'var(--border-subtle)' }}>
          {prev ? (
            <button
              type="button"
              onClick={() => onSelectUseCase(prev.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-strong)', color: 'var(--ink-primary)' }}
            >
              <ArrowLeft className="w-4 h-4" /> #{prev.number} {prev.shortTitle}
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button
              type="button"
              onClick={() => onSelectUseCase(next.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              #{next.number} {next.shortTitle} <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Next: 6. Copy-Ready Library <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </nav>
      </article>
    )
  }

  return (
    <article className="space-y-7">
      <SectionHeader
        moduleTag="Module 5 · Practical Catalog"
        title="Ten Complete, Actionable Use Cases"
        whyItMatters="Picking ONE concrete small project beats reading abstract theory. Pick a single card below that matches your current skills and finish its 20-minute test project before adding another."
        estMinutes={25}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="recommendation"
      />

      <SafetyCallout variant="caution" title="Honest earnings & ethics note">
        <p className="m-0">
          This catalog covers <strong>exactly 10 distinct workflows</strong>: UGC production (#1), video-editing ops (#2), 7
          additional potentially monetizable client services (#3–#9), and 1 internal Bot Mode operating system (#10).{' '}
          <strong>No income, client demand, or business result is guaranteed.</strong> Sample pricing ranges are starting points
          to research locally.
        </p>
      </SafetyCallout>

      {/* Filters */}
      <div className="surface-card p-4 space-y-3 no-print">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter use cases (e.g., video, ugc, research, ffmpeg, newsletter)..."
              aria-label="Filter use cases by keyword"
              className="w-full pl-9 pr-3 py-2 rounded-lg text-sm"
              style={{
                backgroundColor: 'var(--bg-page)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Filter className="w-3.5 h-3.5" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
            <select
              aria-label="Filter by difficulty level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-page)', border: '1px solid var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              <option value="All">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              aria-label="Filter by setup effort"
              value={effortFilter}
              onChange={(e) => setEffortFilter(e.target.value)}
              className="px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-page)', border: '1px solid var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              <option value="All">All setup effort</option>
              <option value="Low">Low effort</option>
              <option value="Medium">Medium effort</option>
              <option value="Higher">Higher effort</option>
            </select>

            <select
              aria-label="Filter by monetization track"
              value={trackFilter}
              onChange={(e) => setTrackFilter(e.target.value)}
              className="px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-page)', border: '1px solid var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              <option value="All">All tracks (10)</option>
              <option value="Monetizable">Monetizable services (9)</option>
              <option value="Internal">Internal ops (1)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs" style={{ color: 'var(--ink-muted)' }}>
          <span>Showing {filtered.length} of {USE_CASES.length} complete guides</span>
          {(levelFilter !== 'All' || effortFilter !== 'All' || trackFilter !== 'All' || query) && (
            <button
              type="button"
              onClick={() => {
                setLevelFilter('All')
                setEffortFilter('All')
                setTrackFilter('All')
                setQuery('')
              }}
              className="underline font-semibold cursor-pointer"
              style={{ color: 'var(--accent)' }}
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Catalog Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card p-10 text-center space-y-2">
          <p className="font-bold m-0">No use cases match those filters.</p>
          <p className="text-sm m-0" style={{ color: 'var(--ink-muted)' }}>
            Try clearing one filter or resetting to view all 10 guides.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((u) => {
            const doneCount = u.qcChecklist.filter((q) => checkedItems[q.id]).length
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => onSelectUseCase(u.id)}
                className="surface-card p-5 text-left cursor-pointer transition-colors hover:border-[#0f6e6e] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className="text-[11px] font-extrabold px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      #{u.number} · {u.level}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: u.isMonetizable ? 'var(--warm-soft)' : 'var(--bg-muted)',
                          color: u.isMonetizable ? 'var(--warm)' : 'var(--ink-secondary)',
                        }}
                      >
                        {u.monetizationType}
                      </span>
                      <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {u.setupEffort} setup
                      </span>
                    </div>
                  </div>

                  <h2 className="text-lg font-bold m-0 leading-snug">{u.title}</h2>
                  <p className="text-sm m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {u.tagline}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span style={{ color: 'var(--ink-muted)' }} className="inline-flex items-center gap-1.5">
                    {doneCount > 0 ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} />
                        QC {doneCount}/{u.qcChecklist.length}
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5" /> Test project: ~{u.estimatedFirstTestTime}
                      </>
                    )}
                  </span>
                  <span className="font-semibold inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                    Open full guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      )}

      <SectionFooter
        summaryBullets={[
          'All 10 workflows include explicit human approval checkpoints, privacy/rights notes, and a small practice project.',
          'UGC forbids fake testimonials or hidden sponsorships; Video Editing clearly distinguishes Hermes/FFmpeg from a real NLE.',
          'Use isolated Hermes profiles per client so files, memory, and credentials never cross-contaminate.',
        ]}
        nextSection="resources"
        nextLabel="6. Copy-Ready Library"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
