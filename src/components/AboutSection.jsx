import './AboutSection.css'

function AboutSection({ stats }) {
  return (
    <section id="o-paryzu" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Dlaczego warto odwiedzić Paryż?</h2>
          <p>
            Stolica Francji to jedno z najczęściej odwiedzanych miast świata, łączące wielowiekową
            historię z nowoczesnym stylem życia.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h3>Stolica kultury i architektury</h3>
            <p>
              Paryż leży w północnej części Francji, nad malowniczą rzeką Sekwaną. Miasto słynie z
              szerokich bulwarów zaprojektowanych w XIX wieku przez barona Haussmanna, klimatycznych
              kawiarni na rogach ulic oraz światowej klasy muzeów.
            </p>
            <p>
              Niezależnie od tego, czy interesuje Cię sztuka w Luwrze, gotycka architektura katedry
              Notre-Dame, czy spacer po artystycznym wzgórzu Montmartre, każda z 20 dzielnic (tzw.{' '}
              <em>arrondissements</em>) oferuje zupełnie inne oblicze miasta.
            </p>
            <ul className="facts-list">
              <li>
                <strong>Populacja:</strong> ok. 2,1 mln w granicach miasta (ponad 12 mln w aglomeracji)
              </li>
              <li>
                <strong>Waluta:</strong> Euro (EUR)
              </li>
              <li>
                <strong>Język urzędowy:</strong> francuski
              </li>
              <li>
                <strong>Najlepszy czas na wizytę:</strong> kwiecień–czerwiec oraz wrzesień–październik
              </li>
            </ul>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.id}>
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection