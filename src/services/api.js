import axios from 'axios'

const api = axios.create({
  baseURL: 'https://backendapi-cwp7.onrender.com/api'
})

export const getMovies = () => api.get('/movies')
export const getMovieById = (id) => api.get(`/movies/${id}`)
export const toggleFavorite = (id, isFavorite) => api.put(`/movies/${id}/favorite`, { isFavorite })
export const getFavorites = () => api.get('/movies/favorites/list')

export default api
