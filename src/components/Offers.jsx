import { useState } from 'react'
import { OFFERS } from '../data'

export default function Offers({ selectedOffer, onSelectOffer }) {
  const active = selectedOffer ?? OFFERS[0]

  return (
    <section style={{ maxWidth: 1152, margin: '0 auto', padding: '80px 24px 112px' }}>
      <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
        What we <span className="highlight-mint">can</span> offer you!
      </h2>

      <div style={{ marginTop: 48, borderTop: '1px solid var(--fg)' }}>
        {OFFERS.map(o => {
          const isSelected = o.title === active.title
          return (
            <button
              key={o.title}
              onClick={() => onSelectOffer(o)}
              style={{
                display: 'grid',
                gridTemplateColumns: '3fr 8fr 1fr',
                gap: 16,
                alignItems: 'center',
                width: '100%',
                background: isSelected ? 'oklch(0.9 0.06 150 / 0.2)' : 'none',
                border: 'none',
                borderBottom: '1px solid var(--fg)',
                padding: '40px 0',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => {
                if (!isSelected) e.currentTarget.style.background = 'oklch(0.9 0.06 150 / 0.3)'
              }}
              onMouseLeave={e => {
                if (!isSelected) e.currentTarget.style.background = 'none'
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--muted)',
                  whiteSpace: 'pre-line',
                  lineHeight: 1.5,
                }}
              >
                {o.sub}
              </div>
              <div style={{ fontSize: 'clamp(1.25rem, 3vw, 2.25rem)', color: 'var(--fg)' }}>
                {o.title}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <span style={{ fontSize: 24 }}>→</span>
              </div>
            </button>
          )
        })}
      </div>

      <article
        style={{
          marginTop: 32,
          borderRadius: 24,
          border: '1px solid oklch(0.16 0.01 60 / 0.1)',
          background: 'var(--card)',
          padding: 32,
          boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        }}
      >
        <p
          style={{
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.25em',
            color: 'var(--muted)',
          }}
        >
          Selected focus
        </p>
        <h3 style={{ marginTop: 8, fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' }}>{active.title}</h3>
        <p
          style={{
            marginTop: 12,
            maxWidth: 640,
            fontSize: 14,
            lineHeight: 1.7,
            color: 'var(--muted)',
          }}
        >
          {active.detail}
        </p>
        <button
          onClick={() => onSelectOffer(active)}
          style={{
            marginTop: 24,
            borderRadius: 999,
            background: 'var(--fg)',
            color: 'var(--bg)',
            border: 'none',
            padding: '10px 20px',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Explore this path
        </button>
      </article>
    </section>
  )
}
