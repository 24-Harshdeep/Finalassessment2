import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from '../services/api'

export function useMovies() {
  return useQuery({
    queryKey: ['movies'],
    queryFn: async () => {
      const res = await api.getMovies()
      return res.data
    }
  })
}

export function useMovie(id) {
  return useQuery({
    queryKey: ['movie', id],
    queryFn: async () => {
      const res = await api.getMovieById(id)
      return res.data
    },
    enabled: !!id
  })
}

export function useFavorites() {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const res = await api.getFavorites()
      return res.data
    }
  })
}

export function useToggleFavorite() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, isFavorite }) => {
      const res = await api.toggleFavorite(id, isFavorite)
      return res.data
    },
    onMutate: async ({ id, isFavorite }) => {
      await qc.cancelQueries({ queryKey: ['movies'] })
      await qc.cancelQueries({ queryKey: ['favorites'] })
      await qc.cancelQueries({ queryKey: ['movie', id] })

      const previousMovies = qc.getQueryData(['movies'])
      const previousFavorites = qc.getQueryData(['favorites'])
      const previousMovie = qc.getQueryData(['movie', id])
      if (previousMovies) {
        qc.setQueryData(['movies'], (old) => {
          if (!old || !old.data) return old
          return {
            ...old,
            data: old.data.map((m) => (m.id === id ? { ...m, isFavorite } : m))
          }
        })
      }
      if (previousMovie) {
        qc.setQueryData(['movie', id], (old) => {
          if (!old || !old.data) return old
          return { ...old, data: { ...old.data, isFavorite } }
        })
      }
      if (previousFavorites) {
        qc.setQueryData(['favorites'], (old) => {
          if (!old) return old
          const currentList = old.data || []
          if (isFavorite) {
            const movieFromList = previousMovies?.data?.find((m) => m.id === id)
            if (!movieFromList) return old
            if (!currentList.find((m) => m.id === id)) {
              return { ...old, data: [...currentList, { ...movieFromList, isFavorite }] }
            }
            return old
          } else {
            return { ...old, data: currentList.filter((m) => m.id !== id) }
          }
        })
      }

      return { previousMovies, previousFavorites, previousMovie }
    },
    onError: (err, variables, context) => {
      if (context?.previousMovies) qc.setQueryData(['movies'], context.previousMovies)
      if (context?.previousFavorites) qc.setQueryData(['favorites'], context.previousFavorites)
      if (context?.previousMovie) qc.setQueryData(['movie', variables.id], context.previousMovie)
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['movies'] })
      qc.invalidateQueries({ queryKey: ['favorites'] })
      qc.invalidateQueries({ queryKey: ['movie'] })
    }
  })
}
