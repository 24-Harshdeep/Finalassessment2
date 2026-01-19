import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useMovie, useToggleFavorite } from '../hooks/useMovies'

export default function Details() {
  const { id } = useParams()
  const { data, isLoading, isError } = useMovie(id)
  const mutation = useToggleFavorite()

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Failed to load movie.</p>

  const movie = data?.data
  if (!movie) return <p>Movie not found.</p>

  return (
    <section className="details">
      <Link to="/">Home</Link>
      <div className="details-inner">
        <img src={movie.posterUrl} alt={movie.title} />
        <div className="info">
          <h2>{movie.title}</h2>
          <p>{movie.genre} • {movie.releaseYear} • ⭐ {movie.rating}</p>
          <p><strong>Director:</strong> {movie.director}</p>
          <p>{movie.description}</p>
          <button onClick={() => mutation.mutate({ id: movie.id, isFavorite: !movie.isFavorite })}>
            {movie.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </section>
  )
}
