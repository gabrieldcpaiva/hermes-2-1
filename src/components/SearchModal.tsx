import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Briefcase, FileCode2, HelpCircle, Search, Wrench, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'
import { USE_CASES } from '../data/useCases'
import { CUSTOM_SKILLS, OFFICIAL_SKILLS_HIGHLIGHTS } from '../data/skills'
import { RESOURCE_ASSETS } from '../data/resources'
import { GLOSSARY_TERMS } from '../data/glossary'
import { DIAGNOSTIC_FLOWS } from '../data/troubleshooting'

interface SearchHit {
  id: string
  type: 'Module' | 'Use Case' | 'Custom Skill' | 'Bundled Skill' | 'Resource' | 'Glossary' | 'Troubleshooting'
  title: string
  subtitle: string
  route: string
  keywords: string
}

export function SearchModal({
  open,
  onClose,
  onJump,
}: {
  open: boolean
  onClose: () => void
  onJump: (routeHash: string) => void
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const corpus = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = []
    for (const n of NAV_ITEMS) {
      hits.push({
        id: `nav-${n.id}`,
        type: 'Module',
        title: n.label,
        subtitle: n.description,
        route: `#/${n.id}`,
        keywords: `${n.label} ${n.description} ${n.moduleTag}`.toLowerCase(),
      })
    }
    for (const u of USE_CASES) {
      hits.push({
        id: `uc-${u.id}`,
        type: 'Use Case',
        title: `#${u.number} ${u.title}`,
        subtitle: `${u.level} · ${u.monetizationType} — ${u.tagline}`,
        route: `#/use-cases/${u.id}`,
        keywords: `${u.title} ${u.tagline} ${u.whoItHelps} ${u.requiredTools.join(' ')} ${u.bundledSkills.join(' ')}`.toLowerCase(),
      })
    }
    for (const s of CUSTOM_SKILLS) {
      hits.push({
        id: `cskill-${s.id}`,
        type: 'Custom Skill',
        title: `/${s.name} — ${s.title}`,
        subtitle: s.summary,
        route: '#/skills',
        keywords: `${s.name} ${s.title} ${s.summary} ${s.category} ${s.purpose}`.toLowerCase(),
      })
    }
    for (const s of OFFICIAL_SKILLS_HIGHLIGHTS) {
      hits.push({
        id: `oskill-${s.name}`,
        type: 'Bundled Skill',
        title: `/${s.name} (${s.tier})`,
        subtitle: s.summary,
        route: '#/skills',
        keywords: `${s.name} ${s.path} ${s.category} ${s.summary}`.toLowerCase(),
      })
    }
    for (const r of RESOURCE_ASSETS) {
      hits.push({
        id: `res-${r.id}`,
        type: 'Resource',
        title: r.title,
        subtitle: `${r.category} — ${r.description}`,
        route: '#/resources',
        keywords: `${r.title} ${r.category} ${r.description} ${r.metadata.targetFile}`.toLowerCase(),
      })
    }
    for (const d of DIAGNOSTIC_FLOWS) {
      hits.push({
        id: `diag-${d.id}`,
        type: 'Troubleshooting',
        title: d.symptom,
        subtitle: `${d.category} — ${d.quickSummary}`,
        route: '#/troubleshooting',
        keywords: `${d.symptom} ${d.category} ${d.quickSummary}`.toLowerCase(),
      })
    }
    for (const g of GLOSSARY_TERMS) {
      hits.push({
        id: `gl-${g.term}`,
        type: 'Glossary',
        title: g.term,
        subtitle: g.plainEnglish,
        route: '#/glossary',
        keywords: `${g.term} ${g.category} ${g.plainEnglish} ${g.analogy ?? ''}`.toLowerCase(),
      })
    }
    return hits
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return corpus.slice(0, 10)
    const tokens = q.split(/\s+/).filter(Boolean)
    return corpus
      .filter((item) => tokens.every((t) => item.keywords.includes(t)))
      .slice(0, 20)
  }, [corpus, query])

  if (!open) return null

  const iconFor = (type: SearchHit['type']) => {
    switch (type) {
      case 'Module':
        return <BookOpen className="w-4 h-4" />
      case 'Use Case':
        return <Briefcase className="w-4 h-4" />
      case 'Custom Skill':
      case 'Bundled Skill':
        return <FileCode2 className="w-4 h-4" />
      case 'Troubleshooting':
        return <Wrench className="w-4 h-4" />
      default:
        return <HelpCircle className="w-4 h-4" />
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh] no-print"
      style={{ backgroundColor: 'rgba(15, 20, 18, 0.55)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Search the Hermes Agent Field Guide"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-strong)' }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, commands, UGC, ffmpeg, Bot Mode, glossary..."
            aria-label="Search query"
            className="flex-1 bg-transparent border-none text-base outline-none"
            style={{ color: 'var(--ink-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg cursor-pointer"
            style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--bg-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 px-4 text-center text-sm" style={{ color: 'var(--ink-muted)' }}>
              <p className="font-semibold mb-1" style={{ color: 'var(--ink-primary)' }}>
                No matches for “{query}”
              </p>
              <p className="m-0">Try simpler keywords like <code>install</code>, <code>bot</code>, <code>docker</code>, <code>ugc</code>, <code>video</code>, or <code>memory</code>.</p>
            </div>
          ) : (
            <ul className="list-none m-0 p-0 space-y-1">
              {results.map((hit) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onJump(hit.route)
                      onClose()
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left cursor-pointer transition-colors hover:opacity-95"
                    style={{ backgroundColor: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
                  >
                    <span className="shrink-0 p-2 rounded-lg" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      {iconFor(hit.type)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-semibold text-sm truncate" style={{ color: 'var(--ink-primary)' }}>
                          {hit.title}
                        </span>
                        <span
                          className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded shrink-0"
                          style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-muted)' }}
                        >
                          {hit.type}
                        </span>
                      </span>
                      <span className="block text-xs truncate mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                        {hit.subtitle}
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          className="px-4 py-2 text-[11px] flex items-center justify-between border-t"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-muted)', color: 'var(--ink-muted)' }}
        >
          <span>100% local instant search — nothing leaves your browser.</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  )
}
