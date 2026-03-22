import React, { useEffect, useRef, useState } from 'react'

const STATS = [
  { target: 12400, suffix: '+', label: 'Businesses compliant' },
  { target: 98, suffix: '%', label: 'Filing accuracy rate' },
  { target: 47, suffix: '', label: 'KRA regulations tracked' },
  { target: 3200, suffix: 'M', label: 'Penalties avoided (KES)' },
]

function useCountUp(target, active) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = null
    const dur = 1800
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / dur, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setVal(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, active])
  return val
}

function StatItem({ stat }) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  const val = useCountUp(stat.target, active)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true) })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="stat-item" ref={ref} style={{ textAlign: 'center' }}>
      <div className="stat-num">{val.toLocaleString()}{stat.suffix}</div>
      <div className="stat-label">{stat.label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <div className="stats-bar">
      {STATS.map(s => <StatItem key={s.label} stat={s} />)}
    </div>
  )
}
