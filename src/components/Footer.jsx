export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="navbar-logo" style={{ marginBottom: 16 }}>
              <span className="logo-icon">◈</span>
              <span className="logo-text">Wealth<span className="gold-text">Circuit</span></span>
            </div>
            <p className="footer-desc">
              By Rafi — ethical hacker turned trader. Real analysis, real trades, real results.
              Join 50K+ across YouTube, Telegram, Instagram, X, and LinkedIn.
            </p>
            <div className="footer-social">
              <a href="https://youtube.com/@wealth_circuit" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://t.me/wealthcircuit" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Telegram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              </a>
              <a href="https://www.instagram.com/wealth_circuit_/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </a>
              <a href="https://x.com/wealth_circuit7" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/rafi-geek/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-links-wrap">
            <div className="footer-links-col">
              <h4 className="footer-heading">Quick Links</h4>
              <a href="#about">About</a>
              <a href="#channels">Channels</a>
              <a href="#pricing">Plans</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-links-col">
              <h4 className="footer-heading">Channels</h4>
              <a href="https://youtube.com/@wealth_circuit" target="_blank" rel="noopener noreferrer">YouTube</a>
              <a href="https://t.me/wealthcircuit" target="_blank" rel="noopener noreferrer">Telegram</a>
              <a href="https://www.instagram.com/wealth_circuit_/" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://x.com/wealth_circuit7" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
              <a href="https://www.linkedin.com/in/rafi-geek/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
            <div className="footer-links-col">
              <h4 className="footer-heading">Support</h4>
              <a href="https://t.me/WC_PREMIUM" target="_blank" rel="noopener noreferrer">Moderator @WC_PREMIUM</a>
              <a href="https://t.me/wcvip_membership_bot" target="_blank" rel="noopener noreferrer">VIP Bot</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Wealth Circuit. All rights reserved.</p>
          <p className="footer-disclaimer">Trading involves risk. Past performance does not guarantee future results.</p>
        </div>
      </div>

      <style>{`
        .footer {
          position: relative;
          padding: 80px 0 32px;
          border-top: 1px solid var(--glass-border);
          background: var(--bg-secondary);
          overflow: hidden;
        }

        .footer-glow {
          position: absolute;
          top: -100px;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 200px;
          background: radial-gradient(ellipse, rgba(212, 168, 83, 0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 2fr;
          gap: 60px;
          margin-bottom: 60px;
        }

        .footer-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 24px;
          max-width: 360px;
        }

        .footer-social {
          display: flex;
          gap: 12px;
        }

        .social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: rgba(212, 168, 83, 0.1);
          border-color: var(--gold);
          color: var(--gold);
          transform: translateY(-2px);
        }

        .footer-links-wrap {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .footer-heading {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--gold);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .footer-links-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links-col a {
          font-size: 0.875rem;
          color: var(--text-secondary);
          transition: color 0.3s ease;
        }

        .footer-links-col a:hover {
          color: var(--gold);
        }

        .footer-bottom {
          padding-top: 32px;
          border-top: 1px solid var(--glass-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .footer-bottom p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .footer-disclaimer {
          font-size: 0.75rem !important;
          max-width: 400px;
          text-align: right;
        }

        @media (max-width: 768px) {
          .footer {
            padding: 60px 0 24px;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .footer-links-wrap {
            grid-template-columns: repeat(2, 1fr);
          }
          .footer-desc {
            max-width: 100%;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
          .footer-disclaimer {
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .footer {
            padding: 40px 0 20px;
          }
          .footer-links-wrap {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          .footer-heading {
            font-size: 0.7rem;
            margin-bottom: 14px;
          }
          .footer-links-col a {
            font-size: 0.8rem;
          }
          .footer-bottom p {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </footer>
  )
}
