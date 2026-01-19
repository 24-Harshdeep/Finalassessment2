import React from 'react'
import MovieCard from '../components/MovieCard'
import { useMovies, useToggleFavorite } from '../hooks/useMovies'

export default function Home() {
  const { data, isLoading, isError } = useMovies()
  const mutation = useToggleFavorite()

  if (isLoading) return <p>Loading movies...</p>
  if (isError) return <p>Failed to load movies.</p>

  const movies = data?.data || []

  return (
    <section className="home">
      <h1>All Movies</h1>
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} onToggleFavorite={(id, isFav) => mutation.mutate({ id, isFavorite: isFav })} />
        ))}
      </div>
    </section>
  )
}
