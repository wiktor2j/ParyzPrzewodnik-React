function AttractionCard({ title, tag, category, image, alt, description }) {
  return (
    <article className="card">
      <img src={image} alt={alt} className="card-img" loading="lazy" />
      <div className="card-body">
        <div className="card-meta">
          <span className="card-tag">{tag}</span>
          <span className="card-category">{category}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default AttractionCard