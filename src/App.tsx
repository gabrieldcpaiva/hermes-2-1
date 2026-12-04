import { useCallback, useEffect, useState } from 'react'
import { Layout } from './components/Layout'
import { SearchModal } from './components/SearchModal'
import { NAV_ITEMS } from './data/navigation'
import { USE_CASE_BY_ID } from './data/useCases'
import { useGuideState } from './hooks/useGuideState'
import { HomeView } from './sections/HomeView'
import { StartHereView } from './sections/StartHereView'
import { InstallView } from './sections/InstallView'
import { ConfigureView } from './sections/ConfigureView'
import { SkillsView } from './sections/SkillsView'
import { UseCasesView } from './sections/UseCasesView'
import { ResourcesView } from './sections/ResourcesView'
import { TroubleshootingView } from './sections/TroubleshootingView'
import { GlossaryView } from './sections/GlossaryView'
import { SourcesView } from './sections/SourcesView'
import type { SectionId } from './types'

const VALID_SECTIONS = new Set<SectionId>(NAV_ITEMS.map((n) => n.id))

function parseHash(): { section: SectionId; subId: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim()
  if (!raw) return { section: 'home', subId: null }
  const [first, second] = raw.split('/')
  if (VALID_SECTIONS.has(first as SectionId)) {
    return { section: first as SectionId, subId: second ?? null }
  }
  return { section: 'home', subId: null }
}

export default function App() {
  const [route, setRoute] = useState<{ section: SectionId; subId: string | null }>(parseHash)
  const [searchOpen, setSearchOpen] = useState(false)

  const {
    state,
    storageWarning,
    setPacing,
    toggleCheck,
    clearChecklist,
    toggleSectionComplete,
    recordVisit,
    toggleTheme,
    toggleFocusMode,
    dismissResumeBanner,
    resetAllProgress,
  } = useGuideState()

  // Sync hash changes (browser back/forward)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Keyboard shortcut Cmd/Ctrl + K for instant search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Record "Where was I?" visit locally
  useEffect(() => {
    const navMeta = NAV_ITEMS.find((n) => n.id === route.section)
    const uc = route.section === 'use-cases' && route.subId ? USE_CASE_BY_ID[route.subId] : undefined
    const label = uc ? `Use Case #${uc.number}: ${uc.shortTitle}` : (navMeta?.label ?? 'Overview')
    const hash = uc ? `#/use-cases/${uc.id}` : `#/${route.section}`
    recordVisit(route.section, hash, label)
  }, [route.section, route.subId, recordVisit])

  const navigate = useCallback((section: SectionId) => {
    const target = `#/${section}`
    if (window.location.hash !== target) {
      window.location.hash = target
    } else {
      setRoute({ section, subId: null })
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  const selectUseCase = useCallback((id: string | null) => {
    window.location.hash = id ? `#/use-cases/${id}` : '#/use-cases'
  }, [])

  const jumpHash = useCallback((hash: string) => {
    window.location.hash = hash
  }, [])

  return (
    <>
      <Layout
        activeSection={route.section}
        onNavigate={navigate}
        state={state}
        storageWarning={storageWarning}
        onSetPacing={setPacing}
        onToggleTheme={toggleTheme}
        onToggleFocus={toggleFocusMode}
        onOpenSearch={() => setSearchOpen(true)}
        onResetProgress={resetAllProgress}
      >
        {route.section === 'home' && (
          <HomeView
            state={state}
            onNavigate={navigate}
            onJumpHash={jumpHash}
            onSelectPacing={setPacing}
            onDismissResume={dismissResumeBanner}
          />
        )}
        {route.section === 'start' && (
          <StartHereView
            isCompleted={Boolean(state.completedSections.start)}
            onToggleComplete={() => toggleSectionComplete('start')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'install' && (
          <InstallView
            checkedItems={state.checkedItems}
            onToggleCheck={toggleCheck}
            onResetChecklist={clearChecklist}
            isCompleted={Boolean(state.completedSections.install)}
            onToggleComplete={() => toggleSectionComplete('install')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'configure' && (
          <ConfigureView
            checkedItems={state.checkedItems}
            onToggleCheck={toggleCheck}
            onResetChecklist={clearChecklist}
            isCompleted={Boolean(state.completedSections.configure)}
            onToggleComplete={() => toggleSectionComplete('configure')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'skills' && (
          <SkillsView
            checkedItems={state.checkedItems}
            onToggleCheck={toggleCheck}
            isCompleted={Boolean(state.completedSections.skills)}
            onToggleComplete={() => toggleSectionComplete('skills')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'use-cases' && (
          <UseCasesView
            selectedId={route.subId}
            onSelectUseCase={selectUseCase}
            checkedItems={state.checkedItems}
            onToggleCheck={toggleCheck}
            onResetChecklist={clearChecklist}
            isCompleted={Boolean(state.completedSections['use-cases'])}
            onToggleComplete={() => toggleSectionComplete('use-cases')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'resources' && (
          <ResourcesView
            isCompleted={Boolean(state.completedSections.resources)}
            onToggleComplete={() => toggleSectionComplete('resources')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'troubleshooting' && (
          <TroubleshootingView
            isCompleted={Boolean(state.completedSections.troubleshooting)}
            onToggleComplete={() => toggleSectionComplete('troubleshooting')}
            onNavigate={navigate}
          />
        )}
        {route.section === 'glossary' && <GlossaryView onNavigate={navigate} />}
        {route.section === 'sources' && <SourcesView />}
      </Layout>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onJump={jumpHash} />
    </>
  )
}
