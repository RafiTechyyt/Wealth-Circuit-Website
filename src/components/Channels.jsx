import { useEffect, useRef } from 'react'

const channels = [
  {
    name: 'YouTube',
    handle: '@wealth_circuit · 32K subs',
    description: 'Trading strategies, market breakdowns, airdrop tutorials, and live analysis.',
    url: 'https://youtube.com/@wealth_circuit',
    color: '#FF0000',
    gradient: 'linear-gradient(135deg, #FF0000, #CC0000)',
    icon: '▶'
  },
  {
    name: 'Telegram — Public Channel',
    handle: 't.me/wealthcircuit · 14K members',
    description: 'All updates, news, trade ideas, and crypto insights. The main hub of Wealth Circuit.',
    url: 'https://t.me/wealthcircuit',
    color: '#0088cc',
    gradient: 'linear-gradient(135deg, #0088cc, #006699)',
    icon: '✈'
  },
  {
    name: 'Instagram',
    handle: '@wealth_circuit_ · 4.1K followers',
    description: 'Trading visuals, charts, quick analysis, and community highlights.',
    url: 'https://www.instagram.com/wealth_circuit_/',
    color: '#E4405F',
    gradient: 'linear-gradient(135deg, #E4405F, #bc2a8d)',
    icon: '◐'
  },
  {
    name: 'X (Twitter)',
    handle: '@wealth_circuit7 · 1.6K followers',
    description: 'Real-time market thoughts, quick setups, and trading snapshots.',
    url: 'https://x.com/wealth_circuit7',
    color: '#ffffff',
    gradient: 'linear-gradient(135deg, #333, #000)',
    icon: '𝕏'
  },
  {
    name: 'LinkedIn',
    handle: '/in/rafi-geek · 3.3K followers',
    description: 'Professional network, trading insights, and ethical hacking content.',
    url: 'https://www.linkedin.com/in/rafi-geek/',
    color: '#0A66C2',
    gradient: 'linear-gradient(135deg, #0A66C2, #004182)',
    icon: 'in'
  },
  {
    name: 'Free Trading Channel',
    handle: 'Contact @WC_PREMIUM',
    description: 'Completely free channel for beginners. Learn real trading, gain experience, and trade alongside me. No signals — just education.',
    url: 'https://t.me/WC_PREMIUM',
    color: '#27A7E7',
    gradient: 'linear-gradient(135deg, #27A7E7, #1a7fa8)',
    icon: '💬'
  },
  {
    name: 'Premium VIP',
    handle: '@wcvip_membership_bot',
    description: 'Exclusive VIP signals, early airdrop entries, private mentorship, and premium analysis.',
    url: 'https://t.me/wcvip_membership_bot',
    color: '#D4A853',
    gradient: 'var(--gold-gradient)',
    icon: '◈',
    premium: true
  }
]

export default function Channels() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          el.querySelectorAll('.channel-card').forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 120)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const cards = document.querySelectorAll('.channel-card')
    const onMove = (e, card) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      card.style.setProperty('--rx', (((y - centerY) / centerY) * -4) + 'deg')
      card.style.setProperty('--ry', (((x - centerX) / centerX) * 4) + 'deg')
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
    <section id="channels" className="section channels">
      <div className="container" ref={ref}>
        <div className="channels-header fade-in">
          <span className="section-label">Our Network</span>
          <h2 className="section-title">
            Connect Across <span className="gold-text">Every Platform</span>
          </h2>
          <p className="section-subtitle">
            Choose your channel. Every platform delivers value — but the depth grows as you level up.
          </p>
        </div>

        <div className="channels-grid">
          {channels.map((ch, i) => (
            <a
              key={i}
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`channel-card ${ch.premium ? 'premium full-span' : ''} dir-${i % 3 === 0 ? 'left' : i % 3 === 1 ? 'right' : 'up'}`}
            >
              <div className="channel-icon-wrap" style={{ background: ch.gradient }}>
                <span className="channel-icon">{ch.icon}</span>
              </div>
              <div className="channel-info">
                <h3 className="channel-name">
                  {ch.name}
                  {ch.premium && <span className="premium-badge">VIP</span>}
                </h3>
                <span className="channel-handle">{ch.handle}</span>
                <p className="channel-desc">{ch.description}</p>
              </div>
              <div className="channel-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .channels-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .channels-header .section-subtitle {
          margin: 0 auto;
        }

        .channels-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .channel-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 28px;
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 8px;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          opacity: 0;
          transform: translateY(40px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transform-style: preserve-3d;
          will-change: transform;
        }

        .channel-card.dir-left {
          transform: translateX(-60px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .channel-card.dir-right {
          transform: translateX(60px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .channel-card.dir-up {
          transform: translateY(60px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .channel-card.visible {
          opacity: 1;
          transform: translateX(0) translateY(0) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
        }

        .channel-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .channel-icon {
          font-size: 1.25rem;
          color: #fff;
        }

        .channel-info {
          flex: 1;
          min-width: 0;
        }

        .channel-name {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 2px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .premium-badge {
          font-family: var(--font-body);
          font-size: 0.65rem;
          font-weight: 700;
          padding: 2px 10px;
          background: var(--gold-gradient);
          color: var(--bg-primary);
          border-radius: 50px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .channel-handle {
          font-size: 0.8rem;
          color: var(--gold);
          margin-bottom: 6px;
          display: block;
        }

        .channel-desc {
          font-size: 0.825rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .channel-arrow {
          color: var(--text-muted);
          transition: color 0.3s ease, transform 0.3s ease;
          flex-shrink: 0;
        }

        .channel-card:hover .channel-arrow {
          color: var(--gold);
          transform: translateX(4px);
        }

        .channel-card.full-span {
          grid-column: 1 / -1;
          max-width: 100%;
        }

        @media (max-width: 968px) {
          .channels-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .channel-card.full-span {
            grid-column: 1 / -1;
          }
          .channel-card.dir-left,
          .channel-card.dir-right,
          .channel-card.dir-up {
            transform: translateY(20px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          }
          .channel-card.visible.dir-left,
          .channel-card.visible.dir-right,
          .channel-card.visible.dir-up {
            transform: translateX(0) translateY(0) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          }
        }

        @media (max-width: 600px) {
          .channels-grid {
            grid-template-columns: 1fr;
            max-width: 420px;
            margin: 0 auto;
          }
          .channel-card {
            padding: 20px 16px;
          }
          .channel-card.dir-left,
          .channel-card.dir-right,
          .channel-card.dir-up {
            transform: translateY(15px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          }
          .channel-icon-wrap {
            width: 44px;
            height: 44px;
          }
          .channel-icon {
            font-size: 1rem;
          }
          .channel-name {
            font-size: 0.95rem;
          }
          .channel-desc {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </section>
  )
}
