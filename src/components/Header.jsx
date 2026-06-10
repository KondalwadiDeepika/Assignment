import { useState } from 'react'
import { NAV } from '../data'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header style={{ position: 'relative', zIndex: 30 }}>
      <nav
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 24px',
        }}
      >
        <a
          href="#home"
          style={{
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            textDecoration: 'none',
            color: 'var(--fg)',
          }}
        >
          Elementum
        </a>

        {/* Desktop nav */}
        <ul
          style={{
            display: 'flex',
            gap: 40,
            listStyle: 'none',
            alignItems: 'center',
          }}
        >
          {NAV.map(item => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: 'none',
                  color: 'var(--fg)',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.6')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger — visible on small screens */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(v => !v)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: 24,
            color: 'var(--fg)',
          }}
          className="hamburger"
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            position: 'absolute',
            insetInline: 0,
            top: '100%',
            zIndex: 40,
            borderTop: '1px solid var(--border)',
            background: 'var(--bg)',
          }}
        >
          <ul style={{ listStyle: 'none', padding: '8px 24px 16px' }}>
            {NAV.map(item => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 0',
                    fontSize: 16,
                    fontWeight: 500,
                    textDecoration: 'none',
                    color: 'var(--fg)',
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hamburger { display: block !important; }
          nav > ul { display: none !important; }
        }
      `}</style>
    </header>
  )
}
