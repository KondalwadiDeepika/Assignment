import { useState } from 'react'

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 style={{ fontSize: 14, fontWeight: 600 }}>{title}</h4>
      <ul style={{ marginTop: 16, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(item => (
          <li key={item.label}>
            <a
              href={item.href}
              style={{
                fontSize: 14,
                color: 'var(--muted)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--fg)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubscribe = () => {
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setMessage('Please enter a valid email address to subscribe.')
      return
    }
    setMessage(`Thanks, ${trimmed}! You're on the list for our next update.`)
    setEmail('')
  }

  return (
    <section style={{ background: 'var(--cream)', position: 'relative', overflow: 'hidden' }}>
      {/* Purple triangle decoration */}
      <div
        style={{
          position: 'absolute',
          right: '15%',
          top: 64,
          width: 96,
          height: 96,
          background: 'var(--purple)',
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
        }}
      />

      <div
        style={{
          maxWidth: 1152,
          margin: '0 auto',
          padding: '80px 24px 48px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Subscribe to our newsletter</h2>
        <p style={{ marginTop: 16, fontSize: 14, color: 'var(--muted)' }}>
          To make your stay special and even more memorable
        </p>

        <div
          style={{
            display: 'flex',
            gap: 12,
            maxWidth: 480,
            margin: '32px auto 0',
            flexWrap: 'wrap',
          }}
        >
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
            placeholder="Enter your email"
            style={{
              flex: 1,
              minWidth: 200,
              borderRadius: 999,
              border: '1px solid oklch(0.16 0.01 60 / 0.15)',
              background: 'var(--bg)',
              padding: '12px 16px',
              fontSize: 14,
              color: 'var(--fg)',
              outline: 'none',
            }}
          />
          <button
            onClick={handleSubscribe}
            style={{
              borderRadius: 999,
              background: 'var(--fg)',
              color: 'var(--bg)',
              border: 'none',
              padding: '12px 32px',
              fontSize: 14,
              fontWeight: 500,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            Subscribe Now
          </button>
        </div>

        {message && (
          <p style={{ marginTop: 16, fontSize: 14, color: 'var(--fg)' }}>{message}</p>
        )}
      </div>

      <footer style={{ borderTop: '1px solid oklch(0.16 0.01 60 / 0.15)' }}>
        <div
          style={{
            maxWidth: 1152,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 40,
            padding: '48px 24px',
          }}
        >
          <FooterCol
            title="Company"
            items={[
              { label: 'Home', href: '#home' },
              { label: 'Studio', href: '#studio' },
              { label: 'Services', href: '#services' },
              { label: 'Contact', href: '#contact' },
            ]}
          />
          <FooterCol
            title="Terms & Policies"
            items={[
              { label: 'Privacy Policy', href: '#faqs' },
              { label: 'Terms & Conditions', href: '#faqs' },
              { label: 'Explore', href: '#services' },
              { label: 'Accessibility', href: '#contact' },
            ]}
          />
          <FooterCol
            title="Follow Us"
            items={[
              { label: 'Instagram', href: '#contact' },
              { label: 'LinkedIn', href: '#contact' },
              { label: 'YouTube', href: '#services' },
              { label: 'Twitter', href: '#faqs' },
            ]}
          />
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 600 }}>Contact</h4>
            <p
              style={{
                marginTop: 16,
                fontSize: 14,
                lineHeight: 1.7,
                color: 'var(--muted)',
              }}
            >
              1498w Fluton str. STE
              <br />
              2D Chicago, IL 63867.
            </p>
            <p style={{ marginTop: 12, fontSize: 14, color: 'var(--muted)' }}>(123) 456789000</p>
            <p style={{ marginTop: 4, fontSize: 14, color: 'var(--muted)' }}>
              info@elementum.com
            </p>
          </div>
        </div>

        <p
          style={{
            paddingBottom: 32,
            textAlign: 'center',
            fontSize: 12,
            color: 'var(--muted)',
          }}
        >
          ©2023 Elementum. All rights reserved
        </p>
      </footer>
    </section>
  )
}
