import { useState } from 'react'
import AttractionCard from './AttractionCard'
import './AttractionsSection.css'

const CATEGORIES = ['Wszystkie', 'Architektura', 'Sztuka i kultura']

function AttractionsSection({ attractions }) {
  const [selectedCategory, setSelectedCategory] = useState('Wszystkie')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredAttractions = attractions.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Wszystkie' || item.category === selectedCategory
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  const handleResetFilters = () => {
    setSelectedCategory('Wszystkie')
    setSearchQuery('')
  }

  return (
    <section id="atrakcje" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Najważniejsze atrakcje turystyczne</h2>
          <p>
            Filtruj zabytki według kategorii lub wpisz słowo kluczowe, aby szybko znaleźć interesujące
            Cię miejsce.
          </p>
        </div>

        <div className="filter-controls">
          <div className="filter-buttons" role="group" aria-label="Filtruj atrakcje według kategorii">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="search-input"
            placeholder="Szukaj atrakcji (np. Luwr, gotyk)..."
            aria-label="Szukaj atrakcji turystycznych"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>

        {filteredAttractions.length > 0 ? (
          <div className="attractions-grid">
            {filteredAttractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                title={attraction.title}
                tag={attraction.tag}
                category={attraction.category}
                image={attraction.image}
                alt={attraction.alt}
                description={attraction.description}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>Nie znaleziono atrakcji pasujących do podanych kryteriów.</p>
            <button type="button" className="btn btn-outline" onClick={handleResetFilters}>
              Pokaż wszystkie atrakcje
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default AttractionsSection