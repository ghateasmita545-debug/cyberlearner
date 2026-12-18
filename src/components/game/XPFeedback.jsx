import { useEffect, useRef, useState } from 'react'

/**
 * XPFeedback
 * ----------
 * Short, non-blocking +XP animation. It only renders feedback; XP is still
 * awarded by the existing centralized progress state.
 */
function XPFeedback({ amount = 0, onDone, className = '' }) {
  const [leaving, setLeaving] = useState(false)
  const onDoneRef = useRef(onDone)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLeaving(true), 700)
    const doneTimer = window.setTimeout(() => onDoneRef.current?.(), 1100)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
    }
  }, [amount])

  return (
    <span
      className={`xp-feedback ${leaving ? 'xp-feedback--leaving' : ''} ${className}`}
      aria-live="polite"
    >
      +{amount} XP
    </span>
  )
}

export default XPFeedback
