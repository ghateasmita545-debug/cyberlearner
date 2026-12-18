import { useId } from 'react'
import {
  getDragonColor,
  getMood,
  getStageById,
  getStageVisual,
} from '../../data/dragonData'

/**
 * CyberDragonArt
 * --------------
 * Original, reusable CyberTech dragon illustration.
 *
 * This is a polished SVG placeholder with a soft, dimensional look. It is
 * intentionally driven only by the shared dragon data (stage, mood, color and
 * accessories) so a final rendered 3D asset can replace it without changing
 * progression, lesson, quiz, customization or storage logic.
 */
function CyberDragonArt({ stage = 'baby', mood = 'idle', color = 'cyber-blue', accessories = [], className = '' }) {
  const id = useId().replace(/:/g, '')
  const stageInfo = getStageById(stage)
  const stageId = stageInfo.id
  const visual = getStageVisual(stageId)
  const palette = getDragonColor(color)
  const moodInfo = getMood(mood)
  const moodId = moodInfo.id || 'idle'
  const expression = moodInfo.expression || 'soft-smile'

  const isEgg = stageId === 'egg'
  const isBaby = stageId === 'baby'
  const isTeen = stageId === 'teen'
  const isGuardian = stageId === 'guardian'

  const bodyScale = visual.bodyScale ?? 1
  const wingScale = visual.wingScale ?? 0
  const headScale = visual.headScale ?? 1
  const hornScale = visual.hornScale ?? 1
  const badgeScale = visual.badgeScale ?? 1
  const circuitOpacity = visual.circuitOpacity ?? 0.5
  const markingOpacity = visual.markingOpacity ?? circuitOpacity

  const accessoryIds = Array.isArray(accessories) ? accessories : []
  const hasCyberShield = accessoryIds.includes('cyber-shield')
  const hasNeonHorns = accessoryIds.includes('neon-horns')
  const hasTechWings = accessoryIds.includes('tech-wings')
  const hasGuardianCore = accessoryIds.includes('guardian-core')

  const isThinkingFace = expression === 'thinking' || expression === 'curious'
  const isCelebrateFace = expression === 'celebrate-smile' || expression === 'excited'
  const isHappyFace = expression === 'happy-smile' || expression === 'bright-smile' || expression === 'bright-eyes'
  const isBrightEye = isHappyFace || isCelebrateFace

  const g = (name) => `url(#${id}-${name})`

  const renderEye = (cx, cy, mirrored = false) => (
    <g className="dragon-eye" transform={`translate(${cx} ${cy})`}>
      <ellipse
        cx="0"
        cy="0"
        rx="36"
        ry="41"
        fill={g('eyeWhite')}
        stroke={palette.bodyDark}
        strokeOpacity="0.16"
        strokeWidth="2"
      />
      <g className="dragon-iris">
        <ellipse cx={mirrored ? -5 : 5} cy="5" rx="22" ry="28" fill={g('iris')} />
        <ellipse cx={mirrored ? -7 : 7} cy="11" rx="10" ry="14" fill={palette.bodyDark} opacity="0.9" />
        <circle cx="-11" cy="-14" r="7" fill="#FFFFFF" opacity="0.96" />
        <circle cx={mirrored ? -15 : 15} cy="3" r="3" fill="#FFFFFF" opacity="0.8" />
      </g>
      {isBrightEye && (
        <path
          d="M-14 -4 L-9 3 L-3 -4"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.92"
        />
      )}
      {isThinkingFace && (
        <path
          d="M-22 -53 Q0 -61 22 -52"
          stroke={palette.bodyDark}
          strokeOpacity="0.55"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </g>
  )

  const renderMouth = (cy) => {
    if (isThinkingFace) {
      return <ellipse cx="450" cy={cy + 6} rx="8" ry="7" fill={palette.bodyDark} opacity="0.9" />
    }

    if (isCelebrateFace) {
      return (
        <g>
          <path
            d={`M422 ${cy} Q450 ${cy + 32} 478 ${cy} Q450 ${cy + 15} 422 ${cy}Z`}
            fill={palette.bodyDark}
            opacity="0.94"
          />
          <path
            d={`M438 ${cy + 18} Q450 ${cy + 27} 462 ${cy + 18}`}
            stroke={palette.secondary}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
        </g>
      )
    }

    if (isHappyFace) {
      return (
        <path
          d={`M424 ${cy} Q450 ${cy + 23} 476 ${cy}`}
          stroke={palette.bodyDark}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      )
    }

    return (
      <path
        d={`M428 ${cy} Q450 ${cy + 15} 472 ${cy}`}
        stroke={palette.bodyDark}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    )
  }

  const renderFace = ({ scale = 1, eyeY = 246, noseY = 296, mouthY = 318, cheekY = 316 }) => (
    <g transform={`translate(450 ${eyeY}) scale(${scale}) translate(-450 -${eyeY})`}>
      <g className="dragon-eye-group">
        {renderEye(390, eyeY, false)}
        {renderEye(510, eyeY, true)}
      </g>
      <ellipse cx="450" cy={noseY} rx="11" ry="7" fill={palette.bodyDark} opacity="0.9" />
      {renderMouth(mouthY)}
      <ellipse cx="360" cy={cheekY} rx="31" ry="20" fill={g('cheek')} />
      <ellipse cx="540" cy={cheekY} rx="31" ry="20" fill={g('cheek')} />
    </g>
  )

  const wingPath = isBaby
    ? 'M360 360c-32-24-58-54-72-88-5-13 8-23 18-14 23 20 41 44 53 69-6-26-2-44 10-49 10-4 19 9 16 26-6 30 4 54 22 72l-47-16Z'
    : isGuardian
      ? 'M370 365c-70-52-128-116-154-192-8-23 13-37 30-24 50 39 88 90 116 144-18-60-8-102 18-113 20-9 36 15 28 48-12 52 4 94 38 130l-76 7Z'
      : 'M365 365c-62-44-116-100-146-168-9-20 9-34 26-22 46 34 82 78 108 126-14-52-8-90 14-100 18-8 33 13 26 42-10 46 4 84 34 116l-62 6Z'

  const wingInner = isBaby
    ? 'M350 340c-20-18-36-38-46-60 18 14 32 32 42 52-3-18 0-30 7-34 6 18 13 34 23 48l-26-6Z'
    : 'M352 334c-42-34-74-76-94-124 32 24 58 56 78 92-10-34-6-58 8-64 8 30 18 58 32 82l-24 14Z'

  const renderWingGraphic = () => (
    <g>
      <path d={wingPath} fill={g('wing')} stroke={palette.accent} strokeOpacity="0.3" strokeWidth="3" />
      <path d={wingInner} fill={palette.accent} opacity={isGuardian ? 0.18 : 0.13} />
      <path
        d="M366 350 262 208m104 142-42-82m42 82 22-76"
        stroke={palette.accent}
        strokeOpacity={circuitOpacity}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        filter={g('glow')}
      />
      {isGuardian && (
        <path
          d="M342 333 286 242m56 91 44-62"
          stroke={palette.secondary}
          strokeOpacity="0.38"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {hasTechWings && (
        <g filter={g('glow')} opacity="0.9">
          <path d="M356 350 244 192" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
          <circle cx="240" cy="188" r="6" fill={palette.secondary} />
          <circle cx="292" cy="246" r="4" fill={palette.accent} />
        </g>
      )}
    </g>
  )

  const renderWings = () => {
    if (wingScale <= 0) return null
    return (
      <g transform={`translate(450 330) scale(${wingScale}) translate(-450 -330)`}>
        <g className="dragon-wing-left">{renderWingGraphic()}</g>
        <g transform="translate(900 0) scale(-1 1)">
          <g className="dragon-wing-right">{renderWingGraphic()}</g>
        </g>
      </g>
    )
  }

  const renderHorns = () => (
    <g transform={`translate(450 150) scale(${hornScale}) translate(-450 -150)`}>
      <path
        d="M380 158c-18-33-10-60 12-72 16 22 20 50 12 72Z"
        fill={g('horn')}
        stroke={palette.accent}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
      <path
        d="M520 158c18-33 10-60-12-72-16 22-20 50-12 72Z"
        fill={g('horn')}
        stroke={palette.accent}
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
      {hasNeonHorns && (
        <g filter={g('glow')}>
          <path d="M385 146c-9-22-5-38 7-48" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M515 146c9-22 5-38-7-48" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}
      <circle cx="392" cy="90" r="6" fill={hasNeonHorns ? palette.accent : palette.secondary} filter={hasNeonHorns ? g('glow') : undefined} />
      <circle cx="508" cy="90" r="6" fill={hasNeonHorns ? palette.accent : palette.secondary} filter={hasNeonHorns ? g('glow') : undefined} />
    </g>
  )

  const renderEgg = () => (
    <g>
      <path
        d="M450 140c-100 0-154 110-144 268 9 114 68 172 144 172s135-58 144-172c10-158-44-268-144-268Z"
        fill={g('body')}
        stroke={g('rim')}
        strokeWidth="4"
      />
      <ellipse cx="402" cy="250" rx="44" ry="82" fill="#FFFFFF" opacity="0.13" transform="rotate(-20 402 250)" />
      <ellipse cx="486" cy="500" rx="62" ry="34" fill={palette.bodyDark} opacity="0.12" transform="rotate(-12 486 500)" />

      <path
        d="M382 206v34l22 16m92-50v34l-22 16M450 508v30m-24-14 24 14 24-14"
        stroke={palette.accent}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity={circuitOpacity}
        fill="none"
        filter={g('glow')}
      />
      <path
        d="M322 370c22 12 34 30 38 54m216-54c-22 12-34 30-38 54"
        stroke={palette.accent}
        strokeOpacity={markingOpacity}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      <g className="dragon-core">
        <circle cx="450" cy="430" r="30" fill={palette.bodyDark} stroke={palette.accent} strokeOpacity="0.65" strokeWidth="3" />
        <circle cx="450" cy="430" r="11" fill={palette.accent} opacity="0.85" filter={g('glow')} />
        <path d="M442 430l6 6 12-14" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {renderFace({ scale: 0.78, eyeY: 330, noseY: 388, mouthY: 392, cheekY: 374 })}

      <circle cx="450" cy="168" r="8" fill={palette.secondary} opacity="0.9" filter={g('glow')} />

      {hasCyberShield && (
        <path
          d="M450 446l30 11v22c0 18-12 30-30 37-18-7-30-19-30-37v-22l30-11Z"
          fill="none"
          stroke={palette.accent}
          strokeOpacity="0.7"
          strokeWidth="3"
          filter={g('glow')}
        />
      )}
      {hasGuardianCore && (
        <circle cx="450" cy="430" r="7" fill="#FFFFFF" opacity="0.95" filter={g('glow')} />
      )}
      {hasNeonHorns && (
        <g opacity="0.9" filter={g('glow')}>
          <circle cx="390" cy="198" r="5" fill={palette.accent} />
          <circle cx="510" cy="198" r="5" fill={palette.accent} />
        </g>
      )}
      {hasTechWings && (
        <g opacity="0.8" filter={g('glow')}>
          <path d="M334 398 292 370" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
          <path d="M566 398 608 370" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </g>
  )

  const headPath = isBaby
    ? 'M300 252c0-84 62-142 150-142s150 58 150 142c0 76-62 128-150 128s-150-52-150-128Z'
    : isTeen
      ? 'M296 252c0-80 66-136 154-136s154 56 154 136c0 74-64 126-154 126s-154-52-154-126Z'
      : 'M292 250c0-78 68-134 158-134s158 56 158 134c0 74-68 128-158 128s-158-54-158-128Z'

  const renderDragon = () => (
    <g>
      {renderWings()}

      {/* Curled, rounded tail */}
      <g className="dragon-tail">
        <path
          d="M548 520c58 4 102-22 104-66 2-34-30-54-56-38-18 11-14 37 4 42"
          stroke={palette.bodyMid}
          strokeWidth="34"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M560 514c42 0 74-20 76-50"
          stroke={palette.accent}
          strokeWidth="4"
          strokeOpacity={circuitOpacity}
          strokeLinecap="round"
          fill="none"
          filter={g('glow')}
        />
        <circle cx="612" cy="458" r="9" fill={palette.secondary} />
      </g>

      {/* Short feet and arms */}
      <ellipse cx="386" cy="562" rx="45" ry="23" fill={palette.bodyDark} />
      <ellipse cx="514" cy="562" rx="45" ry="23" fill={palette.bodyDark} />
      <path d="M366 566l-4 10m22-10v11m128-11v11m22-11 4 10" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="326" cy="466" rx="29" ry="43" fill={g('body')} stroke={g('rim')} strokeWidth="2" transform="rotate(-12 326 466)" />
      <ellipse cx="574" cy="466" rx="29" ry="43" fill={g('body')} stroke={g('rim')} strokeWidth="2" transform="rotate(12 574 466)" />

      {/* Chubby dimensional body */}
      <ellipse
        cx="450"
        cy="452"
        rx={isGuardian ? 140 : isBaby ? 124 : 132}
        ry={isGuardian ? 134 : isBaby ? 126 : 130}
        fill={g('body')}
        stroke={g('rim')}
        strokeWidth="3"
      />
      <ellipse cx="450" cy="474" rx="82" ry="92" fill={g('belly')} opacity="0.96" />
      <ellipse cx="410" cy="400" rx="36" ry="52" fill="#FFFFFF" opacity="0.1" transform="rotate(-18 410 400)" />

      {isGuardian && (
        <g opacity={markingOpacity}>
          <path d="M326 412c22-18 46-26 72-24m176 24c-22-18-46-26-72-24" stroke={palette.accent} strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M330 500c24 16 48 22 72 20m168-20c-24 16-48 22-72 20" stroke={palette.secondary} strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}

      {/* Chest device */}
      <g transform={`translate(450 470) scale(${badgeScale}) translate(-450 -470)`}>
        <path
          d="M450 416l38 14v30c0 26-16 42-38 50-22-8-38-24-38-50v-30l38-14Z"
          fill={g('shield')}
          stroke={palette.accent}
          strokeOpacity="0.75"
          strokeWidth="3"
        />
        <path
          d="M438 460l8 8 16-18"
          stroke={palette.accent}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter={g('glow')}
        />
        {isGuardian && (
          <path
            d="M450 398l58 20v38c0 36-24 58-58 70-34-12-58-34-58-70v-38l58-20Z"
            fill="none"
            stroke={palette.accent}
            strokeOpacity="0.34"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
        )}
      </g>

      {hasCyberShield && (
        <g filter={g('glow')}>
          <path
            d="M450 394l62 22v36c0 34-24 55-62 68-38-13-62-34-62-68v-36l62-22Z"
            fill={palette.accent}
            fillOpacity="0.1"
            stroke={palette.accent}
            strokeOpacity="0.62"
            strokeWidth="3"
          />
        </g>
      )}
      {hasGuardianCore && (
        <g className="dragon-core">
          <circle cx="450" cy="470" r="20" fill={g('core')} opacity="0.9" filter={g('glow')} />
          <circle cx="450" cy="470" r="7" fill="#FFFFFF" opacity="0.95" />
        </g>
      )}

      {/* Subtle body circuits */}
      <path
        d="M386 450c18 12 30 30 34 52m94-52c-18 12-30 30-34 52"
        stroke={palette.accent}
        strokeWidth="3"
        strokeOpacity={circuitOpacity}
        strokeLinecap="round"
        fill="none"
        filter={g('glow')}
      />
      <circle cx="386" cy="450" r="5" fill={palette.accent} opacity={circuitOpacity} />
      <circle cx="514" cy="450" r="5" fill={palette.accent} opacity={circuitOpacity} />

      {/* Head: same character identity at every stage */}
      <g transform={`translate(450 270) scale(${headScale}) translate(-450 -270)`}>
        <g className="dragon-head-group">
          {renderHorns()}
          <path d={headPath} fill={g('body')} stroke={g('rim')} strokeWidth="3" />
          <ellipse cx="380" cy="188" rx="52" ry="34" fill="#FFFFFF" opacity="0.11" transform="rotate(-22 380 188)" />

          <path
            d="M450 176v28m-20-12 20 12 20-12"
            stroke={palette.accent}
            strokeWidth="4"
            strokeOpacity={circuitOpacity}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter={g('glow')}
          />
          {isGuardian && (
            <g opacity={markingOpacity}>
              <path d="M418 158c8-12 20-18 32-18s24 6 32 18" stroke={palette.secondary} strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="450" cy="144" r="6" fill={palette.accent} filter={g('glow')} />
            </g>
          )}

          <ellipse cx="450" cy="306" rx="78" ry="50" fill={g('belly')} opacity="0.98" />
          {renderFace({ eyeY: 246, noseY: 292, mouthY: 318, cheekY: 316 })}

          <circle cx="316" cy="270" r="5" fill={palette.accent} opacity={circuitOpacity} />
          <circle cx="584" cy="270" r="5" fill={palette.accent} opacity={circuitOpacity} />
        </g>
      </g>
    </g>
  )

  const renderOverlay = () => {
    if (moodInfo.overlay === 'sparkle') {
      return (
        <g className="dragon-spark" opacity="0.9">
          <path d="M272 170l6 14 14 6-14 6-6 14-6-14-14-6 14-6 6-14Z" fill={palette.accent} />
          <path d="M628 202l5 11 11 5-11 5-5 11-5-11-11-5 11-5 5-11Z" fill={palette.secondary} opacity="0.8" />
          <circle cx="620" cy="150" r="5" fill={palette.accent} />
          <circle cx="286" cy="240" r="4" fill={palette.secondary} />
        </g>
      )
    }

    if (moodInfo.overlay === 'question') {
      return (
        <g className="dragon-question">
          <circle cx="620" cy="150" r="38" fill="#FFFFFF" opacity="0.9" stroke={palette.accent} strokeOpacity="0.35" strokeWidth="2" />
          <text x="620" y="164" textAnchor="middle" fontSize="38" fontWeight="700" fill={palette.bodyMid}>
            ?
          </text>
        </g>
      )
    }

    if (moodInfo.overlay === 'celebrate') {
      return (
        <g className="dragon-spark dragon-spark-celebrate" opacity="0.9">
          <path d="M265 175l7 16 16 7-16 7-7 16-7-16-16-7 16-7 7-16Z" fill={palette.accent} />
          <path d="M640 190l6 13 13 6-13 6-6 13-6-13-13-6 13-6 6-13Z" fill={palette.secondary} />
          <circle cx="300" cy="130" r="6" fill={palette.secondary} />
          <circle cx="610" cy="130" r="6" fill={palette.accent} />
          <circle cx="660" cy="260" r="5" fill={palette.accent} />
        </g>
      )
    }

    return null
  }

  return (
    <svg
      viewBox="0 0 900 700"
      className={`cyber-dragon-art ${className}`}
      data-stage={stageId}
      data-mood={moodId}
      role="img"
      aria-label={`${stageInfo.name} stage ${moodInfo.label.toLowerCase()} cyber dragon`}
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="34%" cy="24%" r="82%">
          <stop offset="0" stopColor={palette.bodyLight} />
          <stop offset="0.55" stopColor={palette.bodyMid} />
          <stop offset="1" stopColor={palette.bodyDark} />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="280" y1="160" x2="620" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={palette.accent} stopOpacity="0.55" />
          <stop offset="1" stopColor={palette.accent} stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id={`${id}-belly`} cx="50%" cy="25%" r="80%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.62" stopColor="#DCEBFF" />
          <stop offset="1" stopColor="#A9C8EC" />
        </radialGradient>
        <radialGradient id={`${id}-wing`} cx="30%" cy="20%" r="90%">
          <stop offset="0" stopColor={palette.wingLight} />
          <stop offset="1" stopColor={palette.wingDark} />
        </radialGradient>
        <linearGradient id={`${id}-horn`} x1="360" y1="90" x2="400" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={palette.bodyLight} />
          <stop offset="1" stopColor={palette.bodyDark} />
        </linearGradient>
        <radialGradient id={`${id}-eyeWhite`} cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D6E8FF" />
        </radialGradient>
        <radialGradient id={`${id}-iris`} cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#DCEBFF" />
          <stop offset="0.45" stopColor={palette.accent} />
          <stop offset="1" stopColor={palette.bodyMid} />
        </radialGradient>
        <radialGradient id={`${id}-cheek`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={palette.secondary} stopOpacity="0.42" />
          <stop offset="1" stopColor={palette.secondary} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-shield`} x1="410" y1="420" x2="490" y2="510" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={palette.bodyMid} />
          <stop offset="1" stopColor={palette.bodyDark} />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor={palette.accent} />
          <stop offset="1" stopColor={palette.bodyMid} />
        </radialGradient>
        <linearGradient id={`${id}-platform`} x1="250" y1="600" x2="650" y2="640" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="0.5" stopColor={palette.accent} stopOpacity="0.18" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.2" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#0F172A" floodOpacity="0.2" />
        </filter>
        <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Soft futuristic platform, no fantasy background */}
      <ellipse cx="450" cy="630" rx="210" ry="26" fill="#0F172A" opacity="0.12" filter={g('blur')} />
      <ellipse cx="450" cy="616" rx="205" ry="26" fill={g('platform')} stroke={palette.accent} strokeOpacity="0.28" strokeWidth="2" />
      <ellipse cx="450" cy="616" rx="150" ry="14" fill="none" stroke={palette.accent} strokeOpacity="0.2" strokeWidth="2" strokeDasharray="9 12" />
      <circle cx="270" cy="616" r="4" fill={palette.accent} opacity="0.55" />
      <circle cx="630" cy="616" r="4" fill={palette.secondary} opacity="0.65" />

      <g transform={`translate(450 430) scale(${bodyScale}) translate(-450 -430)`}>
        <g className="dragon-figure" filter={g('shadow')}>
          {isEgg ? renderEgg() : renderDragon()}
        </g>
      </g>

      {renderOverlay()}
    </svg>
  )
}

export default CyberDragonArt
