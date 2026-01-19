import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieCard({ movie, onToggleFavorite }) {
  if (!movie) return null

  const handleToggle = (e) => {
    e.preventDefault()
    onToggleFavorite && onToggleFavorite(movie.id, !movie.isFavorite)
  }

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`} className="poster-link">
        <img src={movie.posterUrl} alt={movie.title} className="poster" />
        <div className="overlay">View Details</div>
      </Link>
      <div className="meta">
        <h3 className="title">{movie.title}</h3>
        <div className="sub">{movie.releaseYear} • {movie.genre} • ⭐ {movie.rating}</div>
        <button className={movie.isFavorite ? 'fav active' : 'fav'} onClick={handleToggle}>
          {movie.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>
      </div>
    </article>
  )
}
