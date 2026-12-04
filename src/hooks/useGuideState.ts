import { useCallback, useEffect, useState } from 'react'
import type { GuideProgressState, PacingMode } from '../types'

const STORAGE_KEY = 'hermes_field_guide_state_v1'

const DEFAULT_STATE: GuideProgressState = {
  pacing: 'quickstart',
  checkedItems: {},
  completedSections: {},
  visitedSections: { home: true },
  lastRoute: '#/home',
  lastRouteLabel: 'Overview & Choose Path',
  lastVisitedAt: null,
  theme: 'light',
  focusMode: false,
  dismissedResumeBanner: false,
}

function loadInitialState(): GuideProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<GuideProgressState>
    return {
      ...DEFAULT_STATE,
      ...parsed,
      checkedItems: parsed.checkedItems && typeof parsed.checkedItems === 'object' ? parsed.checkedItems : {},
      completedSections:
        parsed.completedSections && typeof parsed.completedSections === 'object' ? parsed.completedSections : {},
      visitedSections:
        parsed.visitedSections && typeof parsed.visitedSections === 'object' ? parsed.visitedSections : { home: true },
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function useGuideState() {
  const [state, setState] = useState<GuideProgressState>(loadInitialState)
  const [storageWarning, setStorageWarning] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (state.theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.theme])

  const persist = useCallback((next: GuideProgressState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setStorageWarning(false)
    } catch {
      setStorageWarning(true)
    }
  }, [])

  const updateState = useCallback(
    (updater: (prev: GuideProgressState) => GuideProgressState) => {
      setState((prev) => {
        const next = updater(prev)
        persist(next)
        return next
      })
    },
    [persist],
  )

  const setPacing = useCallback(
    (pacing: PacingMode) => {
      updateState((prev) => ({ ...prev, pacing }))
    },
    [updateState],
  )

  const toggleCheck = useCallback(
    (itemId: string) => {
      updateState((prev) => {
        const nextChecked = { ...prev.checkedItems }
        if (nextChecked[itemId]) {
          delete nextChecked[itemId]
        } else {
          nextChecked[itemId] = true
        }
        return { ...prev, checkedItems: nextChecked }
      })
    },
    [updateState],
  )

  const clearChecklist = useCallback(
    (itemIds: string[]) => {
      updateState((prev) => {
        const nextChecked = { ...prev.checkedItems }
        for (const id of itemIds) {
          delete nextChecked[id]
        }
        return { ...prev, checkedItems: nextChecked }
      })
    },
    [updateState],
  )

  const toggleSectionComplete = useCallback(
    (sectionId: string) => {
      updateState((prev) => {
        const next = { ...prev.completedSections }
        if (next[sectionId]) {
          delete next[sectionId]
        } else {
          next[sectionId] = true
        }
        return { ...prev, completedSections: next }
      })
    },
    [updateState],
  )

  const recordVisit = useCallback(
    (sectionId: string, routeHash: string, label: string) => {
      updateState((prev) => ({
        ...prev,
        visitedSections: { ...prev.visitedSections, [sectionId]: true },
        lastRoute: sectionId === 'home' ? prev.lastRoute : routeHash,
        lastRouteLabel: sectionId === 'home' ? prev.lastRouteLabel : label,
        lastVisitedAt: sectionId === 'home' ? prev.lastVisitedAt : new Date().toISOString(),
        dismissedResumeBanner: sectionId === 'home' ? prev.dismissedResumeBanner : false,
      }))
    },
    [updateState],
  )

  const toggleTheme = useCallback(() => {
    updateState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }))
  }, [updateState])

  const toggleFocusMode = useCallback(() => {
    updateState((prev) => ({ ...prev, focusMode: !prev.focusMode }))
  }, [updateState])

  const dismissResumeBanner = useCallback(() => {
    updateState((prev) => ({ ...prev, dismissedResumeBanner: true }))
  }, [updateState])

  const resetAllProgress = useCallback(() => {
    const fresh: GuideProgressState = {
      ...DEFAULT_STATE,
      theme: state.theme,
    }
    setState(fresh)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh))
    } catch {
      // ignore storage errors on reset
    }
  }, [state.theme])

  return {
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
  }
}
