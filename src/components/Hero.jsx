import { useEffect, useRef, useState } from 'react'
import useCountUp from '../hooks/useCountUp'
import TextReveal from './TextReveal'

export default function Hero() {
  const ref = useRef(null)
  const [scrollY, setScrollY] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [youtubeRef, youtubeCount] = useCountUp(32000, 2500, '+')
  const [telegramRef, telegramCount] = useCountUp(14000, 2500, '+')
  const [instaRef, instaCount] = useCountUp(4100, 2500, '+')
  const [xRef, xCount] = useCountUp(1600, 2500, '+')
  const [linkedinRef, linkedinCount] = useCountUp(3300, 2500, '+')

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = document.getElementById('matrix')
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF'
    const fontSize = 10
    const columns = canvas.width / fontSize
    const drops = Array.from({ length: columns }, () => 1)

    function draw() {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(212, 168, 83, 0.06)'
      ctx.font = fontSize + 'px monospace'
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      }
    }

    const interval = setInterval(draw, 50)
    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section id="hero" className="hero">
        <div className="hero-bg">
          <div className="hero-depth-layer layer-1" style={{
            transform: `translate(${(mousePos.x - window.innerWidth / 2) * -0.01}px, ${(mousePos.y - window.innerHeight / 2) * -0.01}px) translate(${scrollY * 0.03}px, ${scrollY * -0.04}px)`
          }}></div>
          <div className="hero-depth-layer layer-2" style={{
            transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.015}px, ${(mousePos.y - window.innerHeight / 2) * 0.015}px) translate(${scrollY * -0.02}px, ${scrollY * 0.03}px)`
          }}></div>
          <div className="hero-glow" style={{
            transform: `translate(${scrollY * 0.02}px, ${scrollY * -0.03}px)`,
            left: `${50 + (mousePos.x - window.innerWidth / 2) * 0.02}%`,
            top: `${50 + (mousePos.y - window.innerHeight / 2) * 0.02}%`
          }}></div>
          <div className="hero-glow-2" style={{
            transform: `translate(${scrollY * -0.015}px, ${scrollY * 0.02}px)`,
            left: `${50 + (mousePos.x - window.innerWidth / 2) * -0.015}%`,
            top: `${50 + (mousePos.y - window.innerHeight / 2) * -0.015}%`
          }}></div>
          <div className="hero-shape shape-1" style={{
            transform: `translate(${scrollY * -0.05}px, ${scrollY * -0.02}px) rotate(${scrollY * 0.02}deg)`
          }}></div>
          <div className="hero-shape shape-2" style={{
            transform: `translate(${scrollY * 0.04}px, ${scrollY * -0.03}px) rotate(${scrollY * -0.03}deg)`
          }}></div>
          <div className="hero-shape shape-3" style={{
            transform: `translate(${(mousePos.x - window.innerWidth / 2) * -0.02}px, ${(mousePos.y - window.innerHeight / 2) * -0.02}px)`
          }}></div>
          <canvas className="hero-matrix" id="matrix"></canvas>
        </div>

      <div className="hero-overlay"></div>

      <div className="hero-content container" ref={ref}>
        <span className="hero-badge" style={{ opacity: 0, animation: 'fadeBadge 0.6s 0.3s forwards' }}>Ethical Hacker & Trader</span>
        <h1 className="hero-title">
          <TextReveal text="Master the Markets." as="span" /><br />
          <span className="gold-text"><TextReveal text="Unlock Wealth." as="span" delay={400} /></span>
        </h1>
        <p className="hero-subtitle">
          By a former ethical hacker turned trader. Real analysis, real trades, real results.
          Join 50K+ across YouTube, Telegram, and Instagram.
        </p>
        <div className="hero-actions">
          <a href="https://t.me/wealthcircuit" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            Join Telegram Free
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <a href="#pricing" className="btn btn-outline btn-lg">
            View Premium Plans
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span ref={youtubeRef} className="stat-number gold-text">{youtubeCount}</span>
            <span className="stat-label">YouTube Subscribers</span>
          </div>
          <div className="stat">
            <span ref={telegramRef} className="stat-number gold-text">{telegramCount}</span>
            <span className="stat-label">Telegram Members</span>
          </div>
          <div className="stat">
            <span ref={instaRef} className="stat-number gold-text">{instaCount}</span>
            <span className="stat-label">Instagram Followers</span>
          </div>
          <div className="stat">
            <span ref={xRef} className="stat-number gold-text">{xCount}</span>
            <span className="stat-label">X Followers</span>
          </div>
          <div className="stat">
            <span ref={linkedinRef} className="stat-number gold-text">{linkedinCount}</span>
            <span className="stat-label">LinkedIn Followers</span>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          text-align: center;
          position: relative;
          overflow: hidden;
          padding-top: var(--nav-height);
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-matrix {
          position: absolute;
          inset: 0;
          opacity: 0.5;
          z-index: 0;
          display: block;
        }

        .hero-glow {
          position: absolute;
          top: -30%;
          right: -20%;
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(212, 168, 83, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          animation: float 20s ease-in-out infinite;
        }

        .hero-glow-2 {
          position: absolute;
          bottom: -20%;
          left: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(212, 168, 83, 0.05) 0%, transparent 70%);
          border-radius: 50%;
          animation: float 25s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -50px) scale(1.05); }
          66% { transform: translate(-30px, 30px) scale(0.95); }
        }

        @keyframes fadeBadge {
          to { opacity: 1; }
        }

        .hero-depth-layer {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          will-change: transform;
        }

        .layer-1 {
          top: 15%;
          right: 10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(212, 168, 83, 0.03) 0%, transparent 70%);
        }

        .layer-2 {
          bottom: 20%;
          left: 5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.02) 0%, transparent 70%);
        }

        .hero-shape {
          position: absolute;
          pointer-events: none;
          z-index: 0;
          will-change: transform;
          opacity: 0.15;
        }

        .shape-1 {
          top: 20%;
          left: 8%;
          width: 60px;
          height: 60px;
          border: 1px solid var(--gold);
          border-radius: 50%;
          animation: floatShape 8s ease-in-out infinite;
        }

        .shape-2 {
          bottom: 25%;
          right: 12%;
          width: 40px;
          height: 40px;
          border: 1px solid var(--gold);
          transform: rotate(45deg);
          animation: floatShape 10s ease-in-out infinite reverse;
        }

        .shape-3 {
          top: 60%;
          right: 30%;
          width: 4px;
          height: 4px;
          background: var(--gold);
          border-radius: 50%;
          box-shadow: 0 0 20px var(--gold), 0 0 60px var(--gold);
        }

        @keyframes floatShape {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(10px, -15px) rotate(5deg); }
          50% { transform: translate(-5px, -25px) rotate(-3deg); }
          75% { transform: translate(-15px, -10px) rotate(4deg); }
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 50%, var(--bg-primary) 100%);
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
          padding: 60px 24px;
        }

        .hero-badge {
          display: inline-block;
          padding: 8px 20px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--gold);
          border: 1px solid var(--border-gold);
          border-radius: 50px;
          margin-bottom: 32px;
          background: rgba(212, 168, 83, 0.05);
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: 4.5rem;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 24px;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 40px;
          line-height: 1.8;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 80px;
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 60px;
          flex-wrap: wrap;
        }

        .stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-number {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 700;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-muted);
          letter-spacing: 0.5px;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: clamp(2rem, 8vw, 2.8rem);
          }

          .hero-subtitle {
            font-size: 0.95rem;
            margin-bottom: 28px;
          }

          .hero-actions {
            margin-bottom: 48px;
          }

          .hero-stats {
            gap: clamp(16px, 4vw, 32px);
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            max-width: 400px;
            margin: 0 auto;
          }

          .stat-number {
            font-size: clamp(1.2rem, 4vw, 1.75rem);
          }

          .stat-label {
            font-size: 0.65rem;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: clamp(1.6rem, 7vw, 2rem);
          }

          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            max-width: 280px;
          }

          .stat:nth-child(5) {
            grid-column: span 2;
          }

          .hero-badge {
            font-size: 0.6rem;
            padding: 5px 14px;
          }
        }

        @media (max-width: 360px) {
          .hero-stats {
            grid-template-columns: 1fr 1fr;
            max-width: 240px;
          }

          .stat-number {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  )
}
