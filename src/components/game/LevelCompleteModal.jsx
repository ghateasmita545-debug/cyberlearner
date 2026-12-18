import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'
import DragonCompanion from '../dragon/DragonCompanion'
import { useDragon } from '../../hooks/useDragon'

/**
 * LevelCompleteModal
 * ------------------
 * Short one-time completion sequence. The celebration state comes from the
 * existing dragon state; this component only presents it.
 */
function LevelCompleteModal({ level, nextLevel, onClose }) {
  const { dragon } = useDragon()
  const [step, setStep] = useState(0)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep(1), 650),
      window.setTimeout(() => setStep(2), 1350),
      window.setTimeout(() => setStep(3), 2050),
      window.setTimeout(() => onCloseRef.current?.(), 3400),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  if (!level) return null

  const steps = [
    { label: 'Level Complete', detail: `${level.title} finished` },
    { label: 'XP Reward', detail: `+${level.xpReward} XP earned` },
    {
      label: nextLevel ? 'Next Level Unlocked' : 'Journey Complete',
      detail: nextLevel ? nextLevel.title : 'All four levels complete',
    },
    { label: 'Dragon Celebration', detail: `${dragon.name} is celebrating with you` },
  ]

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-cyber-brown/20 px-4 py-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Level complete celebration"
    >
      <div className="game-complete-modal w-full max-w-md rounded-3xl border border-cyber-border bg-[#FBF8F3] p-6 shadow-card sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
          Level Complete
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
          {level.title}
        </h2>

        <div className="mt-6 space-y-2">
          {steps.map((item, index) => (
            <div
              key={item.label}
              className={`game-complete-step ${
                index === step ? 'game-complete-step--active' : ''
              } ${index < step ? 'game-complete-step--done' : ''}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold">
                {index < step ? '✓' : index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-cyber-brown">{item.label}</p>
                <p className="text-xs text-cyber-brown-muted">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {step >= 3 && (
          <div className="game-dragon-reveal mt-5">
            <DragonCompanion
              stage={dragon.stage}
              mood={dragon.mood}
              name={dragon.name}
              color={dragon.color}
              accessories={dragon.accessories}
              size="sm"
              message={`${dragon.name} is proud of your progress.`}
              className="bg-white"
            />
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Button size="sm" variant="secondary" onClick={onClose}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}

export default LevelCompleteModal
