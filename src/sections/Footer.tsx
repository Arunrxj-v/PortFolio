import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-identity">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true" />
            {site.name}
          </a>
          <span className="footer-role">Computer engineering & AI</span>
        </div>

        <div className="footer-meta">
          <span>© 2026 {site.name}</span>
          <span>Designed and built by me</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
