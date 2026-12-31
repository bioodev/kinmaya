import { useCallback, useEffect, useState } from 'react'
import { ViewMode } from '../types/navigation'

export const VIEWS: ViewMode[] = [
  'sync',
  'calculator',
  'advanced',
  'chart',
  'compatibility',
  'ai',
  'profile',
  'dreamspell',
]

const DEFAULT_VIEW: ViewMode = 'sync'

/** Lee la vista desde `location.hash` (`#/calculator`); cualquier otro valor cae en la portada. */
function readView(): ViewMode {
  const slug = window.location.hash.replace(/^#\/?/, '')
  return (VIEWS as string[]).includes(slug) ? (slug as ViewMode) : DEFAULT_VIEW
}

export function viewHref(view: ViewMode): string {
  return `#/${view}`
}

/**
 * Sincroniza la vista actual con la URL (hash). Cada vista es enlazable y el botón
 * Atrás/Adelante funciona sin necesidad de un router ni de reglas de servidor.
 */
export function useHashView(): [ViewMode, (view: ViewMode) => void] {
  const [view, setView] = useState<ViewMode>(readView)

  useEffect(() => {
    const onHashChange = () => setView(readView())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((next: ViewMode) => {
    if (window.location.hash !== viewHref(next)) window.location.hash = viewHref(next)
    else setView(next)
  }, [])

  return [view, navigate]
}
