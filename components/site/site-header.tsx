import { navItems } from './nav-items'

function NavLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      {navItems.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
        </li>
      ))}
    </ul>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <a className="team-icon" href="#about" aria-label="Meet the team">
          <span className="team-icon__glyph" aria-hidden="true" />
        </a>

        <NavLinks className="nav-links desktop-nav" />

        <details className="mobile-menu">
          <summary aria-label="Toggle navigation menu">
            <span className="hamburger" aria-hidden="true" />
          </summary>
          <NavLinks className="nav-links" />
        </details>
      </nav>
    </header>
  )
}
