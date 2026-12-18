import Card from '../ui/Card'
import DragonCompanion from '../dragon/DragonCompanion'

function DragonHero({ data }) {
  const { dragon } = data

  return (
    <Card className="relative min-h-[280px] overflow-hidden border-cyber-blue/15 bg-gradient-to-br from-white via-white to-cyber-blue-soft/35 p-6 sm:p-8">
      <div className="home-dragon-aura" aria-hidden="true" />

      <div className="relative flex h-full flex-col justify-between gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
              Your companion
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-cyber-brown sm:text-2xl">
              {dragon.name}
            </h3>
          </div>
          <span className="rounded-full border border-cyber-blue/15 bg-white px-3 py-1.5 text-xs font-semibold text-cyber-blue-dark">
            {dragon.stageName} stage
          </span>
        </div>

        <DragonCompanion
          stage={dragon.stage}
          mood={dragon.mood}
          name={dragon.name}
          color={dragon.color}
          accessories={dragon.accessories}
          size="lg"
          showMessage={false}
          className="border-transparent bg-white/75 shadow-none backdrop-blur-sm"
        />

        <p className="text-sm leading-relaxed text-cyber-brown-muted">{dragon.statusLine}</p>
      </div>
    </Card>
  )
}

export default DragonHero
