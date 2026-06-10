export default function Avatar({ src, size, style = {} }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        border: '4px solid var(--bg)',
        boxShadow: '0 10px 30px -15px rgba(0,0,0,0.35)',
        transition: 'transform 0.5s',
        position: 'absolute',
        flexShrink: 0,
        ...style,
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <img
        src={src}
        alt="Team member"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        loading="lazy"
      />
    </div>
  )
}
