import React from 'react'
import MovieCard from '../components/MovieCard'
import { useFavorites, useToggleFavorite } from '../hooks/useMovies'

export default function Favourites() {
  const { data, isLoading, isError } = useFavorites()
  const mutation = useToggleFavorite()

  if (isLoading) return <p>Loading favorites...</p>
  if (isError) return <p>Failed to load favorites.</p>

  const movies = data?.data || []

  return (
    <section className="favourites">
      <h1>{movies.length} movies in your favorites</h1>
      {movies.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="grid">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} onToggleFavorite={(id, isFav) => mutation.mutate({ id, isFavorite: isFav })} />
          ))}
        </div>
      )}
    </section>
  )
}
