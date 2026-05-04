import { useState, useCallback } from 'react'

const QUESTIONS = [
  {
    id: 1,
    question: 'Qual é a diferença entre tradução literal e transcriação?',
    options: ['A tradução literal converte palavra por palavra, enquanto a transcriação adapta o sentido, tom e referências culturais', 'Não há diferença', 'A transcriação é mais barata', 'A tradução literal é mais criativa'],
    correct: 0,
  },
  {
    id: 2,
    question: 'O que são "embeddings multilíngues"?',
    options: ['Dicionários digitais', 'Arquivos de áudio em múltiplos idiomas', 'Bancos de dados de traduções literais', 'Representações vetoriais de palavras de diferentes idiomas em um mesmo espaço matemático'],
    correct: 3,
  },
  {
    id: 3,
    question: 'O que é "lip-sync automático"?',
    options: ['Tradução de textos escritos', 'Ajuste da fala ao movimento da boca em vídeos', 'Geração de legendas automáticas', 'Dublagem sem emoção'],
    correct: 1,
  },
  {
    id: 4,
    question: 'O que significa NLP na apresentação?',
    options: ['Neural Language Pro', 'Processamento de Linguagem Natural', 'New Language Platform', 'Numeric Language Protocol'],
    correct: 1,
  },
  {
    id: 5,
    question: 'Na transcriação, qual desses elementos NÃO precisa ser mantido?',
    options: ['Sentido original', 'Tom de voz', 'Tradução palavra por palavra', 'Impacto emocional'],
    correct: 2,
  },
  {
    id: 6,
    question: 'A tradução literal de "dê seus pulos" para inglês seria:',
    options: ['Figure it out', 'Do your jumps', 'Deal with it', 'Make it work'],
    correct: 1,
  },
  {
    id: 7,
    question: 'A expressão "chutar o balde" em inglês seria:',
    options: ['Kick the bucket ', 'Throw the bucket', 'Lose it / Snap / Give up', 'Kick something'],
    correct: 2,
  },
  {
    id: 8,
    question: 'Qual é a tradução correta de "mamão com açúcar" em inglês?',
    options: ['Papaya with sugar', 'Sweet papaya', 'Easy peasy', 'Piece of cake'],
    correct: 3,
  },
  {
    id: 9,
    question: 'No contexto de embeddings multilíngues, o que significa duas palavras estarem "próximas no espaço vetorial"?',
    options: ['Que têm a mesma pronúncia', 'Que pertencem ao mesmo idioma', 'Que possuem significados semanticamente relacionados ou equivalentes', 'Que têm o mesmo número de letras'],
    correct: 2,
  },
  {
    id: 10,
    question: 'Qual seria a principal limitação dos modelos de IA na transcriação em comparação com um tradutor humano experiente?',
    options: ['Os modelos de IA são sempre mais lentos', 'Podem não captar nuances culturais muito específicas, humor subjetivo ou contextos sociais recentes que não estavam nos dados de treinamento', 'Os modelos custam mais caro', 'Os modelos só funcionam com textos curtos'],
    correct: 1,
  },
]

type Phase = 'start' | 'question' | 'feedback' | 'results'

const LABELS = ['A', 'B', 'C', 'D']

function getGrade(score: number, total: number): { label: string; color: string } {
  const pct = score / total
  if (pct === 1) return { label: 'PERFEITO', color: '#7cb9e8' }
  if (pct >= 0.8) return { label: 'EXCELENTE', color: '#7cb9e8' }
  if (pct >= 0.6) return { label: 'BOM', color: '#a8d8ea' }
  if (pct >= 0.4) return { label: 'MEDIANO', color: '#ffa94d' }
  return { label: 'TENTE NOVAMENTE', color: '#ff6b6b' }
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
            <div className="start-badge">Desafio da IA</div>
            <h1 className="start-title">
              Você<br />aprendeu<br />mesmo?
            </h1>
            <p className="start-sub">
              10 perguntas · boa sorte!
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
              COMEÇAR QUIZ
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
              <span className="q-score">PONTOS: {score}</span>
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
                  {isCorrect ? 'CORRETO!' : 'RESPOSTA ERRADA'}
                </span>
                <button className="btn-next" onClick={advance}>
                  {currentIdx + 1 >= QUESTIONS.length ? 'VER RESULTADOS' : 'PROXIMA →'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── RESULTS SCREEN ── */}
        {phase === 'results' && (
          <div className="screen results-screen">
            <div className="results-label">QUIZ COMPLETO</div>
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
                ? 'PERFEITO, parece que você prestou bastante atenção!'
                : score >= 8
                  ? 'Otimo, acertou quase todas.'
                  : score >= 6
                    ? 'Legal, acertou bastante'
                    : score >= 4
                      ? 'É... ta bom.'
                      : 'Mandou mal, mas com mais atenção você consegue!'}
            </p>
            <button className="btn-primary" onClick={restart}>
              JOGAR NOVAMENTE
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
