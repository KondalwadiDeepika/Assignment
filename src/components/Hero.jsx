import Avatar from './Avatar'
import { PORTRAITS } from '../data'

export default function Hero() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', paddingBottom: 96, paddingTop: 24 }}>
      {/* Decorative squiggle */}
      <svg
        style={{ position: 'absolute', left: 8, top: 160, width: 32, height: 240 }}
        viewBox="0 0 80 240"
        fill="none"
      >
        <path
          d="M20 10 C 60 60, 0 120, 40 180 S 20 230, 60 230"
          stroke="oklch(0.78 0.13 15)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M40 30 C 0 80, 60 140, 20 200"
          stroke="oklch(0.2 0.01 60)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Purple triangle */}
      <div
        style={{
          position: 'absolute',
          right: 32,
          top: 208,
          width: 128,
          height: 128,
          background: 'var(--purple)',
          clipPath: 'polygon(0 100%, 100% 100%, 100% 0)',
          borderRadius: '0 0 100% 0',
        }}
      />

      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', maxWidth: 900, margin: '0 auto' }}>
          The <span className="underline-yellow">thinkers</span> and doers were{' '}
          <span className="highlight-pink">changing</span> the{' '}
          <span className="highlight-mint">status</span> Quo with
        </h1>
        <p
          style={{
            marginTop: 32,
            maxWidth: 480,
            margin: '32px auto 0',
            fontSize: 14,
            lineHeight: 1.7,
            color: 'var(--muted)',
          }}
        >
          We are a team of strategists, designers, communicators, researchers. Together, we believe
          that progress only happens when you refuse to play things safe.
        </p>

        {/* Avatar collage */}
        <div style={{ position: 'relative', height: 460, marginTop: 64 }}>
          <Avatar src={PORTRAITS[0]} size={120} style={{ left: '6%', top: '55%' }} />
          <Avatar src={PORTRAITS[1]} size={100} style={{ left: '20%', top: '30%' }} />
          <Avatar src={PORTRAITS[2]} size={150} style={{ left: '30%', top: '5%' }} />
          <Avatar src={PORTRAITS[3]} size={110} style={{ left: '42%', top: '50%' }} />
          <Avatar src={PORTRAITS[4]} size={140} style={{ left: '54%', top: '10%' }} />
          <Avatar src={PORTRAITS[5]} size={120} style={{ left: '66%', top: '40%' }} />
          <Avatar src={PORTRAITS[6]} size={140} style={{ right: '10%', top: '5%' }} />
          <Avatar src={PORTRAITS[7]} size={110} style={{ right: '2%', top: '45%' }} />
        </div>
      </div>
    </section>
  )
}
