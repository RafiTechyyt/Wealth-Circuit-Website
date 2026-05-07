import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">
        <a href="#hero" className="navbar-logo">
          {/* Replace with your logo: <img src="/logo.png" alt="Wealth Circuit" height="36" /> */}
          <span className="logo-icon">◈</span>
          <span className="logo-text">Wealth<span className="gold-text">Circuit</span></span>
        </a>

        <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#channels" onClick={() => setMobileOpen(false)}>Channels</a>
          <a href="#pricing" onClick={() => setMobileOpen(false)}>Plans</a>
          <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
          <a href="https://t.me/wealthcircuit" target="_blank" rel="noopener noreferrer" className="nav-cta">Join Free</a>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          <span className={`bar ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`bar ${mobileOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: var(--nav-height);
          display: flex;
          align-items: center;
          transition: all 0.4s ease;
          background: transparent;
        }

        .navbar.scrolled {
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-gold);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
        }

        .logo-icon {
          color: var(--gold);
          font-size: 1.3rem;
        }

        .logo-text {
          color: var(--text-primary);
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 36px;
        }

        .navbar-links a {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.3s ease;
          position: relative;
        }

        .navbar-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--gold);
          transition: width 0.3s ease;
        }

        .navbar-links a:hover {
          color: var(--gold);
        }

        .navbar-links a:hover::after {
          width: 100%;
        }

        .nav-cta {
          padding: 10px 24px !important;
          background: var(--gold-gradient);
          color: var(--bg-primary) !important;
          border-radius: 4px;
          font-weight: 600 !important;
          transition: transform 0.3s ease !important;
        }

        .nav-cta::after { display: none !important; }
        .nav-cta:hover { transform: translateY(-2px) !important; }

        .mobile-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          z-index: 1001;
        }

        .bar {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--text-primary);
          transition: all 0.3s ease;
        }

        .bar.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .bar.open:nth-child(2) { opacity: 0; }
        .bar.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

        @media (max-width: 768px) {
          .navbar-links {
            position: fixed;
            top: 0;
            right: -100%;
            width: min(280px, 80vw);
            height: 100dvh;
            background: var(--bg-secondary);
            flex-direction: column;
            justify-content: center;
            gap: 28px;
            transition: right 0.4s ease;
            border-left: 1px solid var(--border-gold);
            padding: 80px 24px 24px;
            overflow-y: auto;
          }

          .navbar-links.open {
            right: 0;
          }

          .navbar-links a {
            font-size: 1rem;
            text-align: center;
          }

          .nav-cta {
            text-align: center;
          }

          .mobile-toggle {
            display: flex;
          }
        }

        @media (max-width: 480px) {
          .navbar-links {
            width: 100vw;
            border-left: none;
          }
        }
      `}</style>
    </nav>
  )
}
