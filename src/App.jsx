import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Channels from './components/Channels'
import TradingGame from './components/TradingGame'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const dot = document.getElementById('cursorDot')
    const ring = document.getElementById('cursorRing')
    if (!dot || !ring) return
    let tx = 0, ty = 0, rx = 0, ry = 0

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      dot.style.transform = `translate(${tx}px, ${ty}px)`
    }

    const animate = () => {
      rx += (tx - rx) * 0.12
      ry += (ty - ry) * 0.12
      ring.style.transform = `translate(${rx}px, ${ry}px)`
      requestAnimationFrame(animate)
    }

    const onHover = (e) => {
      if (e.target.closest('a, button, input, textarea, .channel-card, .feature-card, .pricing-card')) {
        dot.style.width = '10px'
        dot.style.height = '10px'
        ring.style.width = '44px'
        ring.style.height = '44px'
        ring.style.borderColor = 'var(--gold-light)'
        ring.style.background = 'rgba(212,168,83,0.06)'
      } else {
        dot.style.width = '6px'
        dot.style.height = '6px'
        ring.style.width = '28px'
        ring.style.height = '28px'
        ring.style.borderColor = 'var(--gold)'
        ring.style.background = 'transparent'
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onHover)
    animate()
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onHover)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const winScroll = document.documentElement.scrollTop
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(winScroll / height)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress * 100}%` }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Channels />
        <TradingGame />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <div className="cursor-dot" id="cursorDot" />
      <div className="cursor-ring" id="cursorRing" />
      <style>{`
        .scroll-progress {
          position: fixed; top: 0; left: 0; height: 2px;
          background: var(--gold-gradient); z-index: 1001;
          transition: width 0.1s linear;
          box-shadow: 0 0 10px rgba(212,168,83,0.5);
        }
        .cursor-dot {
          position: fixed; top: 0; left: 0; width: 6px; height: 6px;
          background: var(--gold); border-radius: 50%;
          pointer-events: none; z-index: 10000;
          transform: translate(0, 0);
          transition: width 0.2s, height 0.2s, background 0.2s;
        }
        .cursor-ring {
          position: fixed; top: -12px; left: -12px; width: 28px; height: 28px;
          border: 1px solid var(--gold); border-radius: 50%;
          pointer-events: none; z-index: 9999;
          transition: width 0.3s, height 0.3s, border-color 0.3s;
        }
        a:hover ~ .cursor-dot, button:hover ~ .cursor-dot,
        .cursor-dot.hover { width: 10px; height: 10px; }
        a:hover ~ .cursor-ring, button:hover ~ .cursor-ring,
        .cursor-ring.hover { width: 40px; height: 40px; border-color: var(--gold-light); }

        @media (max-width: 768px) {
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>
    </>
  )
}
