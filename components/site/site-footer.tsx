import { navItems } from './nav-items'

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-brand">
              AC <span>Studio</span>
            </p>
            <p className="footer-text">Independent game studio and creators of Legend of Ario.</p>
            {/* TODO: Add contact details here, e.g. <a href="mailto:hello@example.com">hello@example.com</a> */}
          </div>
          <nav aria-label="Footer navigation">
            <ul className="footer-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-bottom">&copy; 2026 AC Studio. All rights reserved.</p>
      </div>
    </footer>
  )
}
