import { useState } from 'react'
import './QuizSection.css'

function QuizSection({ questions }) {
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)

  const handleOptionChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (Object.keys(answers).length < questions.length) {
      setResult({
        type: 'warning',
        message: 'Zaznacz odpowiedź w każdym z 3 pytań przed sprawdzeniem wyniku!',
      })
      return
    }

    let score = 0
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score += 1
      }
    })

    if (score === questions.length) {
      setResult({
        type: 'success',
        message: `Brawo! Twój wynik to ${score}/${questions.length} pkt. Jesteś prawdziwym ekspertem od Paryża!`,
      })
    } else {
      setResult({
        type: 'warning',
        message: `Twój wynik to ${score}/${questions.length} pkt. Przeczytaj uważnie nasz przewodnik powyżej i spróbuj jeszcze raz!`,
      })
    }
  }

  const handleReset = () => {
    setAnswers({})
    setResult(null)
  }

  return (
    <section id="quiz" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Sprawdź swoją wiedzę: Quiz o Paryżu</h2>
          <p>Odpowiedz na 3 krótkie pytania i zobacz, jak dobrze znasz stolicę Francji.</p>
        </div>

        <form className="quiz-box" onSubmit={handleSubmit}>
          {questions.map((q) => (
            <fieldset className="quiz-question" key={q.id}>
              <legend>{q.question}</legend>
              {q.options.map((option) => (
                <label className="quiz-option" key={option.value}>
                  <input
                    type="radio"
                    name={q.id}
                    value={option.value}
                    checked={answers[q.id] === option.value}
                    onChange={() => handleOptionChange(q.id, option.value)}
                  />
                  {option.label}
                </label>
              ))}
            </fieldset>
          ))}

          <div className="quiz-actions">
            <button type="submit" className="btn btn-primary">
              Sprawdź wynik
            </button>
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              Wyczyść odpowiedzi
            </button>
          </div>

          {result && (
            <div className={`quiz-result ${result.type}`} aria-live="polite">
              {result.message}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default QuizSection