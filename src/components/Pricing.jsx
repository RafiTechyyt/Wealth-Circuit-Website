import { useEffect, useRef } from 'react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Get started with daily market insights and community access.',
    features: [
      'Public Telegram channel access',
      'Market news & updates',
      'Free trading education',
      'Community chat access',
      'YouTube & Instagram content'
    ],
    cta: 'Join Free',
    url: 'https://t.me/wealthcircuit',
    featured: false
  },
  {
    name: '1 Month',
    price: '29',
    period: 'USDT',
    desc: 'Best for testing the system. Full VIP access for 30 days.',
    features: [
      'High-conviction VIP signals',
      'Early airdrop entries',
      'Private VIP Telegram group',
      'Premium market analysis',
      'Priority support'
    ],
    cta: 'Join via Bot',
    url: 'https://t.me/wcvip_membership_bot',
    featured: false
  },
  {
    name: '3 Months',
    price: '89',
    period: 'USDT',
    desc: 'Better consistency, better results. Most popular plan.',
    features: [
      'Everything in 1 Month, plus:',
      'Exclusive trading strategies',
      'One-on-one mentorship',
      'Personal portfolio review',
      'Extended market coverage'
    ],
    cta: 'Join via Bot 🔥',
    url: 'https://t.me/wcvip_membership_bot',
    featured: true
  },
  {
    name: '6 Months',
    price: '159',
    period: 'USDT',
    desc: 'For serious traders committed to growth. Best value.',
    features: [
      'Everything in 3 Months, plus:',
      'Custom strategy development',
      'Direct line to founder',
      'Lifetime community access',
      'All future feature updates'
    ],
    cta: 'Join via Bot 💎',
    url: 'https://t.me/wcvip_membership_bot',
    featured: false
  }
]

export default function Pricing() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          el.querySelectorAll('.pricing-card').forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), i * 200)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const cards = document.querySelectorAll('.pricing-card')
    const onMove = (e, card) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -6
      const rotateY = ((x - centerX) / centerX) * 6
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
    <section id="pricing" className="section pricing">
      <div className="pricing-bg-glow"></div>
      <div className="container" ref={ref}>
        <div className="pricing-header fade-in">
          <span className="section-label">Plans</span>
          <h2 className="section-title">
            Choose Your <span className="gold-text">Edge</span>
          </h2>
          <p className="section-subtitle">
            Start free and upgrade when you're ready for the full arsenal.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <div className="popular-badge">Most Popular</div>}
              <div className="pricing-card-inner">
              <div className="pricing-card-header">
                <h3 className="pricing-name">{plan.name}</h3>
                <div className="pricing-price">
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-period">{plan.period}</span>
                </div>
                <p className="pricing-desc">{plan.desc}</p>
              </div>
              <ul className="pricing-features">
                {plan.features.map((f, j) => (
                  <li key={j} className="pricing-feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={plan.url}
                target={plan.featured ? undefined : '_blank'}
                rel={plan.featured ? undefined : 'noopener noreferrer'}
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {plan.cta}
              </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .pricing {
          position: relative;
        }

        .pricing-bg-glow {
          position: absolute;
          top: 30%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 800px;
          height: 400px;
          background: radial-gradient(ellipse, rgba(212, 168, 83, 0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .pricing-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .pricing-header .section-subtitle {
          margin: 0 auto;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          align-items: start;
        }

        .pricing-card {
          background: rgba(26, 26, 26, 0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          position: relative;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 0;
          transform: translateY(30px) perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transform-style: preserve-3d;
          will-change: transform;
        }

        .pricing-card-inner {
          padding: clamp(28px, 3vw, 40px) clamp(20px, 2.5vw, 32px);
          display: flex;
          flex-direction: column;
          gap: clamp(20px, 2.5vw, 32px);
          position: relative;
          overflow: hidden;
          border-radius: 16px;
        }

        .pricing-card-inner::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 16px;
          background: linear-gradient(135deg, rgba(212,168,83,0.03), transparent 50%);
          pointer-events: none;
        }

        .pricing-card-inner::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg at 50% 50%, transparent, rgba(212,168,83,0.03), transparent 30%);
          animation: rotateGlow 10s linear infinite;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .pricing-card:hover .pricing-card-inner::after { opacity: 1; }

        @keyframes rotateGlow {
          to { transform: rotate(360deg); }
        }

        .pricing-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .pricing-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-card);
        }

        .pricing-card.featured {
          border-color: var(--gold);
          background: linear-gradient(135deg, rgba(212, 168, 83, 0.05), var(--bg-card));
          box-shadow: var(--shadow-gold);
          transform: scale(1.05);
        }

        .pricing-card.featured:hover {
          transform: scale(1.05) translateY(-4px);
        }

        .pricing-card.featured.visible {
          transform: scale(1.05);
        }

        .popular-badge {
          position: absolute;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          padding: 5px 18px;
          background: var(--gold-gradient);
          color: var(--bg-primary);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          border-radius: 50px;
          z-index: 10;
          white-space: nowrap;
        }

        .pricing-card-header {
          text-align: center;
        }

        .pricing-name {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .pricing-price {
          margin-bottom: 12px;
        }

        .price-amount {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 700;
          color: var(--gold);
        }

        .price-period {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-left: 4px;
        }

        .pricing-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .pricing-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
          flex: 1;
        }

        .pricing-feature {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .pricing-feature svg {
          flex-shrink: 0;
        }

        @media (max-width: 968px) {
          .pricing-grid {
            grid-template-columns: repeat(2, 1fr);
            max-width: 520px;
            margin: 0 auto;
          }
          .pricing-card.featured,
          .pricing-card.featured.visible {
            transform: none;
          }
          .pricing-card.featured:hover {
            transform: translateY(-4px);
          }
        }

        @media (max-width: 600px) {
          .pricing-grid {
            grid-template-columns: 1fr;
            max-width: 360px;
          }
          .pricing-card {
            border-radius: 12px;
          }
          .price-amount {
            font-size: 2.2rem;
          }
          .pricing-name {
            font-size: 1.2rem;
          }
          .pricing-feature {
            font-size: 0.8rem;
          }
        }

        @media (max-width: 360px) {
          .pricing-grid {
            max-width: 300px;
          }
          .pricing-card-inner {
            padding: 20px 16px;
          }
        }
      `}</style>
    </section>
  )
}
