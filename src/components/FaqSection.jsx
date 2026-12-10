import { useState } from 'react'
import './FaqSection.css'

function FaqSection({ items }) {
  const [openId, setOpenId] = useState(null)

  const handleToggle = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id))
  }

  return (
    <section id="ciekawostki" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Ciekawostki i praktyczne porady (FAQ)</h2>
          <p>Kliknij wybrane pytanie poniżej, aby rozwinąć odpowiedź i poznać fakty o Paryżu.</p>
        </div>

        <div className="faq-container">
          {items.map((item) => {
            const isOpen = openId === item.id
            return (
              <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.id}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FaqSection