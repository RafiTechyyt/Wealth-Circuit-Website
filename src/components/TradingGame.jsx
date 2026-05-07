import { useState, useRef, useEffect, useCallback } from 'react'

const BTC_BASE = 65000

function btcWalk(prev) {
  const volatility = 150
  const step = (Math.random() - 0.48) * volatility * 2
  return Math.max(BTC_BASE * 0.85, Math.min(BTC_BASE * 1.15, prev + step))
}

export default function TradingGame() {
  const [price, setPrice] = useState(BTC_BASE)
  const [history, setHistory] = useState([BTC_BASE])
  const [balance, setBalance] = useState(10000)
  const [sizeKey, setSizeKey] = useState(0)
  const [trade, setTrade] = useState(null)
  const [countdown, setCountdown] = useState(null)
  const [result, setResult] = useState(null)
  const [rounds, setRounds] = useState(0)
  const [wins, setWins] = useState(0)
  const [started, setStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const canvasRef = useRef(null)
  const priceRef = useRef(BTC_BASE)
  const histRef = useRef([BTC_BASE])
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!started || gameOver) return
    intervalRef.current = setInterval(() => {
      const prev = priceRef.current
      const next = btcWalk(prev)
      priceRef.current = next
      histRef.current = [...histRef.current.slice(-60), next]
      setPrice(next)
      setHistory(histRef.current)
    }, 500)
    return () => clearInterval(intervalRef.current)
  }, [started, gameOver])

  useEffect(() => {
    if (!started) return
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      setSizeKey(k => k + 1)
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [started])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const w = canvas.width / dpr
    const h = canvas.height / dpr

    ctx.clearRect(0, 0, w, h)

    const data = histRef.current
    if (data.length < 2) return

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1
    const pad = 16

    ctx.fillStyle = 'rgba(212,168,83,0.03)'
    ctx.beginPath()
    data.forEach((val, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((val - min) / range) * (h - pad * 2) - pad
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    })
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.closePath()
    ctx.fill()

    ctx.beginPath()
    ctx.strokeStyle = '#D4A853'
    ctx.lineWidth = 2
    ctx.shadowColor = '#D4A853'
    ctx.shadowBlur = 8

    data.forEach((val, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((val - min) / range) * (h - pad * 2) - pad
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    })
    ctx.stroke()
    ctx.shadowBlur = 0

    const last = data[data.length - 1]
    const ly = h - ((last - min) / range) * (h - pad * 2) - pad
    ctx.beginPath()
    ctx.arc(w - 1, ly, 5, 0, Math.PI * 2)
    ctx.fillStyle = '#D4A853'
    ctx.fill()
    ctx.shadowBlur = 0

    ctx.fillStyle = 'rgba(255,255,255,0.08)'
    ctx.font = `${10 * dpr}px Inter, sans-serif`
    ctx.fillText(`$${min.toFixed(0)}`, 4, h - 4)
    ctx.fillText(`$${max.toFixed(0)}`, 4, 12)
  }, [history, sizeKey])

  const openTrade = useCallback((direction) => {
    if (trade || gameOver || !started) return
    const entryPrice = priceRef.current
    setTrade({ direction, entryPrice, startTime: Date.now() })
    setCountdown(10)
    setResult(null)

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    setTimeout(() => {
      clearInterval(timer)
      const exitPrice = priceRef.current
      const pctChange = ((exitPrice - entryPrice) / entryPrice) * 100
      const isWin = direction === 'long' ? pctChange > 0 : pctChange < 0
      const pnl = (pctChange / 100) * 1000

      setTrade(null)
      setCountdown(null)
      setResult({ direction, entryPrice, exitPrice, pctChange, pnl, isWin })
      setBalance(b => isWin ? b + Math.abs(pnl) : b - Math.abs(pnl))
      setRounds(r => r + 1)
      if (isWin) setWins(w => w + 1)
    }, 10000)
  }, [trade, gameOver, started])

  const startGame = () => {
    setPrice(BTC_BASE)
    setHistory([BTC_BASE])
    setBalance(10000)
    setTrade(null)
    setCountdown(null)
    setResult(null)
    setRounds(0)
    setWins(0)
    setGameOver(false)
    setStarted(true)
    setSizeKey(k => k + 1)
    priceRef.current = BTC_BASE
    histRef.current = [BTC_BASE]
  }

  const pctChangeFromStart = ((price - BTC_BASE) / BTC_BASE) * 100
  const isGreen = pctChangeFromStart >= 0

  return (
    <section id="game" className="section game-section">
      <div className="container">
        <div className="game-header fade-in">
          <span className="section-label">Interactive</span>
          <h2 className="section-title">
            BTC <span className="gold-text">Futures</span> Simulator
          </h2>
          <p className="section-subtitle">
            Predict LONG or SHORT. See the result in 10 seconds. Start with $10,000 virtual capital.
          </p>
        </div>

        <div className="game-card">
          {!started && !gameOver && (
            <div className="game-start">
              <span className="game-icon">₿</span>
              <h3>BTC Futures Simulator</h3>
              <p>Go long or short on Bitcoin. Each trade lasts 10 seconds. $1,000 position size.</p>
              <button className="btn btn-primary btn-lg" onClick={startGame}>Start Trading</button>
            </div>
          )}

          {(started || gameOver) && (
            <>
              <div className="game-stats-bar">
                <div className="game-stat">
                  <span className="game-stat-label">Balance</span>
                  <span className="game-stat-value" style={{color: balance >= 10000 ? '#22c55e' : '#ef4444'}}>${balance.toFixed(0)}</span>
                </div>
                <div className="game-stat">
                  <span className="game-stat-label">Trades</span>
                  <span className="game-stat-value">{rounds}</span>
                </div>
                <div className="game-stat">
                  <span className="game-stat-label">Win Rate</span>
                  <span className="game-stat-value" style={{color: rounds > 0 && wins/rounds >= 0.5 ? '#22c55e' : '#D4A853'}}>
                    {rounds > 0 ? Math.round((wins / rounds) * 100) : 0}%
                  </span>
                </div>
                <div className="game-stat">
                  <span className="game-stat-label">PnL</span>
                  <span className="game-stat-value" style={{color: balance - 10000 >= 0 ? '#22c55e' : '#ef4444'}}>
                    {balance - 10000 >= 0 ? '+' : ''}{((balance - 10000) / 10000 * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="game-price-display">
                <div className="game-price-top">
                  <span className="game-price-label">BTC/USDT</span>
                  <span className="game-badge"> simulated</span>
                </div>
                <span className={`game-price ${isGreen ? 'green' : 'red'}`}>
                  ${price.toFixed(1)}
                </span>
                <span className={`game-change ${isGreen ? 'green' : 'red'}`}>
                  {isGreen ? '▲' : '▼'} {Math.abs(pctChangeFromStart).toFixed(2)}%
                </span>
                <canvas ref={canvasRef} className="game-chart" />
              </div>

              {countdown !== null && (
                <div className="game-countdown">
                  <div className="countdown-ring">
                    <svg width="64" height="64" viewBox="0 0 64 64">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4"/>
                      <circle cx="32" cy="32" r="28" fill="none" stroke="var(--gold)" strokeWidth="4"
                        strokeDasharray={`${(countdown / 10) * 176} 176`}
                        transform="rotate(-90 32 32)"
                        style={{transition: 'stroke-dasharray 1s linear'}}
                      />
                    </svg>
                    <span className="countdown-number">{countdown}</span>
                  </div>
                  <span className="countdown-label">
                    {trade?.direction === 'long' ? 'LONG' : 'SHORT'} position closing in...
                  </span>
                </div>
              )}

              {result && (
                <div className={`game-result ${result.isWin ? 'win' : 'lose'}`}>
                  <div className="result-icon">{result.isWin ? '✅' : '❌'}</div>
                  <div className="result-details">
                    <span className="result-title">
                      {result.isWin ? 'WIN' : 'LOSS'} — {result.direction.toUpperCase()}
                    </span>
                    <span className="result-sub">
                      Entry: ${result.entryPrice.toFixed(0)} → Exit: ${result.exitPrice.toFixed(0)} &middot;{' '}
                      <span style={{color: result.pctChange >= 0 ? '#22c55e' : '#ef4444'}}>
                        {result.pctChange >= 0 ? '+' : ''}{result.pctChange.toFixed(2)}%
                      </span>
                      &middot; PnL: <span style={{color: result.isWin ? '#22c55e' : '#ef4444', fontWeight: 700}}>
                        {result.isWin ? '+' : '-'}${Math.abs(result.pnl).toFixed(0)}
                      </span>
                    </span>
                  </div>
                </div>
              )}

              {!trade && !gameOver && (
                <div className="game-buttons">
                  <button className="game-btn long" onClick={() => openTrade('long')}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
                    LONG <span className="game-btn-sub">↑ $1000</span>
                  </button>
                  <button className="game-btn short" onClick={() => openTrade('short')}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    SHORT <span className="game-btn-sub">↓ $1000</span>
                  </button>
                </div>
              )}

              {gameOver && (
                <div className="game-over">
                  <span className="game-over-icon">🏁</span>
                  <h3>Trading Session Complete</h3>
                  <p className="game-over-score">
                    Final Balance: <span className="gold-text">${balance.toFixed(0)}</span>
                    <span className="game-over-pnl" style={{color: balance - 10000 >= 0 ? '#22c55e' : '#ef4444'}}>
                      ({balance - 10000 >= 0 ? '+' : ''}{((balance - 10000) / 10000 * 100).toFixed(1)}%)
                    </span>
                  </p>
                  <p className="game-over-desc">
                    {balance >= 15000 ? '🏆 Elite trader! You understand market direction.' :
                     balance >= 11000 ? '💪 Solid. You have good intuition.' :
                     balance >= 8000 ? '📖 Keep learning. Try to follow the trend.' :
                     '📉 Markets are tough. Don\'t chase losses — just like real trading.'}
                  </p>
                  <button className="btn btn-primary" onClick={startGame}>New Session</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <style>{`
        .game-section { background: var(--bg-secondary); }
        .game-header { text-align: center; margin-bottom: 48px; }
        .game-header .section-subtitle { margin: 0 auto; }
        .game-card {
          max-width: 520px; margin: 0 auto;
          background: rgba(26,26,26,0.6); backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border); border-radius: 20px;
          padding: clamp(20px, 4vw, 40px); text-align: center;
        }
        .game-start { display: flex; flex-direction: column; align-items: center; gap: 16px; }
        .game-icon { font-size: 3rem; }
        .game-start h3 { font-family: var(--font-heading); font-size: 1.5rem; }
        .game-start p { color: var(--text-secondary); font-size: 0.9rem; max-width: 320px; }
        .game-stats-bar {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
          margin-bottom: 20px; padding: 12px;
          background: rgba(0,0,0,0.3); border-radius: 12px;
        }
        .game-stat { display: flex; flex-direction: column; gap: 2px; }
        .game-stat-label { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); }
        .game-stat-value { font-size: 1.05rem; font-weight: 700; }
        .game-price-display {
          margin-bottom: 16px; display: flex; flex-direction: column; align-items: center; gap: 6px;
        }
        .game-price-top { display: flex; align-items: center; gap: 8px; }
        .game-price-label { font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); letter-spacing: 0.5px; }
        .game-badge {
          font-size: 0.6rem; padding: 2px 8px; border-radius: 50px;
          background: rgba(212,168,83,0.1); border: 1px solid var(--border-gold);
          color: var(--gold); text-transform: uppercase; letter-spacing: 0.5px;
        }
        .game-price { font-size: 2.2rem; font-weight: 700; font-family: var(--font-heading); transition: color 0.4s; }
        .game-price.green { color: #22c55e; }
        .game-price.red { color: #ef4444; }
        .game-change { font-size: 0.85rem; font-weight: 600; }
        .game-change.green { color: #22c55e; }
        .game-change.red { color: #ef4444; }
        .game-chart {
          width: 100%; height: 160px; border-radius: 8px;
          background: rgba(0,0,0,0.25); margin-top: 12px;
        }
        .game-countdown {
          display: flex; align-items: center; justify-content: center; gap: 16px;
          padding: 12px; margin-bottom: 16px;
          background: rgba(212,168,83,0.05); border-radius: 12px;
          border: 1px solid var(--border-gold);
        }
        .countdown-ring { position: relative; width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; }
        .countdown-ring svg { position: absolute; }
        .countdown-number { font-size: 1.2rem; font-weight: 700; color: var(--gold); z-index: 1; }
        .countdown-label { font-size: 0.8rem; color: var(--text-secondary); }
        .game-result {
          display: flex; align-items: center; gap: 12px; padding: 12px 16px;
          border-radius: 12px; margin-bottom: 16px; text-align: left;
          animation: popIn 0.3s cubic-bezier(0.16,1,0.3,1);
        }
        .game-result.win { background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); }
        .game-result.lose { background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2); }
        .result-icon { font-size: 1.5rem; }
        .result-details { display: flex; flex-direction: column; gap: 2px; }
        .result-title { font-weight: 700; font-size: 0.9rem; }
        .result-sub { font-size: 0.75rem; color: var(--text-secondary); }
        .game-buttons { display: flex; gap: 12px; }
        .game-btn {
          flex: 1; padding: 14px; border: none; border-radius: 12px;
          font-size: 0.95rem; font-weight: 700; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
        }
        .game-btn-sub { font-size: 0.7rem; font-weight: 500; opacity: 0.7; }
        .game-btn.long { background: rgba(34,197,94,0.12); color: #22c55e; border: 1px solid rgba(34,197,94,0.25); }
        .game-btn.long:hover { background: rgba(34,197,94,0.25); transform: translateY(-2px); box-shadow: 0 4px 20px rgba(34,197,94,0.2); }
        .game-btn.short { background: rgba(239,68,68,0.12); color: #ef4444; border: 1px solid rgba(239,68,68,0.25); }
        .game-btn.short:hover { background: rgba(239,68,68,0.25); transform: translateY(-2px); box-shadow: 0 4px 20px rgba(239,68,68,0.2); }
        .game-over { display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .game-over-icon { font-size: 3rem; }
        .game-over h3 { font-family: var(--font-heading); font-size: 1.3rem; }
        .game-over-score { font-size: 1.15rem; display: flex; gap: 8px; }
        .game-over-pnl { font-size: 0.95rem; }
        .game-over-desc { font-size: 0.85rem; color: var(--text-secondary); max-width: 320px; }
        @keyframes popIn {
          0% { transform: scale(0.85); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @media (max-width: 600px) {
          .game-card {
            padding: 16px 12px;
            border-radius: 14px;
            max-width: 100%;
          }
          .game-chart {
            height: 180px;
          }
          .game-start h3 { font-size: 1.2rem; }
          .game-start p { font-size: 0.8rem; }
          .countdown-label { font-size: 0.7rem; }
          .result-title { font-size: 0.8rem; }
          .result-sub { font-size: 0.65rem; }
        }
        @media (max-width: 480px) {
          .game-card {
            padding: 14px 10px;
          }
          .game-chart {
            height: 200px;
          }
          .game-price { font-size: 1.4rem; }
          .game-stats-bar {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
            padding: 8px;
          }
          .game-stat-value { font-size: 0.9rem; }
          .game-btn {
            font-size: 0.8rem;
            padding: 10px;
          }
          .game-btn-sub { font-size: 0.6rem; }
          .game-over h3 { font-size: 1.1rem; }
          .game-over-score { font-size: 1rem; }
          .game-over-desc { font-size: 0.78rem; }
        }
      `}</style>
    </section>
  )
}
