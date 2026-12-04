import React, { useState } from 'react'
import {
  BookMarked,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Menu,
  Moon,
  Printer,
  RotateCcw,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { COURSE_ORDER, NAV_ITEMS, PACING_ROUTES } from '../data/navigation'
import { HERMES_LATEST_VERSION, RESEARCH_DATE } from '../data/sources'
import type { GuideProgressState, PacingMode, SectionId } from '../types'

interface LayoutProps {
  activeSection: SectionId
  onNavigate: (section: SectionId) => void
  state: GuideProgressState
  storageWarning: boolean
  onSetPacing: (p: PacingMode) => void
  onToggleTheme: () => void
  onToggleFocus: () => void
  onOpenSearch: () => void
  onResetProgress: () => void
  children: React.ReactNode
}

export function Layout({
  activeSection,
  onNavigate,
  state,
  storageWarning,
  onSetPacing,
  onToggleTheme,
  onToggleFocus,
  onOpenSearch,
  onResetProgress,
  children,
}: LayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const completedModules = COURSE_ORDER.filter((id) => state.completedSections[id]).length
  const pct = Math.round((completedModules / COURSE_ORDER.length) * 100)
  const totalChecks = Object.keys(state.checkedItems).length

  const activeRouteInfo = PACING_ROUTES[state.pacing]

  const renderNavList = (closeOnPick = false) => (
    <nav aria-label="Field guide navigation" className="space-y-1">
      <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
        Learning Path
      </div>
      {NAV_ITEMS.filter((i) => i.id === 'home' || i.isCourseModule).map((item) => {
        const isActive = activeSection === item.id
        const isDone = Boolean(state.completedSections[item.id])
        const inPacing = item.routesIncluded.includes(state.pacing)
        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => {
              onNavigate(item.id)
              if (closeOnPick) setMobileNavOpen(false)
            }}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-sm cursor-pointer transition-colors"
            style={{
              backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--ink-primary)',
              fontWeight: isActive ? 700 : 500,
              opacity: inPacing || isActive ? 1 : 0.68,
            }}
          >
            <span className="truncate flex items-center gap-2">
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--success)' }} aria-label="Completed" />
              ) : (
                <span
                  className="w-2 h-2 rounded-full shrink-0 ml-1 mr-1"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--accent)'
                      : inPacing
                        ? 'var(--border-strong)'
                        : 'var(--border-subtle)',
                  }}
                  aria-hidden="true"
                />
              )}
              <span className="truncate">{item.label}</span>
            </span>
            <span className="text-[11px] shrink-0" style={{ color: 'var(--ink-muted)' }}>
              {item.estMinutes}m
            </span>
          </button>
        )
      })}

      <div className="px-2 pt-4 pb-1 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
        References
      </div>
      {NAV_ITEMS.filter((i) => i.id !== 'home' && !i.isCourseModule).map((item) => {
        const isActive = activeSection === item.id
        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => {
              onNavigate(item.id)
              if (closeOnPick) setMobileNavOpen(false)
            }}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-sm cursor-pointer transition-colors"
            style={{
              backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              color: isActive ? 'var(--accent)' : 'var(--ink-secondary)',
              fontWeight: isActive ? 700 : 500,
            }}
          >
            <span className="truncate">{item.label}</span>
            <BookMarked className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
          </button>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link no-print">
        Skip to main content
      </a>

      {/* Print-only header */}
      <div className="print-only pb-4 mb-6 border-b border-gray-300">
        <p className="text-xs text-gray-600 m-0">
          Hermes Agent Field Guide · Target release: {HERMES_LATEST_VERSION} · Researched {RESEARCH_DATE} · Printed from browser
        </p>
      </div>

      {/* Top utility header */}
      <header
        className="sticky top-0 z-30 h-14 px-3 sm:px-5 flex items-center justify-between gap-2 border-b no-print"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-lg cursor-pointer"
            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-sm text-white shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-hidden="true"
            >
              H
            </span>
            <span className="min-w-0">
              <span className="font-extrabold text-sm sm:text-base block truncate" style={{ color: 'var(--ink-primary)' }}>
                Hermes Agent Guide
              </span>
              <span className="hidden sm:block text-[11px] leading-none" style={{ color: 'var(--ink-muted)' }}>
                {HERMES_LATEST_VERSION} · Verified {RESEARCH_DATE}
              </span>
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
            aria-label="Search guide (Control or Command K)"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Search</span>
            <kbd
              className="hidden md:inline text-[10px] px-1.5 py-0.5 rounded font-mono"
              style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleFocus}
            title={state.focusMode ? 'Show sidebar navigation' : 'Focus mode: hide sidebar while reading'}
            aria-pressed={state.focusMode}
            className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: state.focusMode ? 'var(--accent-soft)' : 'var(--bg-muted)',
              color: state.focusMode ? 'var(--accent)' : 'var(--ink-secondary)',
              border: `1px solid ${state.focusMode ? 'var(--accent-border)' : 'var(--border-subtle)'}`,
            }}
          >
            {state.focusMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {state.focusMode ? 'Show nav' : 'Focus'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            title="Print this page or Save as PDF via your browser"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Print / PDF</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={state.theme === 'dark' ? 'Switch to warm light theme' : 'Switch to calm dark theme'}
            title={state.theme === 'dark' ? 'Warm light mode' : 'Calm dark mode'}
            className="p-2 rounded-lg cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-muted)',
              color: 'var(--ink-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {storageWarning && (
        <div
          className="px-4 py-2 text-xs text-center no-print"
          style={{ backgroundColor: 'var(--caution-soft)', color: 'var(--caution)' }}
          role="status"
        >
          Your browser blocked localStorage — checklists still work during this visit, but won’t persist after reload.
        </div>
      )}

      <div className="flex-1 flex min-w-0">
        {/* Desktop Sidebar */}
        {!state.focusMode && (
          <aside
            className="hidden lg:flex flex-col w-72 shrink-0 border-r no-print sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto p-4 justify-between gap-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="space-y-5">
              {/* Calm progress card */}
              <div className="muted-card p-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    Your progress
                  </span>
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {completedModules}/{COURSE_ORDER.length} modules
                  </span>
                </div>
                <div
                  className="w-full h-1.5 rounded-full overflow-hidden mb-2"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: pct === 100 ? 'var(--success)' : 'var(--accent)' }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span style={{ color: 'var(--ink-muted)' }}>
                    {totalChecks} checklist item{totalChecks === 1 ? '' : 's'} checked
                  </span>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen((o) => !o)}
                    className="inline-flex items-center gap-1 underline cursor-pointer"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Lock className="w-3 h-3" /> Local only
                  </button>
                </div>

                {privacyOpen && (
                  <div
                    className="mt-2.5 pt-2.5 border-t text-[11px] space-y-2"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
                  >
                    <p className="m-0 leading-snug">
                      Zero tracking, zero login, zero analytics. Progress saves solely inside your browser’s{' '}
                      <code>localStorage</code>.
                    </p>
                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="inline-flex items-center gap-1 font-semibold px-2 py-1 rounded cursor-pointer"
                        style={{
                          backgroundColor: 'var(--danger-soft)',
                          color: 'var(--danger)',
                          border: '1px solid var(--danger-border)',
                        }}
                      >
                        <RotateCcw className="w-3 h-3" /> Reset all progress
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onResetProgress()
                            setConfirmReset(false)
                            setPrivacyOpen(false)
                          }}
                          className="font-semibold px-2 py-1 rounded text-white cursor-pointer"
                          style={{ backgroundColor: 'var(--danger)' }}
                        >
                          Confirm reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="px-2 py-1 rounded cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-primary)' }}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Pacing selector */}
              <div>
                <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Pacing route
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  {(['5min', 'quickstart', 'deepdive'] as PacingMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onSetPacing(mode)}
                      aria-pressed={state.pacing === mode}
                      className="text-[11px] font-semibold py-1.5 px-1 rounded-lg cursor-pointer transition-colors"
                      style={{
                        backgroundColor: state.pacing === mode ? 'var(--bg-surface)' : 'transparent',
                        color: state.pacing === mode ? 'var(--accent)' : 'var(--ink-muted)',
                        boxShadow: state.pacing === mode ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                      }}
                    >
                      {mode === '5min' ? '5 min' : mode === 'quickstart' ? 'Quick' : 'Deep'}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] px-2 mt-1.5 mb-0 leading-snug" style={{ color: 'var(--ink-muted)' }}>
                  {activeRouteInfo.duration} · highlights key stops; nothing is locked.
                </p>
              </div>

              {renderNavList(false)}
            </div>

            <div className="text-[11px] pt-3 border-t" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}>
              Independent educational guide. Not affiliated with Nous Research. No income guaranteed.
            </div>
          </aside>
        )}

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden flex no-print"
            style={{ backgroundColor: 'rgba(15, 20, 18, 0.55)' }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileNavOpen(false)
            }}
          >
            <div
              className="w-80 max-w-[88vw] h-full overflow-y-auto p-4 flex flex-col justify-between gap-6"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-base">Hermes Agent Guide</span>
                  <button
                    type="button"
                    onClick={() => setMobileNavOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 rounded-lg cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-muted)' }}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  {(['5min', 'quickstart', 'deepdive'] as PacingMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onSetPacing(mode)}
                      className="text-xs font-semibold py-1.5 rounded-lg cursor-pointer"
                      style={{
                        backgroundColor: state.pacing === mode ? 'var(--bg-surface)' : 'transparent',
                        color: state.pacing === mode ? 'var(--accent)' : 'var(--ink-muted)',
                      }}
                    >
                      {mode === '5min' ? '5 min' : mode === 'quickstart' ? 'Quick' : 'Deep'}
                    </button>
                  ))}
                </div>

                {renderNavList(true)}
              </div>

              <div className="space-y-2 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false)
                    window.print()
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}
                >
                  <Printer className="w-4 h-4" /> Print / Save as PDF
                </button>
                <p className="text-[11px] m-0" style={{ color: 'var(--ink-muted)' }}>
                  Progress saves locally in your browser only.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main reading area */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-7 sm:py-10 mx-auto w-full"
          style={{ maxWidth: state.focusMode ? '880px' : '1020px' }}
        >
          {children}
        </main>
      </div>
    </div>
  )
}
