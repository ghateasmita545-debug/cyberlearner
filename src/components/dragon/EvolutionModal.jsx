import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import DragonCompanion from './DragonCompanion'
import { getStageName } from '../../data/dragonData'
import { useDragon } from '../../hooks/useDragon'
import { useProgress } from '../../hooks/useProgressCore'

function EvolutionModal() {
  const navigate = useNavigate()
  const { dragon, updateDragon, setMood } = useDragon()
  const { currentLevel } = useProgress()
  const pendingStage = dragon.pendingEvolutionStage

  if (!pendingStage) return null

  const stageName = getStageName(pendingStage)

  const dismiss = () => {
    const celebrated = Array.isArray(dragon.celebratedStages) ? dragon.celebratedStages : []
    updateDragon({
      celebratedStages: celebrated.includes(pendingStage)
        ? celebrated
        : [...celebrated, pendingStage],
      pendingEvolutionStage: null,
    })
  }

  const handleContinue = () => {
    dismiss()
    setMood('excited')
    navigate(`/learn/${currentLevel.id}`)
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-cyber-brown/20 px-4 py-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Dragon evolution unlocked"
    >
      <div className="w-full max-w-lg rounded-3xl border border-cyber-border bg-[#FBF8F3] p-6 shadow-card sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
          New Dragon Stage Unlocked
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
          Your Dragon Evolved!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-cyber-brown-muted">
          Your Cyber Dragon is now a <span className="font-semibold text-cyber-brown">{stageName}</span>.
          Keep learning to unlock the next stage.
        </p>

        <div className="mt-5">
          <DragonCompanion
            stage={pendingStage}
            mood="celebrating"
            name={dragon.name}
            color={dragon.color}
            accessories={dragon.accessories}
            size="md"
            message={`${dragon.name} reached the ${stageName} stage.`}
            className="bg-white"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <Button variant="secondary" onClick={dismiss}>
            Close
          </Button>
          <Button onClick={handleContinue}>Continue Journey</Button>
        </div>
      </div>
    </div>
  )
}

export default EvolutionModal
