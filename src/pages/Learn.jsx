import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import FeedbackMessage from '../components/ui/FeedbackMessage'
import DragonCompanion from '../components/dragon/DragonCompanion'
import XPFeedback from '../components/game/XPFeedback'
import { getLevelById, getNextLevel, getTierForLevel } from '../data/levels'
import { getLessonsByLevel } from '../data/lessons'
import { getQuizByLevel } from '../data/quizData'
import { useProgress } from '../hooks/useProgressCore'
import { useDragon } from '../hooks/useDragon'

function Learn({ requestedLevelId = null }) {
  const {
    xp,
    completedQuestionIds,
    completedLessonIds,
    awardCorrectAnswer,
    completeLesson,
    completeQuiz,
    currentLevel,
    getLevelState,
  } = useProgress()
  const { dragon, setMood } = useDragon()

  const requestedLevel = requestedLevelId ? getLevelById(requestedLevelId) : currentLevel
  const activeLevel = requestedLevel || currentLevel
  const levelLessons = getLessonsByLevel(activeLevel.id)
  const levelState = getLevelState(activeLevel.id)
  const activeQuiz = getQuizByLevel(activeLevel.id)
  const questions = activeQuiz?.questions || []
  const nextLevel = getNextLevel(activeLevel.id)

  const [lessonIndex, setLessonIndex] = useState(0)
  const [phase, setPhase] = useState('lesson') // lesson | quiz
  const [selectedCards, setSelectedCards] = useState({})
  const [checkpointSelections, setCheckpointSelections] = useState({})
  const [checkpointFeedback, setCheckpointFeedback] = useState({})
  const [activitySelections, setActivitySelections] = useState({})
  const [activityFeedback, setActivityFeedback] = useState({})

  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [feedback, setFeedback] = useState(null)
  const [xpBurst, setXpBurst] = useState(null)
  const [flowNotice, setFlowNotice] = useState(null)

  const activeLesson = levelLessons[lessonIndex] || levelLessons[0]
  const question = questions[questionIndex]
  const completedQuestions = questions.filter((questionItem) =>
    completedQuestionIds.includes(questionItem.id),
  )
  const allQuestionsAnswered = questions.length > 0 && completedQuestions.length === questions.length
  const quizComplete = Boolean(levelState?.quizComplete)
  const allLessonsComplete = Boolean(levelState?.lessonsComplete)
  const levelComplete = Boolean(levelState?.complete)
  const quizReady = allLessonsComplete
  const completedLessonsCount = levelLessons.filter((lesson) =>
    completedLessonIds.includes(lesson.id),
  ).length
  const earnedQuizXP = completedQuestions.reduce(
    (total, questionItem) => total + (questionItem.xpReward || activeQuiz?.xpPerCorrect || 0),
    0,
  )

  useEffect(() => {
    if (quizComplete || levelComplete) return
    if (phase !== 'lesson') return
    if (dragon.mood === 'happy' || dragon.mood === 'celebrating' || dragon.mood === 'excited') return
    if (activeLesson?.type === 'activity') {
      setMood('thinking')
      return
    }
    setMood('idle')
  }, [
    activeLesson?.id,
    activeLesson?.type,
    activeLevel.id,
    dragon.mood,
    quizComplete,
    levelComplete,
    setMood,
    phase,
  ])

  useEffect(() => {
    if (!flowNotice) return
    const timer = window.setTimeout(() => setFlowNotice(null), 3600)
    return () => window.clearTimeout(timer)
  }, [flowNotice])

  useEffect(() => {
    if (!activeQuiz || !allQuestionsAnswered) return
    if (quizComplete) return
    completeQuiz(activeQuiz.id)
    setMood('celebrating')
  }, [activeQuiz, allQuestionsAnswered, quizComplete, completeQuiz, setMood])

  // Locked levels cannot open any lesson content.
  if (!requestedLevel || !levelState?.unlocked) {
    return <Navigate to={`/learn/${currentLevel.id}`} replace />
  }

  // Unlocked roadmap levels without published content are shown honestly.
  // They never count as complete, so the following level stays locked.
  if (levelLessons.length === 0 && !activeQuiz) {
    const tier = getTierForLevel(activeLevel)
    return (
      <div className="space-y-6">
        <Card>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
            {tier?.label || 'Upcoming tier'}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
            Level {String(activeLevel.order).padStart(2, '0')} · {activeLevel.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cyber-brown-muted">
            This level is unlocked, but its lessons are not published yet. Tier 1 is fully playable — later tiers open as their content is added.
          </p>
          <p className="mt-2 text-sm text-cyber-brown-muted">{activeLevel.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/levels"><Button variant="secondary">View Level Map</Button></Link>
            <Link to="/"><Button>Back to Dashboard</Button></Link>
          </div>
        </Card>
        <DragonCompanion
          stage={dragon.stage}
          mood={dragon.mood}
          name={dragon.name}
          color={dragon.color}
          accessories={dragon.accessories}
          size="sm"
          message={`${dragon.name} is getting ready for the ${tier?.name || 'next'} tier.`}
        />
      </div>
    )
  }

  const resetQuestionState = () => {
    setSelectedOption(null)
    setFeedback(null)
  }

  const markCurrentLessonComplete = () => {
    if (!activeLesson) return
    if (!completedLessonIds.includes(activeLesson.id)) {
      completeLesson(activeLesson.id)
    }
  }

  const handleContinueLesson = () => {
    if (!activeLesson) return
    const isLastLesson = lessonIndex >= levelLessons.length - 1
    const nextLesson = levelLessons[lessonIndex + 1]
    const firstCompletion = !completedLessonIds.includes(activeLesson.id)

    markCurrentLessonComplete()
    setMood('happy')
    window.setTimeout(() => setMood('idle'), 900)

    if (firstCompletion) {
      setFlowNotice({
        tone: 'success',
        title: 'Lesson complete',
        message: isLastLesson
          ? `All lessons done. ${activeQuiz?.title || 'The checkpoint quiz'} is unlocked.`
          : `Next: ${nextLesson?.title || 'the checkpoint quiz'}.`,
      })
    }

    if (isLastLesson) {
      setPhase('quiz')
      resetQuestionState()
      return
    }
    setLessonIndex((index) => Math.min(index + 1, levelLessons.length - 1))
  }

  const handlePreviousLesson = () => {
    if (lessonIndex === 0) return
    setPhase('lesson')
    setLessonIndex((index) => Math.max(index - 1, 0))
    setFlowNotice(null)
    setMood('idle')
  }

  const handleSelectCard = (lessonId, cardId) => {
    setSelectedCards((current) => {
      const currentSet = new Set(current[lessonId] || [])
      if (currentSet.has(cardId)) currentSet.delete(cardId)
      else currentSet.add(cardId)
      return { ...current, [lessonId]: [...currentSet] }
    })
  }

  const handleCheckpointSelect = (lessonId, optionId) => {
    setCheckpointSelections((current) => ({ ...current, [lessonId]: optionId }))
    setCheckpointFeedback((current) => ({ ...current, [lessonId]: null }))
    setFlowNotice(null)
    setMood('thinking')
  }

  const handleCheckpointCheck = (lesson) => {
    const checkpoint = lesson?.checkpoint
    if (!checkpoint) return
    const selected = checkpointSelections[lesson.id]
    if (!selected) {
      setCheckpointFeedback((current) => ({ ...current, [lesson.id]: { type: 'missing' } }))
      return
    }
    if (selected === checkpoint.correctOptionId) {
      setCheckpointFeedback((current) => ({ ...current, [lesson.id]: { type: 'correct' } }))
      setMood('happy')
      window.setTimeout(() => setMood('idle'), 900)
    } else {
      setCheckpointFeedback((current) => ({ ...current, [lesson.id]: { type: 'incorrect' } }))
      setMood('thinking')
    }
  }

  const handleActivitySelect = (lessonId, itemId, optionId, correctOptionId) => {
    setFlowNotice(null)
    setActivitySelections((current) => ({
      ...current,
      [lessonId]: { ...(current[lessonId] || {}), [itemId]: optionId },
    }))
    const isCorrect = optionId === correctOptionId
    setActivityFeedback((current) => ({
      ...current,
      [lessonId]: { ...(current[lessonId] || {}), [itemId]: isCorrect ? 'correct' : 'incorrect' },
    }))
    setMood(isCorrect ? 'happy' : 'thinking')
  }

  const handleSequencePick = (lessonId, activityId, optionId, correctOrder) => {
    setFlowNotice(null)
    setActivitySelections((current) => {
      const prev = Array.isArray(current[lessonId]?.[activityId]) ? current[lessonId][activityId] : []
      if (prev.includes(optionId)) return current
      const nextOrder = [...prev, optionId]
      const result = { ...current, [lessonId]: { ...(current[lessonId] || {}), [activityId]: nextOrder } }
      // evaluate when complete
      if (nextOrder.length === correctOrder.length) {
        const isCorrect = nextOrder.every((v, i) => v === correctOrder[i])
        setActivityFeedback((fb) => ({
          ...fb,
          [lessonId]: { ...(fb[lessonId] || {}), [activityId]: isCorrect ? 'correct' : 'incorrect' },
        }))
        setMood(isCorrect ? 'happy' : 'thinking')
      } else {
        setMood('thinking')
      }
      return result
    })
  }

  const handleSequenceReset = (lessonId, activityId) => {
    setFlowNotice(null)
    setActivitySelections((current) => ({
      ...current,
      [lessonId]: { ...(current[lessonId] || {}), [activityId]: [] },
    }))
    setActivityFeedback((current) => ({
      ...current,
      [lessonId]: { ...(current[lessonId] || {}), [activityId]: null },
    }))
    setMood('thinking')
  }

  const handleMatchingSelect = (lessonId, activityId, pairId, optionId, correctOptionId) => {
    setFlowNotice(null)
    setActivitySelections((current) => ({
      ...current,
      [lessonId]: { ...(current[lessonId] || {}), [pairId]: optionId },
    }))
    const isCorrect = optionId === correctOptionId
    setActivityFeedback((current) => ({
      ...current,
      [lessonId]: { ...(current[lessonId] || {}), [pairId]: isCorrect ? 'correct' : 'incorrect' },
    }))
    setMood(isCorrect ? 'happy' : 'thinking')
  }

  const handleOptionSelect = (optionId) => {
    if (!quizReady || feedback?.type === 'correct') return
    setSelectedOption(optionId)
    setFlowNotice(null)
    setMood('thinking')
    if (feedback?.type === 'missing') setFeedback(null)
  }

  const handleCheckAnswer = () => {
    if (!quizReady) return
    if (!selectedOption) {
      setFeedback({ type: 'missing' })
      setMood('thinking')
      return
    }
    if (!question) return

    if (selectedOption === question.correctOptionId) {
      const reward = question.xpReward || activeQuiz?.xpPerCorrect || 0
      awardCorrectAnswer(question.id, reward)
      setMood('happy')
      setFeedback({ type: 'correct', reward })
      setXpBurst(reward)
    } else {
      setMood('thinking')
      setFeedback({ type: 'incorrect' })
    }
  }

  const handleNextQuestion = () => {
    if (!question || !quizReady) return
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((index) => index + 1)
      resetQuestionState()
      setFlowNotice({
        tone: 'success',
        title: 'Correct — XP earned',
        message: `Next: Question ${questionIndex + 2} of ${questions.length}.`,
      })
      setMood('idle')
      return
    }
    // Last question: mark quiz complete (idempotent). Completion screen also reacts to derived state.
    if (activeQuiz) {
      setFlowNotice(null)
      completeQuiz(activeQuiz.id)
      setMood('celebrating')
    }
  }

  const dragonMessage = phase === 'quiz'
    ? (!quizReady
        ? 'Finish the lessons first. I am here with you.'
        : feedback?.type === 'correct'
          ? `Great job! You earned +${feedback.reward} XP.`
          : feedback?.type === 'incorrect'
            ? 'Almost there! Think about the hint and try again.'
            : feedback?.type === 'missing'
              ? 'Choose an answer when you are ready.'
              : quizComplete
                ? levelComplete
                  ? nextLevel
                    ? activeLevel.order === 4
                      ? `Tier 1 complete! ${nextLevel.title} is unlocked.`
                      : `Level complete! ${nextLevel.title} is unlocked.`
                    : 'You completed every level. Amazing work!'
                  : 'Checkpoint complete! Finish the lessons to complete this level.'
                : selectedOption
                  ? 'Take your time. Check your answer when ready.'
                  : 'I am here with you. Read carefully and do your best.')
    : checkpointFeedback[activeLesson?.id]?.type === 'correct'
      ? 'Nice! You understood that one.'
      : checkpointFeedback[activeLesson?.id]?.type === 'incorrect'
        ? 'Good try. Read the hint and try again.'
        : 'I am learning with you. Take your time.'

  const lessonNumber = lessonIndex + 1
  const lessonProgressValue = lessonNumber
  const lessonProgressMax = Math.max(levelLessons.length, 1)
  const currentLessonCards = activeLesson?.cards || []
  const currentCheckpoint = activeLesson?.checkpoint || null
  const currentCheckpointSelection = checkpointSelections[activeLesson?.id] || null
  const currentCheckpointFeedback = checkpointFeedback[activeLesson?.id] || null
  const currentActivity = activeLesson?.activity || null
  const currentActivitySelections = activitySelections[activeLesson?.id] || {}
  const currentActivityFeedback = activityFeedback[activeLesson?.id] || {}

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
                  Level {String(activeLevel.order).padStart(2, '0')} · {activeLevel.title}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">
                  {phase === 'quiz'
                    ? (activeQuiz?.title || 'Checkpoint Quiz')
                    : activeLesson?.type === 'activity'
                      ? `Activity ${lessonNumber} of ${levelLessons.length}`
                      : `Lesson ${lessonNumber} of ${levelLessons.length}`}
                </h2>
                <p className="mt-2 text-sm text-cyber-brown-muted">
                  {phase === 'quiz'
                    ? 'Answer the questions to finish this level.'
                    : activeLesson?.objective}
                </p>
              </div>
              <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted px-3 py-2 text-right">
                <div className="flex items-center justify-end gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      phase === 'quiz'
                        ? 'bg-cyber-red'
                        : allLessonsComplete
                          ? 'bg-[#2F7A4F]'
                          : 'bg-cyber-blue'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
                    {phase === 'quiz' ? 'Checkpoint' : allLessonsComplete ? 'Lessons complete' : 'Learning'}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-cyber-brown">
                  {phase === 'quiz' ? `Quiz · ${completedQuestions.length}/${questions.length}` : `Lesson ${lessonNumber} / ${levelLessons.length}`}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <ProgressBar
                label={phase === 'quiz' ? 'Level checkpoint' : 'Lesson progress'}
                value={phase === 'quiz' ? completedQuestions.length : lessonProgressValue}
                max={phase === 'quiz' ? Math.max(questions.length, 1) : lessonProgressMax}
                color="blue"
              />
            </div>
          </Card>

          {flowNotice && (
            <div
              className={`flow-notice flex gap-3 rounded-xl border px-4 py-3 ${
                flowNotice.tone === 'warning'
                  ? 'border-cyber-red/20 bg-cyber-red-soft/35'
                  : 'border-cyber-blue/20 bg-cyber-blue-soft/45'
              }`}
              role="status"
            >
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                  flowNotice.tone === 'warning' ? 'bg-cyber-red' : 'bg-cyber-blue'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className={`text-sm font-semibold ${flowNotice.tone === 'warning' ? 'text-cyber-red' : 'text-cyber-blue-dark'}`}>
                  {flowNotice.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-cyber-brown-muted">{flowNotice.message}</p>
              </div>
            </div>
          )}

          {phase === 'lesson' && activeLesson && (
            <Card>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-blue">
                {activeLesson?.type === 'activity' ? 'Activity' : 'Lesson'}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-cyber-brown">{activeLesson.title}</h3>

              <div className="mt-6 space-y-4">
                {activeLesson.content.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-7 text-cyber-brown-muted sm:text-[15px]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {currentLessonCards.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">
                    {activeLesson.cardsTitle || 'Explore the cards'}
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {currentLessonCards.map((card) => {
                      const selected = (selectedCards[activeLesson.id] || []).includes(card.id)
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => handleSelectCard(activeLesson.id, card.id)}
                          className={`rounded-xl border p-4 text-left transition-colors ${
                            selected
                              ? 'border-cyber-blue/25 bg-cyber-blue-soft/40'
                              : 'border-cyber-border bg-white hover:bg-cyber-surface-muted'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="text-xl" aria-hidden="true">{card.icon}</span>
                            <div>
                              <p className="text-sm font-semibold text-cyber-brown">{card.label}</p>
                              <p className="mt-1 text-xs leading-relaxed text-cyber-brown-muted">{card.text}</p>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-2 text-xs text-cyber-brown-soft">Tap cards to highlight what you learn. This is not a quiz.</p>
                </div>
              )}

              {currentCheckpoint && (
                <div className="mt-6 rounded-xl border border-cyber-border bg-cyber-surface-muted/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-blue-dark">Quick check</p>
                  <p className="mt-2 text-sm font-medium text-cyber-brown">{currentCheckpoint.prompt}</p>
                  <div className="mt-3 space-y-2">
                    {currentCheckpoint.options.map((option) => {
                      const selected = currentCheckpointSelection === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleCheckpointSelect(activeLesson.id, option.id)}
                          className={`flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left text-sm transition-colors ${
                            selected
                              ? 'border-cyber-blue/25 bg-cyber-blue-soft/40 text-cyber-brown'
                              : 'border-cyber-border bg-white text-cyber-brown-muted hover:bg-cyber-surface-muted'
                          }`}
                        >
                          <span className={`h-4 w-4 rounded-full border ${selected ? 'border-cyber-blue bg-cyber-blue' : 'border-cyber-border-dark bg-white'}`} />
                          <span>{option.text}</span>
                        </button>
                      )
                    })}
                  </div>

                  {currentCheckpointFeedback?.type === 'missing' && (
                    <FeedbackMessage tone="warning" title="Choose an answer first.">
                      Pick one option to check your understanding.
                    </FeedbackMessage>
                  )}
                  {currentCheckpointFeedback?.type === 'correct' && (
                    <FeedbackMessage tone="success" title="Correct!">
                      {currentCheckpoint.explanation}
                    </FeedbackMessage>
                  )}
                  {currentCheckpointFeedback?.type === 'incorrect' && (
                    <FeedbackMessage tone="warning" title="Not quite. Try again.">
                      {currentCheckpoint.hint} No XP is lost.
                    </FeedbackMessage>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="text-xs text-cyber-brown-soft">Mini checkpoint. No XP loss.</p>
                    <Button variant="secondary" size="sm" onClick={() => handleCheckpointCheck(activeLesson)}>
                      Check
                    </Button>
                  </div>
                </div>
              )}

              {currentActivity && (
                <div className="mt-6 rounded-xl border border-cyber-border bg-white p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-blue-dark">
                    {currentActivity.label || 'Interactive activity'}
                  </p>
                  <h4 className="mt-2 text-base font-semibold text-cyber-brown">{currentActivity.title}</h4>
                  {currentActivity.prompt && (
                    <p className="mt-2 text-sm leading-relaxed text-cyber-brown-muted">{currentActivity.prompt}</p>
                  )}

                  {currentActivity.kind === 'single' && (
                    <div className="mt-4 space-y-3">
                      {currentActivity.options.map((option) => {
                        const selected = currentActivitySelections[currentActivity.id] === option.id
                        const isCorrect = selected && option.id === currentActivity.correctOptionId
                        const isWrong = selected && option.id !== currentActivity.correctOptionId
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleActivitySelect(activeLesson.id, currentActivity.id, option.id, currentActivity.correctOptionId)}
                            className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                              isCorrect
                                ? 'border-[#BFE0CA] bg-[#ECF7F0]'
                                : isWrong
                                  ? 'border-cyber-red/20 bg-cyber-red-soft/20'
                                  : selected
                                    ? 'border-cyber-blue/25 bg-cyber-blue-soft/40'
                                    : 'border-cyber-border bg-cyber-surface-muted/40 hover:bg-cyber-surface-muted'
                            }`}
                          >
                            <p className="text-sm font-medium text-cyber-brown">{option.text}</p>
                            {option.note && <p className="mt-1 text-xs text-cyber-brown-muted">{option.note}</p>}
                          </button>
                        )
                      })}
                      {currentActivityFeedback[currentActivity.id] === 'correct' && (
                        <FeedbackMessage tone="success" title="Good choice!">
                          {currentActivity.explanation}
                        </FeedbackMessage>
                      )}
                      {currentActivityFeedback[currentActivity.id] === 'incorrect' && (
                        <FeedbackMessage tone="warning" title="Not the safest choice.">
                          {currentActivity.wrongExplanation || currentActivity.explanation}
                        </FeedbackMessage>
                      )}
                      {!currentActivityFeedback[currentActivity.id] && (
                        <p className="text-xs text-cyber-brown-soft">Choose an answer to see feedback. No XP for this activity.</p>
                      )}
                    </div>
                  )}

                  {currentActivity.kind === 'scenarios' && (
                    <div className="mt-4 space-y-4">
                      {currentActivity.scenarios.map((scenario, sIndex) => {
                        const selected = currentActivitySelections[scenario.id]
                        const result = currentActivityFeedback[scenario.id]
                        return (
                          <div key={scenario.id} className="rounded-xl border border-cyber-border bg-cyber-surface-muted/40 p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">Scenario {sIndex + 1}</p>
                            <p className="mt-2 text-sm text-cyber-brown">{scenario.prompt}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {scenario.options.map((option) => {
                                const isSelected = selected === option.id
                                return (
                                  <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => handleActivitySelect(activeLesson.id, scenario.id, option.id, scenario.correctOptionId)}
                                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                                      isSelected && result === 'correct'
                                        ? 'border-[#BFE0CA] bg-[#ECF7F0] text-[#2F7A4F]'
                                        : isSelected && result === 'incorrect'
                                          ? 'border-cyber-red/20 bg-cyber-red-soft/30 text-cyber-red'
                                          : isSelected
                                            ? 'border-cyber-blue/25 bg-cyber-blue-soft/40 text-cyber-blue-dark'
                                            : 'border-cyber-border bg-white text-cyber-brown-muted hover:bg-cyber-surface-muted'
                                    }`}
                                  >
                                    {option.label}
                                  </button>
                                )
                              })}
                            </div>
                            {result === 'correct' && (
                              <p className="mt-3 text-sm text-[#2F7A4F]">{scenario.explanation}</p>
                            )}
                            {result === 'incorrect' && (
                              <p className="mt-3 text-sm text-cyber-brown-muted">{scenario.wrongExplanation || scenario.explanation}</p>
                            )}
                          </div>
                        )
                      })}
                      <p className="text-xs text-cyber-brown-soft">No XP for this activity. Learn from the feedback and continue.</p>
                    </div>
                  )}

                  {currentActivity.kind === 'sequence' && (() => {
                    const picked = Array.isArray(currentActivitySelections[currentActivity.id]) ? currentActivitySelections[currentActivity.id] : []
                    const result = currentActivityFeedback[currentActivity.id]
                    return (
                      <div className="mt-4 space-y-4">
                        <div className="grid gap-2 sm:grid-cols-2">
                          {currentActivity.options.map((option) => {
                            const pickIndex = picked.indexOf(option.id)
                            const pickedAlready = pickIndex !== -1
                            return (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() => handleSequencePick(activeLesson.id, currentActivity.id, option.id, currentActivity.correctOrder)}
                                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                                  pickedAlready
                                    ? 'border-cyber-blue/25 bg-cyber-blue-soft/40'
                                    : 'border-cyber-border bg-white hover:bg-cyber-surface-muted'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${pickedAlready ? 'bg-cyber-blue text-white' : 'bg-cyber-bg-alt text-cyber-brown-muted'}`}>
                                    {pickedAlready ? pickIndex + 1 : '•'}
                                  </span>
                                  <span className="text-sm font-medium text-cyber-brown">{option.label}</span>
                                </div>
                              </button>
                            )
                          })}
                        </div>
                        <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/50 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">Your order</p>
                          <p className="mt-2 text-sm text-cyber-brown-muted">
                            {picked.length > 0
                              ? picked.map((id, i) => {
                                  const opt = currentActivity.options.find((o) => o.id === id)
                                  return (i > 0 ? ' → ' : '') + (opt?.label || id)
                                }).join('')
                              : 'Tap the parts in order to build the network path.'}
                          </p>
                        </div>
                        {result === 'correct' && (
                          <FeedbackMessage tone="success" title="Correct order!">
                            {currentActivity.explanation}
                          </FeedbackMessage>
                        )}
                        {result === 'incorrect' && (
                          <FeedbackMessage tone="warning" title="Not quite. Try again.">
                            {currentActivity.wrongExplanation || 'That order is not correct. Reset and try again.'}
                          </FeedbackMessage>
                        )}
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs text-cyber-brown-soft">No XP for this activity.</p>
                          <Button variant="secondary" size="sm" onClick={() => handleSequenceReset(activeLesson.id, currentActivity.id)}>
                            Reset
                          </Button>
                        </div>
                      </div>
                    )
                  })()}

                  {currentActivity.kind === 'matching' && (
                    <div className="mt-4 space-y-4">
                      {(currentActivity.pairs || []).map((pair) => {
                        const selected = currentActivitySelections[pair.id]
                        const result = currentActivityFeedback[pair.id]
                        return (
                          <div key={pair.id} className="rounded-xl border border-cyber-border bg-cyber-surface-muted/40 p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">Threat / Situation</p>
                            <p className="mt-2 text-sm font-medium text-cyber-brown">{pair.prompt}</p>
                            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">Choose the best defense</p>
                            <div className="mt-2 grid gap-2 sm:grid-cols-2">
                              {(pair.options || []).map((option) => {
                                const isSelected = selected === option.id
                                return (
                                  <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => handleMatchingSelect(activeLesson.id, currentActivity.id, pair.id, option.id, pair.correctOptionId)}
                                    className={`rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                                      isSelected && result === 'correct'
                                        ? 'border-[#BFE0CA] bg-[#ECF7F0] text-[#2F7A4F]'
                                        : isSelected && result === 'incorrect'
                                          ? 'border-cyber-red/20 bg-cyber-red-soft/30 text-cyber-red'
                                          : isSelected
                                            ? 'border-cyber-blue/25 bg-cyber-blue-soft/40 text-cyber-blue-dark'
                                            : 'border-cyber-border bg-white text-cyber-brown-muted hover:bg-cyber-surface-muted'
                                    }`}
                                  >
                                    {option.label}
                                  </button>
                                )
                              })}
                            </div>
                            {result === 'correct' && <p className="mt-3 text-sm text-[#2F7A4F]">{pair.explanation}</p>}
                            {result === 'incorrect' && <p className="mt-3 text-sm text-cyber-brown-muted">{pair.wrongExplanation || pair.explanation}</p>}
                          </div>
                        )
                      })}
                      <p className="text-xs text-cyber-brown-soft">No XP for this activity. Learn from the feedback and continue.</p>
                    </div>
                  )}
                </div>
              )}
              <div className="mt-6 rounded-xl border border-cyber-blue/15 bg-cyber-blue-soft/30 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyber-blue-dark">Key takeaways</p>
                <ul className="mt-3 space-y-2">
                  {activeLesson.keyTakeaways.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-cyber-brown-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cyber-border pt-5">
                <Button variant="ghost" onClick={handlePreviousLesson} disabled={lessonIndex === 0}>
                  Previous
                </Button>
                <div className="flex items-center gap-3">
                  <p className="text-xs text-cyber-brown-soft">
                    {completedLessonIds.includes(activeLesson.id) ? 'Lesson saved as complete.' : 'Continue to save this lesson.'}
                  </p>
                  <Button onClick={handleContinueLesson}>
                    {lessonIndex === levelLessons.length - 1 ? 'Continue to Quiz →' : 'Next Lesson →'}
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {phase === 'quiz' && (
            <Card id="quiz-section" className="scroll-mt-24">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-red/80">Checkpoint</p>
                  <h3 className="mt-2 text-xl font-semibold text-cyber-brown">{activeQuiz?.title || 'Knowledge Check'}</h3>
                  <p className="mt-2 text-sm text-cyber-brown-muted">Answer correctly to earn XP and complete this level.</p>
                </div>
                <div className="relative rounded-xl border border-cyber-border bg-cyber-surface-muted px-3 py-2 text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">Per correct answer</p>
                  <p className="mt-0.5 text-sm font-semibold text-cyber-blue">+{activeQuiz?.xpPerCorrect || 0} XP</p>
                </div>
              </div>

              {!quizReady && !quizComplete && (
                <div className="mt-6">
                  <FeedbackMessage tone="warning" title="Finish the lessons first">
                    Complete all {levelLessons.length} lessons to open this checkpoint.
                  </FeedbackMessage>
                  <div className="mt-4">
                    <Button variant="secondary" onClick={() => setPhase('lesson')}>Back to lessons</Button>
                  </div>
                </div>
              )}

              {quizComplete ? (
                <div className="mt-6 rounded-2xl border border-cyber-blue/20 bg-cyber-blue-soft/30 p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cyber-blue text-white">
                    <CheckIcon className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-blue">
                    {levelComplete ? 'Level Complete' : 'Quiz Complete'}
                  </p>
                  <h4 className="mt-2 text-2xl font-semibold text-cyber-brown">
                    {levelComplete ? `${activeLevel.title} Complete!` : 'Quiz Complete!'}
                  </h4>
                  {levelComplete && nextLevel && (
                    <p className="mt-3 inline-flex rounded-full border border-cyber-blue/20 bg-white px-3 py-1 text-[11px] font-semibold text-cyber-blue">
                      Level {nextLevel.order} unlocked
                    </p>
                  )}
                  {quizComplete && (
                    <div className="mx-auto mt-5 max-w-md">
                      <DragonCompanion
                        stage={dragon.stage}
                        mood={dragon.mood}
                        name={dragon.name}
                        color={dragon.color}
                        accessories={dragon.accessories}
                        size="sm"
                        message={
                          levelComplete
                            ? nextLevel
                              ? `${dragon.name} is ready for ${nextLevel.title}.`
                              : `${dragon.name} reached the final Guardian form with you.`
                            : `${dragon.name} is proud of your checkpoint win.`
                        }
                        className="bg-white/90"
                      />
                    </div>
                  )}
                  <p className="mt-2 text-sm text-cyber-brown-muted">
                    {levelComplete
                      ? activeLevel.order === 4
                        ? 'Tier 1 complete. Your Dragon is ready for the next stage.'
                        : `Level ${activeLevel.order} complete. Keep going!`
                      : 'Finish every lesson to mark this level complete.'}
                  </p>
                  <div className="mx-auto mt-5 grid max-w-md gap-3 sm:grid-cols-3">
                    <CompletionStat label="XP Earned" value={`+${earnedQuizXP} XP`} />
                    <CompletionStat label="Questions" value={`${completedQuestions.length} / ${questions.length}`} />
                    <CompletionStat label="Milestone" value={`${Math.min(xp, activeLevel.milestoneXP)} / ${activeLevel.milestoneXP}`} />
                  </div>
                  {levelComplete && nextLevel && (
                    <p className="mt-5 text-sm text-cyber-brown-muted">
                      Next Journey: <span className="font-semibold text-cyber-brown">{nextLevel.title}</span>
                    </p>
                  )}
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    {levelComplete && nextLevel ? (
                      <Link to={`/learn/${nextLevel.id}`}>
                        <Button>Continue to Level {nextLevel.order}</Button>
                      </Link>
                    ) : (
                      <Link to="/">
                        <Button>Back to Dashboard</Button>
                      </Link>
                    )}
                    <Link to="/levels">
                      <Button variant="secondary">View Level Map</Button>
                    </Link>
                  </div>
                </div>
              ) : question ? (
                <div className={`mt-6 ${!quizReady ? 'pointer-events-none opacity-60' : ''}`}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-cyber-brown-muted">Question {questionIndex + 1} of {questions.length}</span>
                    <span className="text-cyber-brown-soft">Single choice</span>
                  </div>
                  <div className="mt-3">
                    <ProgressBar
                      label="Quiz progress"
                      value={completedQuestions.length}
                      max={questions.length}
                      color="blue"
                      size="sm"
                    />
                  </div>

                  <p className="mt-5 text-base font-medium text-cyber-brown">{question.prompt}</p>

                  <div className="mt-4 space-y-3">
                    {question.options.map((option) => {
                      const selected = selectedOption === option.id
                      const isCorrect = feedback?.type === 'correct' && option.id === question.correctOptionId
                      const isWrongSelection = feedback?.type === 'incorrect' && selected
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleOptionSelect(option.id)}
                          aria-pressed={selected}
                          disabled={!quizReady || feedback?.type === 'correct'}
                          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            isCorrect
                              ? 'border-cyber-blue/40 bg-cyber-blue-soft/60 text-cyber-brown'
                              : isWrongSelection
                                ? 'border-cyber-red/30 bg-cyber-red-soft/40 text-cyber-brown'
                                : selected
                                  ? 'border-cyber-blue/30 bg-cyber-blue-soft/50 text-cyber-brown'
                                  : 'border-cyber-border bg-white text-cyber-brown-muted hover:border-cyber-border-dark hover:bg-cyber-surface-muted'
                          } ${feedback?.type === 'correct' ? 'cursor-default' : ''}`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              isCorrect || selected
                                ? 'border-cyber-blue bg-cyber-blue'
                                : isWrongSelection
                                  ? 'border-cyber-red bg-cyber-red'
                                  : 'border-cyber-border-dark bg-white'
                            }`}
                          >
                            {(selected || isCorrect) && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                          </span>
                          <span className="flex-1">{option.text}</span>
                          {isCorrect && <span className="text-xs font-semibold text-cyber-blue">Correct</span>}
                          {isWrongSelection && <span className="text-xs font-semibold text-cyber-red">Try again</span>}
                        </button>
                      )
                    })}
                  </div>

                  {feedback?.type === 'missing' && (
                    <FeedbackMessage tone="warning" title="Please select an answer first.">
                      Choose one option, then check your answer.
                    </FeedbackMessage>
                  )}
                  {feedback?.type === 'correct' && (
                    <FeedbackMessage tone="success" title="Correct!">
                      {question.explanation} <span className="font-semibold text-cyber-blue">+{feedback.reward} XP earned.</span>
                    </FeedbackMessage>
                  )}
                  {feedback?.type === 'incorrect' && (
                    <FeedbackMessage tone="warning" title="Almost there! Try again.">
                      {question.hint || question.explanation} No XP lost — learning is part of the journey.
                    </FeedbackMessage>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-cyber-border pt-5">
                    <p className="text-xs text-cyber-brown-soft">
                      {feedback?.type === 'correct' ? 'XP earned. Keep going.' : 'Wrong answers are learning opportunities. No XP is lost.'}
                    </p>
                    <div className="relative">
                      {xpBurst && (
                        <XPFeedback amount={xpBurst} onDone={() => setXpBurst(null)} />
                      )}
                      {feedback?.type === 'correct' ? (
                        <Button onClick={handleNextQuestion}>
                          {questionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                        </Button>
                      ) : (
                        <Button onClick={handleCheckAnswer}>Check Answer</Button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-cyber-border-dark bg-cyber-surface-muted/60 p-6 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-cyber-border bg-white text-sm font-semibold text-cyber-blue">
                    Q
                  </div>
                  <p className="mt-3 text-sm font-semibold text-cyber-brown">No questions loaded</p>
                  <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-cyber-brown-muted">
                    This checkpoint will show questions when they are available. You can return to the level map without losing progress.
                  </p>
                </div>
              )}
            </Card>
          )}
        </div>

        <div className="space-y-4">
          {!quizComplete && (
            <DragonCompanion
              key={`${activeLevel.id}-${phase}`}
              stage={dragon.stage}
              mood={dragon.mood}
              name={dragon.name}
              color={dragon.color}
              accessories={dragon.accessories}
              size="md"
              message={dragonMessage}
              className="dragon-greeting xl:sticky xl:top-24"
            />
          )}

          <Card>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyber-brown-soft">Level progress</p>
            <div className="mt-4 space-y-3">
              <ProgressBar label="Lessons completed" value={completedLessonsCount} max={Math.max(levelLessons.length, 1)} color="blue" size="sm" />
              <ProgressBar label="Quiz progress" value={completedQuestions.length} max={Math.max(questions.length, 1)} color="red" size="sm" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">Total XP</p>
                <p className="mt-1 font-semibold text-cyber-brown">{xp} XP</p>
              </div>
              <div className="rounded-xl border border-cyber-border bg-cyber-surface-muted/60 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyber-brown-soft">Level</p>
                <p className="mt-1 font-semibold text-cyber-brown">{String(activeLevel.order).padStart(2, '0')}</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {levelLessons.map((lesson, index) => {
                const active = phase === 'lesson' && lesson.id === activeLesson?.id
                const complete = completedLessonIds.includes(lesson.id)
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      setPhase('lesson')
                      setLessonIndex(index)
                      setFlowNotice(null)
                      setMood('idle')
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      active ? 'border-cyber-blue/20 bg-cyber-blue-soft/40' : 'border-cyber-border bg-white hover:bg-cyber-surface-muted'
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${complete ? 'bg-[#2F7A4F] text-white' : active ? 'bg-cyber-blue text-white' : 'bg-cyber-bg-alt text-cyber-brown-muted'}`}>
                      {complete ? <CheckIcon className="h-4 w-4" /> : index + 1}
                    </span>
                    <span className={`min-w-0 flex-1 text-sm ${active ? 'font-semibold text-cyber-blue-dark' : 'text-cyber-brown'}`}>{lesson.title}</span>
                  </button>
                )
              })}
              <button
                type="button"
                onClick={() => { setPhase('quiz'); setFlowNotice(null); setMood('idle') }}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  phase === 'quiz' ? 'border-cyber-red/20 bg-cyber-red-soft/20' : 'border-cyber-border bg-white hover:bg-cyber-surface-muted'
                }`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${quizComplete ? 'bg-[#2F7A4F] text-white' : phase === 'quiz' ? 'bg-cyber-red text-white' : 'bg-cyber-bg-alt text-cyber-brown-muted'}`}>
                  {quizComplete ? <CheckIcon className="h-4 w-4" /> : 'Q'}
                </span>
                <span className={`min-w-0 flex-1 text-sm ${phase === 'quiz' ? 'font-semibold text-cyber-brown' : 'text-cyber-brown'}`}>{activeQuiz?.title || 'Quiz'}</span>
              </button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

function CompletionStat({ label, value }) {
  return (
    <div className="rounded-xl border border-cyber-border bg-white px-4 py-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyber-brown-soft">{label}</p>
      <p className="mt-1 text-lg font-semibold text-cyber-brown">{value}</p>
    </div>
  )
}

function CheckIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Remounts Learn when the route level changes so interaction state starts clean.
 */
function LearnRoute() {
  const { levelId } = useParams()
  return <Learn key={levelId || 'current'} requestedLevelId={levelId} />
}

export default LearnRoute








