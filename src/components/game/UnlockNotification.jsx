import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'

function UnlockNotification({ level, onContinue, onClose }) {
  const [leaving, setLeaving] = useState(false)
  const handlersRef = useRef({ onContinue, onClose })

  useEffect(() => {
    handlersRef.current = { onContinue, onClose }
  }, [onContinue, onClose])

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeaving(true), 5800)
    const doneTimer = window.setTimeout(() => handlersRef.current.onClose?.(), 6400)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
    }
  }, [level?.id])

  if (!level) return null

  const handleContinue = () => {
    setLeaving(true)
    window.setTimeout(() => handlersRef.current.onContinue?.(), 180)
  }

  return (
    <div
      className={`unlock-notification ${leaving ? 'unlock-notification--leaving' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyber-red-soft text-xl" aria-hidden="true">
          🔓
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-red">
            New Journey Unlocked
          </p>
          <p className="mt-0.5 text-sm font-semibold text-cyber-brown">{level.title}</p>
          <p className="mt-0.5 text-xs text-cyber-brown-muted">Your next challenge is ready.</p>
        </div>
      </div>
      <Button size="sm" className="mt-4 w-full" onClick={handleContinue}>
        Continue Journey
      </Button>
    </div>
  )
}

export default UnlockNotification
