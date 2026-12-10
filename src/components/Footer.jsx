import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h3>ParyżPrzewodnik</h3>
          <p>
            Edukacyjno-podróżnicza aplikacja internetowa poświęcona stolicy Francji, zmigrowana do
            React + Vite z automatycznym wdrażaniem przez GitHub Actions.
          </p>
        </div>

        <div className="footer-col">
          <h3>Szybka nawigacja</h3>
          <ul className="footer-links">
            <li>
              <a href="#o-paryzu">O mieście</a>
            </li>
            <li>
              <a href="#atrakcje">Najważniejsze atrakcje</a>
            </li>
            <li>
              <a href="#ciekawostki">Ciekawostki i FAQ</a>
            </li>
            <li>
              <a href="#quiz">Quiz wiedzy</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Przydatne źródła zewnętrzne</h3>
          <ul className="footer-links">
            <li>
              <a href="https://parisjetaime.com/eng/" target="_blank" rel="noopener noreferrer">
                Oficjalne Biuro Turystyki w Paryżu
              </a>
            </li>
            <li>
              <a href="https://www.louvre.fr/en" target="_blank" rel="noopener noreferrer">
                Oficjalna strona Muzeum w Luwrze
              </a>
            </li>
            <li>
              <a href="https://pl.wikipedia.org/wiki/Pary%C5%BC" target="_blank" rel="noopener noreferrer">
                Paryż w encyklopedii Wikipedia
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; 2026 Wiktor Ochab 103451 – Przewodnik po Paryżu (React + Vite). Wszystkie prawa zastrzeżone.</p>
      </div>
    </footer>
  )
}

export default Footer