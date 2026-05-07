import { useEffect, useRef } from 'react'

export default function TextReveal({ text, as: Tag = 'span', className = '', delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const letters = el.querySelectorAll('.tr-letter')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          letters.forEach((l, i) => {
            setTimeout(() => l.classList.add('visible'), delay + i * 40)
          })
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <Tag ref={ref} className={`text-reveal-wrap ${className}`}>
      {[...text].map((char, i) => (
        <span
          key={i}
          className="tr-letter"
          style={{
            display: 'inline-block',
            opacity: 0,
            transform: 'translateY(40px) rotateX(-40deg)',
            transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)`,
            transitionDelay: `${delay + i * 40}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
      <style>{`
        .tr-letter.visible {
          opacity: 1 !important;
          transform: translateY(0) rotateX(0) !important;
        }
      `}</style>
    </Tag>
  )
}
