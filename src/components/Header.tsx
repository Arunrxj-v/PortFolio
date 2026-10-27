import { useEffect, useRef, useState } from 'react'
import { navItems, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'

const sectionIds = navItems.map((item) => item.href.slice(1))

export function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const firstLink = panelRef.current?.querySelector<HTMLElement>('a')
    firstLink?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 721px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Arunraj V, back to top">
            <span className="brand-mark" aria-hidden="true" />
            Arunraj V
          </a>
  
          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              )
            })}
            <a
              className="nav-external"
              href={site.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </nav>
  
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-label">{open ? 'Close' : 'Menu'}</span>
            <span
              className={`menu-icon${open ? ' is-open' : ''}`}
              aria-hidden="true"
            >
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        ref={panelRef}
        id="mobile-menu"
        className={`mobile-menu${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        <div className="shell mobile-menu-inner">
          <nav aria-label="Mobile">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                <span className="mobile-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}
            <div className="mobile-menu-footer">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}
