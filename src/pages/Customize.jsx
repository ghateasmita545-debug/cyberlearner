import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import DragonDisplay from '../components/dragon/DragonDisplay'
import {
  DRAGON_ACCESSORIES,
  DRAGON_COLOR_OPTIONS,
  getAccessoryById,
  getDragonColor,
  getStageName,
} from '../data/dragonData'
import { useDragon } from '../hooks/useDragon'
import { useProgress } from '../hooks/useProgressCore'

const NAME_LIMIT = 20

function Customize() {
  const { dragon, updateDragon } = useDragon()
  const { completedLevels, currentLevel } = useProgress()
  const levelsCompleted = completedLevels.length

  const [nameDraft, setNameDraft] = useState(dragon.name)
  const [nameSaved, setNameSaved] = useState(false)

  const selectedColor = getDragonColor(dragon.color)
  const selectedAccessories = Array.isArray(dragon.accessories) ? dragon.accessories : []
  const selectedAccessory =
    selectedAccessories.find((id) => id !== 'none') || 'none'

  const handleSaveName = () => {
    const trimmed = nameDraft.trim().slice(0, NAME_LIMIT)
    if (!trimmed) return
    updateDragon({ name: trimmed })
    setNameDraft(trimmed)
    setNameSaved(true)
    window.setTimeout(() => setNameSaved(false), 1200)
  }

  const handleColorSelect = (colorId) => {
    updateDragon({ color: colorId })
  }

  const handleAccessorySelect = (accessoryId) => {
    const accessory = getAccessoryById(accessoryId)
    if (levelsCompleted < accessory.unlockLevelsCompleted) return
    updateDragon({ accessories: accessoryId === 'none' ? [] : [accessoryId] })
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Card className="overflow-hidden">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
                Dragon preview
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
                Your cyber companion
              </h2>
              <p className="mt-2 text-sm text-cyber-brown-muted">
                Customize your dragon. Changes use your real game progress and are saved automatically.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <DragonDisplay
              dragonName={dragon.name}
              evolutionStage={dragon.stage}
              color={dragon.color}
              accessories={selectedAccessories}
              mood={dragon.mood}
              size="lg"
              description={`${selectedColor.name} · ${getAccessoryById(selectedAccessory).name}`}
              className="min-h-[460px]"
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <PreviewStat label="Stage" value={getStageName(dragon.stage)} />
            <PreviewStat label="Color" value={selectedColor.name} />
            <PreviewStat label="Accessory" value={getAccessoryById(selectedAccessory).name} />
          </div>
        </Card>

        <div className="space-y-6">
          {/* Name */}
          <Card>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
              Dragon name
            </p>
            <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Give your companion an identity</h3>
            <p className="mt-2 text-sm text-cyber-brown-muted">
              Choose a name for your cyber dragon.
            </p>
            <div className="mt-4">
              <label htmlFor="dragon-name" className="mb-2 block text-sm font-medium text-cyber-brown">
                Name
              </label>
              <div className="flex gap-3">
                <input
                  id="dragon-name"
                  type="text"
                  maxLength={NAME_LIMIT}
                  value={nameDraft}
                  onChange={(e) => {
                    setNameDraft(e.target.value)
                    setNameSaved(false)
                  }}
                  placeholder="Enter dragon name"
                  className="w-full rounded-xl border border-cyber-border bg-white px-4 py-3 text-sm text-cyber-brown placeholder:text-cyber-brown-soft outline-none transition focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/10"
                />
                <Button type="button" onClick={handleSaveName} className="shrink-0">
                  Save
                </Button>
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-xs text-cyber-brown-soft">
                  {nameDraft.length}/{NAME_LIMIT} characters. Saved to your local progress.
                </p>
                {nameSaved && <p className="text-xs font-medium text-cyber-blue">Saved</p>}
              </div>
            </div>
          </Card>

          {/* Colors */}
          <Card>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
                  Color
                </p>
                <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Dragon color theme</h3>
                <p className="mt-2 text-sm text-cyber-brown-muted">
                  Pick a safe preset color for your dragon.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DRAGON_COLOR_OPTIONS.map((color) => {
                const selected = dragon.color === color.id
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => handleColorSelect(color.id)}
                    className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors ${
                      selected
                        ? 'border-cyber-blue/25 bg-cyber-blue-soft/40'
                        : 'border-cyber-border bg-white hover:bg-cyber-surface-muted'
                    }`}
                  >
                    <span
                      className="h-8 w-8 rounded-lg border border-cyber-border shadow-sm"
                      style={{ backgroundColor: color.swatch }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-cyber-brown">{color.name}</span>
                      <span className="block text-xs text-cyber-brown-muted">
                        {selected ? 'Selected' : 'Available'}
                      </span>
                    </span>
                    {selected && <span className="text-xs font-semibold text-cyber-blue">Selected</span>}
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Accessories */}
          <Card>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">
              Accessories
            </p>
            <h3 className="mt-2 text-lg font-semibold text-cyber-brown">Equip your dragon</h3>
            <p className="mt-2 text-sm text-cyber-brown-muted">
              Accessories unlock by completing levels. Locked items stay locked until earned.
            </p>

            <div className="mt-4 space-y-3">
              {DRAGON_ACCESSORIES.map((item) => {
                const unlocked = levelsCompleted >= item.unlockLevelsCompleted
                const selected = selectedAccessory === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => handleAccessorySelect(item.id)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors ${
                      selected
                        ? 'border-cyber-blue/25 bg-cyber-blue-soft/40'
                        : 'border-cyber-border bg-white'
                    } ${unlocked ? 'hover:bg-cyber-surface-muted' : 'cursor-not-allowed opacity-75'}`}
                  >
                    <div>
                      <p className="text-sm font-medium text-cyber-brown">{item.name}</p>
                      <p className="mt-1 text-xs text-cyber-brown-muted">{item.description}</p>
                      {!unlocked && (
                        <p className="mt-1 text-xs font-medium text-cyber-brown-soft">{item.unlockLabel}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {selected && unlocked && <span className="text-xs font-semibold text-cyber-blue">Equipped</span>}
                      {!unlocked && <LockBadge label={item.unlockLabel} />}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-5 rounded-xl border border-cyber-border bg-cyber-surface-muted p-4">
              <p className="text-sm font-medium text-cyber-brown">Progression rule</p>
              <p className="mt-1 text-xs leading-relaxed text-cyber-brown-muted">
                Current level: Level {currentLevel.order}. Accessories unlock when the required level is completed.
              </p>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

function PreviewStat({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">{label}</p>
      <p className="mt-1 text-sm font-semibold text-cyber-brown">{value}</p>
    </div>
  )
}

function LockBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-cyber-border bg-cyber-bg-alt px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyber-brown-muted">
      <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3" aria-hidden="true">
        <rect x="5" y="10" width="14" height="10" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 10V7.5a4 4 0 1 1 8 0V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}

export default Customize
