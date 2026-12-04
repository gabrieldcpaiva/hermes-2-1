import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { GLOSSARY_TERMS } from '../data/glossary'
import { CiteGroup, SectionHeader } from '../components/ui'
import type { SectionId } from '../types'

const CATS = ['All', 'Core Concept', 'Bots & Profiles', 'Tools & Skills', 'Security', 'Storage & Ops'] as const

export function GlossaryView({ onNavigate }: { onNavigate: (s: SectionId) => void }) {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<string>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GLOSSARY_TERMS.filter((t) => {
      if (cat !== 'All' && t.category !== cat) return false
      if (q && !`${t.term} ${t.plainEnglish} ${t.analogy ?? ''} ${t.category}`.toLowerCase().includes(q)) {
        return false
      }
      return true
    }).sort((a, b) => a.term.localeCompare(b.term))
  }, [query, cat])

  return (
    <article className="space-y-6">
      <SectionHeader
        moduleTag="Reference · Glossary"
        title="Plain-English Glossary (A–Z)"
        whyItMatters="Jargon spikes cognitive load. Look up any Hermes Agent or AI term here in 5 seconds — written in everyday adult English with real-world analogies."
        estMinutes={5}
        status="verified"
      />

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
            placeholder="Filter terms (e.g., Bot Mode, WAL, MCP, profile, YOLO, compaction)..."
            aria-label="Filter glossary terms"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer"
              style={{
                backgroundColor: cat === c ? 'var(--accent)' : 'var(--bg-muted)',
                color: cat === c ? '#ffffff' : 'var(--ink-secondary)',
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="text-xs m-0" style={{ color: 'var(--ink-muted)' }}>
          Showing {filtered.length} of {GLOSSARY_TERMS.length} terms
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card p-8 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
          <p className="font-semibold mb-1" style={{ color: 'var(--ink-primary)' }}>No glossary entries match “{query}”.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setCat('All')
            }}
            className="underline font-semibold cursor-pointer"
            style={{ color: 'var(--accent)' }}
          >
            Reset search
          </button>
        </div>
      ) : (
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-3.5 m-0">
          {filtered.map((item) => (
            <div key={item.term} className="surface-card p-4 flex flex-col justify-between gap-2.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <dt className="font-bold text-base m-0" style={{ color: 'var(--ink-primary)' }}>
                    {item.term}
                    {item.sourceKeys && <CiteGroup keys={item.sourceKeys} />}
                  </dt>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-muted)' }}
                  >
                    {item.category}
                  </span>
                </div>
                <dd className="m-0 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {item.plainEnglish}
                </dd>
                {item.analogy && (
                  <p className="m-0 text-xs italic pt-0.5" style={{ color: 'var(--accent)' }}>
                    Analogy: {item.analogy}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate(item.relatedSection)}
                className="no-print self-start text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                style={{ color: 'var(--accent)' }}
              >
                See in guide <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </dl>
      )}
    </article>
  )
}
