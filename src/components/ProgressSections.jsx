function FeatureRow({ reverse = false, title, body, img, shapeColor, onLearnMore }) {
  return (
    <div
      style={{
        maxWidth: 1152,
        margin: '0 auto',
        padding: '80px 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 64,
        alignItems: 'center',
      }}
    >
      <div style={{ order: reverse ? 2 : 1 }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>{title}</h2>
        <p
          style={{
            marginTop: 24,
            maxWidth: 400,
            fontSize: 14,
            lineHeight: 1.7,
            color: 'var(--muted)',
          }}
        >
          {body}
        </p>
        <button
          onClick={onLearnMore}
          style={{
            marginTop: 32,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--fg)',
            padding: 0,
          }}
        >
          <span style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>Read more</span>
          <span style={{ transition: 'transform 0.2s' }}>→</span>
        </button>
      </div>

      <div style={{ position: 'relative', order: reverse ? 1 : 2 }}>
        <div
          style={{
            position: 'absolute',
            left: -16,
            top: -16,
            width: 128,
            height: 128,
            background: shapeColor,
            clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            aspectRatio: '1',
            maxWidth: 400,
            margin: '0 auto',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '8px solid var(--bg)',
            boxShadow: '0 25px 60px -25px rgba(0,0,0,0.4)',
          }}
        >
          <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>
    </div>
  )
}

export default function ProgressSections({ onLearnMore }) {
  return (
    <section id="studio" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Decorative squiggles */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
      >
        <path
          d="M0 200 C 300 100, 500 350, 800 250 S 1200 400, 1200 300"
          stroke="oklch(0.78 0.13 15 / 0.5)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 600 C 300 500, 600 750, 900 600 S 1200 700, 1200 650"
          stroke="oklch(0.78 0.13 15 / 0.4)"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      <FeatureRow
        title={
          <>
            <span className="underline-yellow">Tomorrow</span> should be better than{' '}
            <span className="highlight-mint">today</span>
          </>
        }
        body="We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe."
        img="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80&auto=format&fit=crop"
        shapeColor="oklch(0.72 0.16 25)"
        onLearnMore={onLearnMore}
      />

      <FeatureRow
        reverse
        title={
          <>
            <span className="highlight-mint">See</span> how we can help you{' '}
            <span className="underline-yellow">progress</span>
          </>
        }
        body="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design, digital platforms and social research."
        img="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80&auto=format&fit=crop"
        shapeColor="oklch(0.72 0.16 25)"
        onLearnMore={onLearnMore}
      />
    </section>
  )
}
