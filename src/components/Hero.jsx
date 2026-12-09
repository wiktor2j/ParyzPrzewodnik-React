import './Hero.css'

function Hero({ subtitle, title, description }) {
  return (
    <section className="hero">
      <div className="container hero-content">
        <p className="hero-subtitle">{subtitle}</p>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
        <div className="hero-buttons">
          <a href="#atrakcje" className="btn btn-primary">
            Poznaj atrakcje
          </a>
          <a href="#quiz" className="btn btn-secondary">
            Rozwiąż quiz o Paryżu
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero