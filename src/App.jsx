import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import AttractionsSection from './components/AttractionsSection'
import { ATTRACTIONS, STATS } from './data/parisData'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('parisTheme') === 'dark'
  })

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
    localStorage.setItem('parisTheme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev)
  }

  return (
    <>
      <Header darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />
      <main>
        <Hero
          subtitle="Odkryj serce Francji"
          title="Paryż – Miasto Świateł, Sztuki i Niezapomnianych Smaków"
          description="Zaplanuj swoją wymarzoną podróż nad Sekwanę. Poznaj ikoniczne zabytki, praktyczne wskazówki dla turystów i mniej znane sekrety stolicy Francji."
        />
        <AboutSection stats={STATS} />
        <AttractionsSection attractions={ATTRACTIONS} />
      </main>
    </>
  )
}

export default App