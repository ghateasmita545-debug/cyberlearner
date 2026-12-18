import { useEffect, useRef, useState } from 'react'

function AchievementToast({ achievement, onClose }) {
  const [leaving, setLeaving] = useState(false)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeaving(true), 2900)
    const doneTimer = window.setTimeout(() => onCloseRef.current?.(), 3300)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
    }
  }, [achievement?.id])

  if (!achievement) return null

  return (
    <div
      className={`achievement-toast ${leaving ? 'achievement-toast--leaving' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyber-blue-soft text-xl" aria-hidden="true">
        🏆
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-blue">
          Achievement Unlocked!
        </p>
        <p className="mt-0.5 text-sm font-semibold text-cyber-brown">{achievement.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-cyber-brown-muted">“{achievement.description}”</p>
      </div>
    </div>
  )
}

export default AchievementToast
