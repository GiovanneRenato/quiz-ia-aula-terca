import { useState, useCallback } from 'react'

const QUESTIONS = [
  {
    id: 1,
    question: 'What is the chemical symbol for gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    correct: 2,
  },
  {
    id: 2,
    question: 'Which planet in our solar system has the most moons?',
    options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
    correct: 1,
  },
  {
    id: 3,
    question: 'In what year did the Berlin Wall fall?',
    options: ['1987', '1989', '1991', '1993'],
    correct: 1,
  },
  {
    id: 4,
    question: 'What is the longest river in the world?',
    options: ['Amazon', 'Yangtze', 'Mississippi', 'Nile'],
    correct: 3,
  },
  {
    id: 5,
    question: 'Who wrote the novel "One Hundred Years of Solitude"?',
    options: ['Pablo Neruda', 'Isabel Allende', 'Gabriel García Márquez', 'Jorge Luis Borges'],
    correct: 2,
  },
  {
    id: 6,
    question: 'What is the speed of light in a vacuum (km/s)?',
    options: ['299,792', '199,792', '399,792', '499,792'],
    correct: 0,
  },
  {
    id: 7,
    question: 'Which element has the atomic number 79?',
    options: ['Silver', 'Platinum', 'Gold', 'Copper'],
    correct: 2,
  },
  {
    id: 8,
    question: 'The Great Barrier Reef is located off the coast of which country?',
    options: ['New Zealand', 'Indonesia', 'Philippines', 'Australia'],
    correct: 3,
  },
  {
    id: 9,
    question: 'What programming language was created by Guido van Rossum?',
    options: ['Ruby', 'Python', 'Perl', 'Go'],
    correct: 1,
  },
  {
    id: 10,
    question: 'In which year did the first iPhone launch?',
    options: ['2005', '2006', '2007', '2008'],
    correct: 2,
  },
]

type Phase = 'start' | 'question' | 'feedback' | 'results'

const LABELS = ['A', 'B', 'C', 'D']

function getGrade(score: number, total: number): { label: string; color: string } {
  const pct = score / total
  if (pct === 1) return { label: 'PERFECT', color: '#7cb9e8' }
  if (pct >= 0.8) return { label: 'EXCELLENT', color: '#7cb9e8' }
  if (pct >= 0.6) return { label: 'GOOD', color: '#a8d8ea' }
  if (pct >= 0.4) return { label: 'AVERAGE', color: '#ffa94d' }
  return { label: 'TRY AGAIN', color: '#ff6b6b' }
}

export default function Quiz() {
  const [phase, setPhase] = useState<Phase>('start')
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [animIn, setAnimIn] = useState(true)
  const question = QUESTIONS[currentIdx]
  const isCorrect = selected === question?.correct

  const handleAnswer = useCallback(
    (idx: number) => {
      if (phase !== 'question') return
      setSelected(idx)
      if (idx === question.correct) setScore((s) => s + 1)
      setPhase('feedback')
    },
    [phase, question],
  )

  const advance = () => {
    setAnimIn(false)
    setTimeout(() => {
      if (currentIdx + 1 >= QUESTIONS.length) {
        setPhase('results')
      } else {
        setCurrentIdx((i) => i + 1)
        setSelected(null)
        setPhase('question')
      }
      setAnimIn(true)
    }, 300)
  }

  const restart = () => {
    setAnimIn(false)
    setTimeout(() => {
      setPhase('start')
      setCurrentIdx(0)
      setSelected(null)
      setScore(0)
      setAnimIn(true)
    }, 300)
  }

  const grade = getGrade(score, QUESTIONS.length)

  return (
    <div className="quiz-shell">
      {/* Decorative grid overlay */}
      <div className="grid-overlay" aria-hidden="true" />

      <div className={`quiz-card ${animIn ? 'anim-in' : 'anim-out'}`}>
        {/* ── START SCREEN ── */}
        {phase === 'start' && (
          <div className="screen">
            <div className="start-badge">TRIVIA CHALLENGE</div>
            <h1 className="start-title">
              ARE YOU<br />SMART<br />ENOUGH?
            </h1>
            <p className="start-sub">
              10 questions · no second chances
            </p>
            <div className="start-divider" />
            <button
              className="btn-primary"
              onClick={() => {
                setAnimIn(false)
                setTimeout(() => {
                  setPhase('question')
                  setAnimIn(true)
                }, 300)
              }}
            >
              START QUIZ
            </button>
          </div>
        )}

        {/* ── QUESTION SCREEN ── */}
        {(phase === 'question' || phase === 'feedback') && question && (
          <div className="screen">
            {/* Header */}
            <div className="q-header">
              <span className="q-counter">
                {String(currentIdx + 1).padStart(2, '0')} / {String(QUESTIONS.length).padStart(2, '0')}
              </span>
              <span className="q-score">SCORE: {score}</span>
            </div>

            {/* Question */}
            <div className="q-number-bg" aria-hidden="true">
              {String(currentIdx + 1).padStart(2, '0')}
            </div>
            <h2 className="q-text">{question.question}</h2>

            {/* Options */}
            <div className="options-grid">
              {question.options.map((opt, i) => {
                let state = 'idle'
                if (phase === 'feedback') {
                  if (i === question.correct) state = 'correct'
                  else if (i === selected) state = 'wrong'
                  else state = 'dimmed'
                }
                return (
                  <button
                    key={i}
                    className={`option-btn option-${state}`}
                    onClick={() => handleAnswer(i)}
                    disabled={phase === 'feedback'}
                  >
                    <span className="option-label">{LABELS[i]}</span>
                    <span className="option-text">{opt}</span>
                    {phase === 'feedback' && i === question.correct && (
                      <span className="option-icon">✓</span>
                    )}
                    {phase === 'feedback' && i === selected && i !== question.correct && (
                      <span className="option-icon">✗</span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Feedback */}
            {phase === 'feedback' && (
              <div className={`feedback-bar ${selected === question.correct ? 'feedback-correct' : 'feedback-wrong'}`}>
                <span className="feedback-msg">
                  {isCorrect ? 'CORRECT!' : 'WRONG ANSWER'}
                </span>
                <button className="btn-next" onClick={advance}>
                  {currentIdx + 1 >= QUESTIONS.length ? 'SEE RESULTS' : 'NEXT →'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── RESULTS SCREEN ── */}
        {phase === 'results' && (
          <div className="screen results-screen">
            <div className="results-label">QUIZ COMPLETE</div>
            <div className="score-display">
              <span className="score-num">{score}</span>
              <span className="score-denom">/{QUESTIONS.length}</span>
            </div>
            <div className="grade-badge" style={{ color: grade.color, borderColor: grade.color }}>
              {grade.label}
            </div>
            <div className="results-breakdown">
              {QUESTIONS.map((q, i) => {
                // We need answers tracked — use a local approach
                return null
              })}
            </div>
            <p className="results-sub">
              {score === QUESTIONS.length
                ? 'A flawless run. Exceptional knowledge across all 10 categories.'
                : score >= 8
                  ? 'Outstanding performance. You clearly know your stuff.'
                  : score >= 6
                    ? 'A solid effort. Room to push higher next time.'
                    : score >= 4
                      ? 'Not bad, but the knowledge gaps are showing.'
                      : 'The questions won this round. Study up and try again.'}
            </p>
            <button className="btn-primary" onClick={restart}>
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
