import React, { useId, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Info,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { SOURCE_BY_KEY } from '../data/sources'
import type { ChecklistItemData, SectionId, SnippetMetadata, VerificationStatus } from '../types'

/** Renders plain text while upgrading inline `code` and **bold** spans cleanly */
export function RichInline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={idx} className="inline-code">
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </>
  )
}

/** Inline clickable source citation linking straight to the verified URL */
export function Cite({ k }: { k: string }) {
  const src = SOURCE_BY_KEY[k]
  if (!src) return null
  return (
    <a
      href={src.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`Source [${src.id}]: ${src.title} — ${src.publisher}`}
      aria-label={`Source ${src.id}: ${src.title} (opens in new tab)`}
      className="cite-chip inline-flex items-center align-super text-[11px] font-semibold px-1 py-0 ml-0.5 rounded no-underline transition-colors"
      style={{
        backgroundColor: 'var(--accent-soft)',
        color: 'var(--accent)',
        border: '1px solid var(--accent-border)',
        lineHeight: 1.35,
      }}
    >
      {src.id}
    </a>
  )
}

export function CiteGroup({ keys }: { keys: string[] }) {
  if (!keys.length) return null
  return (
    <span className="inline-flex items-center gap-0.5 ml-0.5">
      {keys.map((k) => (
        <Cite key={k} k={k} />
      ))}
    </span>
  )
}

const BADGE_STYLES: Record<
  VerificationStatus,
  { label: string; bg: string; color: string; border: string }
> = {
  verified: {
    label: 'Verified official doc',
    bg: 'var(--success-soft)',
    color: 'var(--success)',
    border: 'var(--success-border)',
  },
  recommendation: {
    label: 'Author recommendation',
    bg: 'var(--accent-soft)',
    color: 'var(--accent)',
    border: 'var(--accent-border)',
  },
  'version-dependent': {
    label: 'Version-dependent',
    bg: 'var(--caution-soft)',
    color: 'var(--caution)',
    border: 'var(--caution-border)',
  },
  community: {
    label: 'Community / unofficial',
    bg: 'var(--warm-soft)',
    color: 'var(--warm)',
    border: 'var(--warm-border)',
  },
  portable: {
    label: 'Portable workflow',
    bg: 'var(--bg-muted)',
    color: 'var(--ink-secondary)',
    border: 'var(--border-strong)',
  },
}

