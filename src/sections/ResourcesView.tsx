import { useMemo, useState } from 'react'
import { Download, FileArchive, FileText, Printer, Search } from 'lucide-react'
import { RESOURCE_ASSETS } from '../data/resources'
import { CUSTOM_SKILLS } from '../data/skills'
import {
  CodeSnippet,
  RichInline,
  SafetyCallout,
  SectionFooter,
  SectionHeader,
  VerificationBadge,
} from '../components/ui'
import type { SectionId } from '../types'

interface ResourcesViewProps {
  isCompleted: boolean
  onToggleComplete: () => void
  onNavigate: (section: SectionId) => void
}

const CATEGORIES = [
  'All',
  'Checklist',
  'Policy & Intake',
  'Workflow Template',
  'Verified Config',
  'CLI Recipe',
] as const

const COMPANION_FILES = [
  {
    name: 'hermes-quick-start-guide.md',
    title: 'Quick-Start & First-Week Companion Guide (Markdown)',
    desc: 'Concise printable reference covering verified install commands (v0.23.6), Bot Mode disambiguation, billing caveats, and the 7-day learning plan — with inline source URLs.',
    type: 'MD',
    href: './downloads/hermes-quick-start-guide.md',
  },
  {
    name: 'hermes-skills-and-workflows-pack.md',
    title: 'Skills & Portable Workflows Pack (Markdown)',
    desc: 'All 6 custom SKILL.md files (verified Hermes/agentskills.io frontmatter), installation paths, dry-run tests, and portable research/content prompts in one file.',
    type: 'MD',
    href: './downloads/hermes-skills-and-workflows-pack.md',
  },
  {
    name: 'hermes-safe-operating-policy.md',
    title: 'Safe Operating Policy, Intake & Checklists (Markdown)',
    desc: 'SOUL.md boundaries template, privacy-minimal client intake form, video handoff QC, and secrets audit checklist.',
    type: 'MD',
    href: './downloads/hermes-safe-operating-policy.md',
  },
  {
    name: 'hermes-custom-skills-pack.zip',
    title: 'Ready-to-Unzip Custom Skills Archive (ZIP)',
    desc: 'Actual folder hierarchy (`marketing/`, `media/`, `research/`, `operations/`) with all 6 SKILL.md files ready to inspect and copy into `~/.hermes/skills/`.',
    type: 'ZIP',
    href: './downloads/hermes-custom-skills-pack.zip',
  },
]

export function ResourcesView({ isCompleted, onToggleComplete, onNavigate }: ResourcesViewProps) {
  const [cat, setCat] = useState<string>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return RESOURCE_ASSETS.filter((r) => {
      if (cat !== 'All' && r.category !== cat) return false
      if (q && !`${r.title} ${r.category} ${r.description} ${r.content}`.toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [cat, query])

  return (
    <article className="space-y-8">
      <SectionHeader
        moduleTag="Module 6 · Resource Library"
        title="Ready-to-Copy Assets, Configs & Companion Pack"
        whyItMatters="Skip retyping commands or writing policies from scratch. Every snippet below includes target file location, what to replace, rollback instructions, security notes, and a one-click copy button (with manual fallback)."
        estMinutes={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        status="verified"
      />

      {/* Downloadable companion pack + Print/PDF card */}
      <section className="surface-card p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold m-0 flex items-center gap-2">
              <Download className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              Downloadable Companion Files &amp; Save as PDF
            </h2>
            <p className="text-xs sm:text-sm m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>
              Real static files bundled inside this project (<code className="inline-code">public/downloads/</code>). Need a PDF?
              Use your browser’s <strong>Print → Save as PDF</strong> dialog — no pre-rendered static PDF is claimed.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white cursor-pointer shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Printer className="w-4 h-4" /> Print / Save current view as PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {COMPANION_FILES.map((file) => (
            <a
              key={file.name}
              href={file.href}
              download={file.name}
              className="muted-card p-3.5 flex items-start gap-3 no-underline transition-colors hover:border-[#0f6e6e]"
            >
              <span
                className="p-2 rounded-lg shrink-0 mt-0.5"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {file.type === 'ZIP' ? <FileArchive className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-bold text-sm block" style={{ color: 'var(--ink-primary)' }}>
                  {file.title}
                </span>
                <span className="text-xs block mt-0.5 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                  <RichInline text={file.desc} />
                </span>
                <span className="text-[11px] font-mono font-semibold inline-flex items-center gap-1 mt-1.5" style={{ color: 'var(--accent)' }}>
                  <Download className="w-3 h-3" /> Download {file.name}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <SafetyCallout variant="info" title="About placeholders & secrets">
        <p className="m-0">
          Every snippet uses real verified syntax. Where a genuine user-specific value is required (such as your own project
          folder path, n8n instance URL, or 8-character Telegram pairing code), it is explicitly marked inside{' '}
          <strong>Where / Rollback</strong> with exact instructions — never paste live API keys into public chats or Git commits.
        </p>
      </SafetyCallout>

      {/* Filter bar */}
      <div className="space-y-3 no-print">
        <div className="relative">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--ink-muted)' }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search checklists, SOUL.md, intake form, config.yaml, backup, MCP..."
            aria-label="Search copy-ready resources"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
              style={{
                backgroundColor: cat === c ? 'var(--accent)' : 'var(--bg-muted)',
                color: cat === c ? '#ffffff' : 'var(--ink-secondary)',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards */}
      {filtered.length === 0 ? (
        <div className="surface-card p-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
          <p className="font-semibold mb-1" style={{ color: 'var(--ink-primary)' }}>No resources match “{query}”.</p>
          <button
            type="button"
            onClick={() => {
              setCat('All')
              setQuery('')
            }}
            className="underline font-semibold cursor-pointer"
            style={{ color: 'var(--accent)' }}
          >
            Show all {RESOURCE_ASSETS.length} resources
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((asset) => (
            <section key={asset.id} className="surface-card p-4 sm:p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
                  >
                    {asset.category}
                  </span>
                  <VerificationBadge status={asset.status} />
                </div>
              </div>
              <h2 className="text-lg font-bold m-0">{asset.title}</h2>
              <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
                <RichInline text={asset.description} />
              </p>

              <CodeSnippet
                title={asset.metadata.targetFile}
                language={asset.format}
                sourceKeys={asset.sourceKeys}
                code={asset.content}
                metadata={asset.metadata}
                defaultShowMeta
                maxHeightClass="max-h-96"
              />
            </section>
          ))}
        </div>
      )}

      {/* Quick cross-link to the 6 SKILL.md files */}
      <section className="muted-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div className="space-y-1">
          <h3 className="text-base font-bold m-0">Looking for the {CUSTOM_SKILLS.length} custom SKILL.md files?</h3>
          <p className="text-xs sm:text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
            Browse them with full prerequisites, dry-run tests, and limitations in Module 4 — or grab{' '}
            <code className="inline-code">hermes-custom-skills-pack.zip</code> above.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('skills')}
          className="px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer shrink-0"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }}
        >
          Open Module 4 Skills →
        </button>
      </section>

      <SectionFooter
        summaryBullets={[
          'All checklists, policies, intake forms, verified config snippets, and CLI recipes include rollback and security notes.',
          'Click “Select all” inside any dark snippet box if your browser environment blocks clipboard access.',
          'Download real companion Markdown guides and the ready-to-unzip skills ZIP directly from the top panel.',
        ]}
        nextSection="troubleshooting"
        nextLabel="7. Troubleshooting & Safety"
        onNavigate={onNavigate}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />
    </article>
  )
}
