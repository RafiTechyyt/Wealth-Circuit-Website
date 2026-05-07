import { useEffect, useRef } from 'react'

export default function Contact() {
  const ref = useRef(null)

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

  return (
    <section id="contact" className="section contact">
      <div className="container" ref={ref}>
        <div className="contact-grid fade-in">
          <div className="contact-text">
          <span className="section-label">Connect With Me</span>
          <h2 className="section-title">
            Let's <span className="gold-text">Link Up</span>
          </h2>
          <p className="section-subtitle">
            Follow me across all platforms. For business inquiries, VIP access, or just to
            connect — I'm always around.
          </p>

            <div className="contact-channels">
              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">Email</span>
                  <a href="mailto:collabwc@gmail.com" className="contact-channel-value">collabwc@gmail.com</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">Telegram</span>
                  <a href="https://t.me/wealthcircuit" target="_blank" rel="noopener noreferrer" className="contact-channel-value">@wealthcircuit</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">YouTube</span>
                  <a href="https://youtube.com/@wealth_circuit" target="_blank" rel="noopener noreferrer" className="contact-channel-value">@wealth_circuit</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">Instagram</span>
                  <a href="https://www.instagram.com/wealth_circuit_/" target="_blank" rel="noopener noreferrer" className="contact-channel-value">@wealth_circuit_</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">X (Twitter)</span>
                  <a href="https://x.com/wealth_circuit7" target="_blank" rel="noopener noreferrer" className="contact-channel-value">@wealth_circuit7</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">LinkedIn</span>
                  <a href="https://www.linkedin.com/in/rafi-geek/" target="_blank" rel="noopener noreferrer" className="contact-channel-value">/in/rafi-geek</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">VIP Bot</span>
                  <a href="https://t.me/wcvip_membership_bot" target="_blank" rel="noopener noreferrer" className="contact-channel-value">@wcvip_membership_bot</a>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <div>
                  <span className="contact-channel-label">Moderator</span>
                  <a href="https://t.me/WC_PREMIUM" target="_blank" rel="noopener noreferrer" className="contact-channel-value">@WC_PREMIUM</a>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" action="https://formspree.io/f/xzdoagaq" method="POST">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell us more..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
              Send Message
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        .contact-channels {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-top: 40px;
        }

        .contact-channel {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .contact-channel-icon {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: rgba(212, 168, 83, 0.1);
          border: 1px solid var(--border-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-channel-label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 2px;
        }

        .contact-channel-value {
          font-size: 0.95rem;
          color: var(--text-primary);
          transition: color 0.3s ease;
        }

        a.contact-channel-value:hover {
          color: var(--gold);
        }

        .contact-form {
          padding: 40px;
          background: var(--bg-card);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
          letter-spacing: 0.5px;
        }

        .form-group input,
        .form-group textarea {
          padding: 14px 16px;
          background: var(--bg-primary);
          border: 1px solid var(--glass-border);
          border-radius: 6px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.9rem;
          transition: border-color 0.3s ease;
          outline: none;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--gold);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: var(--text-muted);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
          .contact-form {
            padding: 24px;
          }
          .contact-channel {
            gap: 12px;
          }
          .contact-channel-icon {
            width: 38px;
            height: 38px;
          }
          .contact-channel-value {
            font-size: 0.85rem;
            word-break: break-word;
          }
        }

        @media (max-width: 480px) {
          .contact-channels {
            gap: 14px;
            margin-top: 24px;
          }
          .contact-channel-icon {
            width: 34px;
            height: 34px;
          }
          .contact-channel-label {
            font-size: 0.65rem;
          }
          .contact-channel-value {
            font-size: 0.8rem;
          }
          .contact-form {
            padding: 18px 14px;
          }
          .form-group input,
          .form-group textarea {
            padding: 10px 12px;
            font-size: 0.85rem;
          }
        }
      `}</style>
    </section>
  )
}
