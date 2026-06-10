import Avatar from './Avatar'
import { PORTRAITS } from '../data'

export default function Testimonials() {
  const ring = [
    { src: PORTRAITS[0], size: 70, style: { left: '6%', top: '8%' } },
    { src: PORTRAITS[1], size: 90, style: { left: '2%', top: '40%' } },
    { src: PORTRAITS[2], size: 110, style: { left: '14%', top: '55%' } },
    { src: PORTRAITS[3], size: 60, style: { left: '20%', bottom: '10%' } },
    { src: PORTRAITS[4], size: 70, style: { right: '20%', top: '5%' } },
    { src: PORTRAITS[5], size: 100, style: { right: '8%', top: '20%' } },
    { src: PORTRAITS[6], size: 70, style: { right: '18%', top: '45%' } },
    { src: PORTRAITS[7], size: 120, style: { right: '4%', bottom: '10%' } },
  ]

  return (
    <section style={{ maxWidth: 1152, margin: '0 auto', padding: '80px 24px 112px' }}>
      <div style={{ maxWidth: 768, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>
          What our customer says <span className="underline-yellow">About Us</span>
        </h2>

        {/* Desktop layout with avatar ring */}
        <div style={{ position: 'relative', marginTop: 64, height: 360 }}>
          {ring.map((p, i) => (
            <Avatar key={i} src={p.src} size={p.size} style={p.style} />
          ))}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: 420,
              borderRadius: 16,
              background: 'oklch(0.93 0.04 145 / 0.7)',
              padding: 32,
              textAlign: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            <div style={{ fontSize: 22, opacity: 0.6, marginBottom: 12 }}>❝</div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'oklch(0.16 0.01 60 / 0.8)' }}>
              Elementum delivered the site with the timeline as they requested. In the end, the
              client found a 50% increase in traffic within days since its launch. They also had an
              impressive ability to use technologies that the company hadn't used, which proved to be
              easy to use and reliable.
            </p>
            <div style={{ fontSize: 22, opacity: 0.6, marginTop: 12, transform: 'rotate(180deg)' }}>
              ❝
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
