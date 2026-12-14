import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ReactLenis } from 'lenis/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { routes } from './routes'
import Layout from './components/Layout'
import { isLite } from '@/lib/lite'

// Sur cellulaire, la barre d'adresse qui apparaît/disparaît ne doit pas
// recalculer toutes les animations de défilement (ça fait « sauter » la page).
ScrollTrigger.config({ ignoreMobileResize: true })

const pages = import.meta.glob('./pages/*.tsx')

function getPageComponent(pageFile: string) {
  const key = `./pages/${pageFile}.tsx`
  const loader = pages[key]
  if (!loader) return null
  return lazy(loader as () => Promise<{ default: React.ComponentType }>)
}

// Ouvre les liens vers d'autres sites dans un nouvel onglet.
function useExternalLinksNewTab() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.target === '_blank') return
      const raw = anchor.getAttribute('href') || ''
      if (!/^(https?:)?\/\//i.test(raw)) return
      try {
        const url = new URL(anchor.href, window.location.href)
        if (url.origin !== window.location.origin) {
          anchor.target = '_blank'
          anchor.rel = 'noopener noreferrer'
        }
      } catch {
        // lien mal formé : on ne touche à rien
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
}

// Défilement adouci (Lenis) seulement sur desktop. Sur cellulaire, le
// défilement natif du téléphone est plus fluide et ne roule pas en continu.
function SmoothScroll({ children }: { children: ReactNode }) {
  if (isLite) return <>{children}</>
  return (
    <ReactLenis root options={{ naiveDimensions: true }}>
      {children}
    </ReactLenis>
  )
}

function App() {
  useExternalLinksNewTab()
  return (
    <SmoothScroll>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-svh bg-background">
            <div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <Routes>
          <Route element={<Layout />}>
            {routes.map((route) => {
              const Page = getPageComponent(route.pageFile)
              if (!Page) return null
              return <Route key={route.path} path={route.path} element={<Page />} />
            })}
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </SmoothScroll>
  )
}

export default App
