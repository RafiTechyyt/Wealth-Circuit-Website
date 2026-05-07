import { useEffect, useRef } from 'react'
import useCountUp from '../hooks/useCountUp'

const features = [
  {
    icon: '📊',
    title: 'Expert Trading Signals',
    desc: 'Real-time entry and exit signals with detailed analysis. Swing trades, scalps, and long-term setups.'
  },
  {
    icon: '🎯',
    title: 'Premium Airdrops',
    desc: 'Curated airdrop opportunities with step-by-step guides. Maximize your crypto earnings with zero extra cost.'
  },
  {
    icon: '🛡️',
    title: 'Ethical Hacker Mindset',
    desc: 'I approach markets like penetration testing — find the edge, exploit inefficiencies, manage risk. Discipline over emotion.'
  },
  {
    icon: '🤝',
    title: 'Free Trading Education',
    desc: 'A free channel for beginners to learn real trading. No signals, no hype — just knowledge and experience.'
  }
]

export default function About() {
  const ref = useRef(null)
  const [yearsRef, yearsCount] = useCountUp(4, 2000, '+')
  const [signalsRef, signalsCount] = useCountUp(1500, 2500, '+')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          el.querySelectorAll('.feature-card').forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 150)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const cards = document.querySelectorAll('.feature-card')
    const onMove = (e, card) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -4
      const rotateY = ((x - centerX) / centerX) * 4
      card.style.setProperty('--rx', rotateX + 'deg')
      card.style.setProperty('--ry', rotateY + 'deg')
    }
    const onLeave = (_, card) => {
      card.style.setProperty('--rx', '0deg')
      card.style.setProperty('--ry', '0deg')
    }
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => onMove(e, card))
      card.addEventListener('mouseleave', (e) => onLeave(e, card))
    })
    return () => {
      cards.forEach(card => {
        card.removeEventListener('mousemove', (e) => onMove(e, card))
        card.removeEventListener('mouseleave', (e) => onLeave(e, card))
      })
    }
  }, [])

  return (
    <section id="about" className="section about">
      <div className="container" ref={ref}>
        <div className="about-grid fade-in">
          <div className="about-text">
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              <span className="gold-text">Ethical Hacker</span> by Trade. Trader by Choice.
            </h2>
            <p className="section-subtitle">
              I'm Rafi — an ethical hacker who fell down the trading rabbit hole. 
              I apply the same logic I use in penetration testing to financial markets:
              find the pattern, exploit the inefficiency, and manage the risk.
            </p>
            <p className="about-desc">
              Wealth Circuit is where I share my journey. From free educational content for beginners
              to premium VIP signals for experienced traders — every channel serves a purpose.
              No fluff. No get-rich-quick. Just real analysis and real results.
            </p>
          </div>

            <div className="about-stats-compact">
            <div className="compact-stat">
              <span ref={yearsRef} className="compact-number gold-text">{yearsCount}</span>
              <span className="compact-label">Years Active</span>
            </div>
            <div className="compact-stat">
              <span ref={signalsRef} className="compact-number gold-text">{signalsCount}</span>
              <span className="compact-label">Signals Sent</span>
            </div>
            <div className="compact-stat">
              <span className="compact-number gold-text">24/7</span>
              <span className="compact-label">Market Coverage</span>
            </div>
          </div>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className={`feature-card dir-${i % 2 === 0 ? 'left' : 'right'}`} style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 80px;
        }

        .about-desc {
          margin-top: 20px;
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .about-stats-compact {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .compact-stat {
          text-align: center;
          padding: 32px 16px;
          background: var(--bg-card);
          border: 1px solid var(--border-gold);
          border-radius: 8px;
        }

        .compact-number {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 700;
          display: block;
          margin-bottom: 8px;
        }

        .compact-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .feature-card {
          padding: 36px 28px;
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 0;
          transform: translateY(40px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transform-style: preserve-3d;
          will-change: transform;
        }

        .feature-card.dir-left {
          transform: translateX(-60px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .feature-card.dir-right {
          transform: translateX(60px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .feature-card.visible {
          opacity: 1;
          transform: translateX(0) translateY(0) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .feature-card:hover {
          background: var(--bg-card-hover);
          border-color: var(--border-gold-strong);
          transform: translateY(-4px);
          box-shadow: var(--shadow-gold);
        }

        .feature-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 20px;
        }

        .feature-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .feature-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        @media (max-width: 968px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .features-grid {
            grid-template-columns: 1fr;
            max-width: 400px;
            margin: 0 auto;
          }
          .feature-card.dir-left,
          .feature-card.dir-right {
            transform: translateY(20px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          }
          .feature-card.visible.dir-left,
          .feature-card.visible.dir-right {
            transform: translateX(0) translateY(0) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          }
          .about-stats-compact {
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
          }
          .compact-stat {
            padding: 16px 8px;
          }
          .compact-number {
            font-size: 1.25rem;
          }
          .compact-label {
            font-size: 0.65rem;
          }
        }

        @media (max-width: 360px) {
          .about-stats-compact {
            grid-template-columns: 1fr 1fr;
          }
          .about-stats-compact .compact-stat:last-child {
            grid-column: span 2;
          }
        }
      `}</style>
    </section>
  )
}