export function VerificationBadge({
  status,
  customLabel,
}: {
  status: VerificationStatus
  customLabel?: string
}) {
  const cfg = BADGE_STYLES[status]
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap"
      style={{
        backgroundColor: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.border}`,
      }}
    >
      {customLabel ?? cfg.label}
    </span>
  )
}

/** ALWAYS-VISIBLE critical warning / caution / info banner (never collapsed!) */
export function SafetyCallout({
  variant = 'danger',
  title,
  children,
}: {
  variant?: 'danger' | 'caution' | 'info' | 'ethics'
  title: string
  children: React.ReactNode
}) {
  const styles = {
    danger: {
      bg: 'var(--danger-soft)',
      border: 'var(--danger-border)',
      accent: 'var(--danger)',
      Icon: ShieldAlert,
      role: 'alert' as const,
    },
    caution: {
      bg: 'var(--caution-soft)',
      border: 'var(--caution-border)',
      accent: 'var(--caution)',
      Icon: AlertTriangle,
      role: 'note' as const,
    },
    ethics: {
      bg: 'var(--warm-soft)',
      border: 'var(--warm-border)',
      accent: 'var(--warm)',
      Icon: AlertTriangle,
      role: 'note' as const,
    },
    info: {
      bg: 'var(--accent-soft)',
      border: 'var(--accent-border)',
      accent: 'var(--accent)',
      Icon: Info,
      role: 'note' as const,
    },
  }[variant]

  const Icon = styles.Icon

  return (
    <div
      role={styles.role}
      className="rounded-xl p-4 sm:p-5 my-4"
      style={{
        backgroundColor: styles.bg,
        border: `1px solid ${styles.border}`,
        borderLeft: `4px solid ${styles.accent}`,
      }}
    >
      <div className="flex items-start gap-3">
        <Icon
          className="w-5 h-5 shrink-0 mt-0.5"
          style={{ color: styles.accent }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 text-sm sm:text-[15px]">
          <p className="font-bold m-0 mb-1" style={{ color: styles.accent }}>
            {title}
          </p>
          <div style={{ color: 'var(--ink-primary)' }} className="space-y-2 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Progressive disclosure panel for optional depth */
export function DeepDive({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: {
  title: string
  subtitle?: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  return (
    <div
      className="rounded-xl my-4 overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer transition-colors"
        style={{ backgroundColor: open ? 'var(--bg-muted)' : 'transparent' }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {open ? (
            <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          ) : (
            <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          )}
          <div className="min-w-0">
            <span className="font-semibold text-sm sm:text-[15px] block" style={{ color: 'var(--ink-primary)' }}>
              {title}
            </span>
            {subtitle && (
              <span className="text-xs block mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                {subtitle}
              </span>
            )}
          </div>
        </div>
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full shrink-0 no-print"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          {open ? 'Hide' : 'Optional depth'}
        </span>
      </button>
      {open && (
        <div
          id={panelId}
          className="px-4 sm:px-5 py-4 text-sm sm:text-[15px] space-y-3 border-t"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
        >
          {children}
        </div>
      )}
    </div>
  )
}

/** Accessible copy helper with automatic manual selection fallback */
export function useCopyWithFallback() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'fallback'>('idle')
  const timerRef = useRef<number | null>(null)

  const copy = async (text: string, fallbackEl?: HTMLElement | null) => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    let succeeded = false

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text)
        succeeded = true
      } catch {
        succeeded = false
      }
    }

    if (!succeeded) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        succeeded = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        succeeded = false
      }
    }

    if (succeeded) {
      setStatus('copied')
    } else {
      setStatus('fallback')
      if (fallbackEl) {
        const range = document.createRange()
        range.selectNodeContents(fallbackEl)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
    }

    timerRef.current = window.setTimeout(() => setStatus('idle'), 3000)
  }

  return { status, copy }
}

/** High-contrast copy-ready code / config / prompt snippet with optional metadata drawer */
export function CodeSnippet({
  title,
  language = 'bash',
  code,
  badge,
  sourceKeys,
  metadata,
  defaultShowMeta = false,
  maxHeightClass,
}: {
  title?: string
  language?: string
  code: string
  badge?: VerificationStatus
  sourceKeys?: string[]
  metadata?: SnippetMetadata
  defaultShowMeta?: boolean
  maxHeightClass?: string
}) {
  const preRef = useRef<HTMLPreElement>(null)
  const { status, copy } = useCopyWithFallback()
  const [showMeta, setShowMeta] = useState(defaultShowMeta)
  const selectManual = () => {
    if (!preRef.current) return
    const range = document.createRange()
    range.selectNodeContents(preRef.current)
    const sel = window.getSelection()
    sel?.removeAllRanges()
    sel?.addRange(range)
  }

  return (
    <div
      className="rounded-xl overflow-hidden my-4"
      style={{ border: '1px solid var(--border-subtle)' }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
        style={{ backgroundColor: 'var(--code-header)', color: 'var(--code-ink)' }}
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span
            className="uppercase tracking-wider font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: 'var(--code-muted)' }}
          >
            {language}
          </span>
          {title && <span className="font-semibold truncate">{title}</span>}
          {badge && <VerificationBadge status={badge} />}
          {sourceKeys && sourceKeys.length > 0 && <CiteGroup keys={sourceKeys} />}
        </div>

        <div className="flex items-center gap-1.5 no-print">
          {metadata && (
            <button
              type="button"
              onClick={() => setShowMeta((s) => !s)}
              aria-expanded={showMeta}
              className="px-2 py-1 rounded text-[11px] font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: 'var(--code-ink)',
              }}
            >
              {showMeta ? 'Hide details' : 'Where / Rollback'}
            </button>
          )}
          <button
            type="button"
            onClick={selectManual}
            title="Select all text manually (press Ctrl/Cmd+C)"
            className="px-2 py-1 rounded text-[11px] font-medium cursor-pointer hidden sm:inline-flex items-center"
            style={{
              backgroundColor: 'rgba(255,255,255,0.06)',
              color: 'var(--code-muted)',
            }}
          >
            Select all
          </button>
          <button
            type="button"
            onClick={() => copy(code, preRef.current)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor:
                status === 'copied'
                  ? '#1f6e43'
                  : status === 'fallback'
                    ? '#854d0e'
                    : 'rgba(255,255,255,0.14)',
              color: '#ffffff',
            }}
          >
            {status === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied
              </>
            ) : status === 'fallback' ? (
              <>Press Ctrl/Cmd+C</>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy
              </>
            )}
          </button>
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        {status === 'copied'
          ? 'Copied snippet to clipboard.'
          : status === 'fallback'
            ? 'Clipboard blocked; snippet text selected for manual copy with Control or Command C.'
            : ''}
      </span>

      <pre
        ref={preRef}
        tabIndex={0}
        className={`m-0 p-4 text-[13px] leading-relaxed overflow-x-auto select-all sm:select-text ${maxHeightClass ?? ''}`}
        style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-ink)' }}
      >
        <code>{code}</code>
      </pre>

      {metadata && showMeta && (
        <div
          className="px-4 py-3 text-xs space-y-1.5 border-t"
          style={{
            backgroundColor: 'var(--bg-muted)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>Target location:</strong>{' '}
            <RichInline text={metadata.targetFile} />
          </div>
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>Prerequisites:</strong>{' '}
            <RichInline text={metadata.prerequisites} />
          </div>
          {metadata.whatToReplace && (
            <div>
              <strong style={{ color: 'var(--ink-primary)' }}>What to replace:</strong>{' '}
              <RichInline text={metadata.whatToReplace} />
            </div>
          )}
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>Expected result:</strong>{' '}
            <RichInline text={metadata.expectedResult} />
          </div>
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>Rollback / remove:</strong>{' '}
            <RichInline text={metadata.rollback} />
          </div>
          <div style={{ color: 'var(--danger)' }}>
            <strong>Security note:</strong> <RichInline text={metadata.securityNote} />
          </div>
        </div>
      )}
    </div>
  )
}

/** Interactive locally saved checklist */
export function InteractiveChecklist({
  title,
  subtitle,
  items,
  checkedItems,
  onToggle,
  onReset,
}: {
  title: string
  subtitle?: string
  items: ChecklistItemData[]
  checkedItems: Record<string, boolean>
  onToggle: (id: string) => void
  onReset?: (ids: string[]) => void
}) {
  const completedCount = items.filter((i) => checkedItems[i.id]).length
  const pct = items.length ? Math.round((completedCount / items.length) * 100) : 0
  const { status, copy } = useCopyWithFallback()

  const asMarkdown = `# ${title}\n\n` + items.map((i) => `- [${checkedItems[i.id] ? 'x' : ' '}] ${i.label}`).join('\n')

  return (
    <div className="surface-card p-4 sm:p-5 my-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="text-base font-bold m-0 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs mt-1 mb-0" style={{ color: 'var(--ink-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 no-print">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              backgroundColor: completedCount === items.length && items.length > 0 ? 'var(--success-soft)' : 'var(--bg-muted)',
              color: completedCount === items.length && items.length > 0 ? 'var(--success)' : 'var(--ink-secondary)',
            }}
          >
            {completedCount} of {items.length} done
          </span>
          <button
            type="button"
            onClick={() => copy(asMarkdown)}
            className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-lg cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
            title="Copy checklist as Markdown"
          >
            {status === 'copied' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {status === 'copied' ? 'Copied' : 'Copy MD'}
          </button>
          {onReset && completedCount > 0 && (
            <button
              type="button"
              onClick={() => onReset(items.map((i) => i.id))}
              className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-lg cursor-pointer"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--ink-muted)',
                border: '1px solid var(--border-subtle)',
              }}
              title="Uncheck items in this checklist"
            >
              <RotateCcw className="w-3 h-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Calm subtle progress bar */}
      <div
        className="w-full h-1.5 rounded-full overflow-hidden mb-3.5"
        style={{ backgroundColor: 'var(--bg-muted)' }}
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${pct}%`,
            backgroundColor: pct === 100 ? 'var(--success)' : 'var(--accent)',
          }}
        />
      </div>

      <ul className="list-none m-0 p-0 space-y-2">
        {items.map((item) => {
          const checked = Boolean(checkedItems[item.id])
          return (
            <li key={item.id}>
              <label
                className="flex items-start gap-3 p-2.5 rounded-lg cursor-pointer transition-colors"
                style={{
                  backgroundColor: checked ? 'var(--success-soft)' : 'var(--bg-page)',
                  border: `1px solid ${checked ? 'var(--success-border)' : 'var(--border-subtle)'}`,
                }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(item.id)}
                  className="mt-1 w-4 h-4 shrink-0 cursor-pointer accent-[#0f6e6e]"
                />
                <span className="text-sm leading-snug flex-1">
                  <span
                    className={checked ? 'line-through opacity-75' : 'font-medium'}
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <RichInline text={item.label} />
                  </span>
                  {item.critical && (
                    <span
                      className="ml-2 text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: 'var(--danger-soft)',
                        color: 'var(--danger)',
                        border: '1px solid var(--danger-border)',
                      }}
                    >
                      Key safety check
                    </span>
                  )}
                  {item.detail && (
                    <span className="block text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
                      <RichInline text={item.detail} />
                    </span>
                  )}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      <p className="text-[11px] mt-3 mb-0" style={{ color: 'var(--ink-muted)' }}>
        Saved locally in your browser only — never sent to a server.
      </p>
    </div>
  )
}

/** Predictable ADHD-friendly section header */
export function SectionHeader({
  moduleTag,
  title,
  whyItMatters,
  estMinutes,
  isCompleted,
  onToggleComplete,
  status = 'verified',
}: {
  moduleTag: string
  title: string
  whyItMatters: string
  estMinutes: number
  isCompleted?: boolean
  onToggleComplete?: () => void
  status?: VerificationStatus
}) {
  return (
    <header className="mb-8 pb-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            {moduleTag}
          </span>
          <span
            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md"
            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
          >
            <Clock className="w-3.5 h-3.5" /> ~{estMinutes} min read
          </span>
          <VerificationBadge status={status} />
        </div>

        {onToggleComplete && (
          <button
            type="button"
            onClick={onToggleComplete}
            className="no-print inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
            style={{
              backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--bg-surface)',
              color: isCompleted ? 'var(--success)' : 'var(--ink-secondary)',
              border: `1px solid ${isCompleted ? 'var(--success-border)' : 'var(--border-strong)'}`,
            }}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark section complete'}
          </button>
        )}
      </div>

      <h1 className="text-2xl sm:text-4xl font-extrabold m-0 mb-3">{title}</h1>

      <div
        className="rounded-xl px-4 py-3 text-sm sm:text-base prose-measure"
        style={{
          backgroundColor: 'var(--bg-muted)',
          borderLeft: '3px solid var(--accent)',
          color: 'var(--ink-secondary)',
        }}
      >
        <strong style={{ color: 'var(--ink-primary)' }}>Why this matters: </strong>
        {whyItMatters}
      </div>
    </header>
  )
}

/** Compact summary + clear stopping point + next best step */
export function SectionFooter({
  summaryBullets,
  nextSection,
  nextLabel,
  onNavigate,
  isCompleted,
  onToggleComplete,
}: {
  summaryBullets: string[]
  nextSection?: SectionId
  nextLabel?: string
  onNavigate: (section: SectionId) => void
  isCompleted?: boolean
  onToggleComplete?: () => void
}) {
  return (
    <footer className="mt-12 pt-6 border-t space-y-4" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="surface-card p-5">
        <h2 className="text-base font-bold m-0 mb-2.5 flex items-center gap-2">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          Quick summary — 3 things to remember
        </h2>
        <ul className="m-0 pl-5 space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
          {summaryBullets.map((b, i) => (
            <li key={i}><RichInline text={b} /></li>
          ))}
        </ul>
      </div>

      <div
        className="no-print rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--accent-soft)',
          border: '1px solid var(--accent-border)',
        }}
      >
        <div className="text-sm">
          <p className="font-bold m-0" style={{ color: 'var(--ink-primary)' }}>
            Natural stopping point
          </p>
          <p className="m-0 mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
            Feel free to pause here — your checkmarks and place are saved locally in this browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onToggleComplete && !isCompleted && (
            <button
              type="button"
              onClick={onToggleComplete}
              className="px-3.5 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                border: '1px solid var(--border-strong)',
              }}
            >
              Mark done
            </button>
          )}
          {nextSection && nextLabel && (
            <button
              type="button"
              onClick={() => onNavigate(nextSection)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Next: {nextLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  )
}

export function ExternalDocLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
      style={{ color: 'var(--accent)' }}
    >
      {children}
      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    </a>
  )
}
