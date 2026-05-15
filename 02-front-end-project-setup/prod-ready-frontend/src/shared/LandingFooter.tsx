import { Link } from '@tanstack/react-router'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'GitHub', to: 'https://github.com/noyonalways/full-stack-vibe-to-prod', external: true },
]

const LandingFooter = () => {
  return (
    <footer
      style={{
        padding: '2rem 2rem 1.5rem 2rem',
        background: 'var(--footer-bg, #fafbfc)',
        color: 'var(--footer-fg, #444)',
        borderTop: '1px solid #e5e7eb',
        textAlign: 'center',
      }}
    >
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1rem' }}>
        {footerLinks.map((link) =>
          link.external ? (
            <a
              key={link.label}
              href={link.to}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'inherit',
                textDecoration: 'none',
                transition: 'color .2s',
                fontWeight: 500,
              }}
            >
              {link.label}
            </a>
          ) : (
            <Link
              key={link.label}
              to={link.to}
              style={{
                color: 'inherit',
                textDecoration: 'none',
                transition: 'color .2s',
                fontWeight: 500,
              }}
            >
              {link.label}
            </Link>
          )
        )}
      </nav>
      <div style={{ fontSize: '0.95rem', color: '#888' }}>
        &copy; {new Date().getFullYear()} ProdReady. All rights reserved.
      </div>
    </footer>
  )
}

export default LandingFooter