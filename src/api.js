import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000", // backend URL
});

// Attach token automatically if it exists
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// Get all movies (public)
export const getMovies = async () => {
  const res = await api.get("/movies/getMovies");
  return res.data;
};

// Get single movie by ID (public)
export const getMovieById = async (id) => {
  const res = await api.get(`/movies/getMovie/${id}`);
  return res.data;
};

// Get comments for a movie (public)
export const getMovieComments = async (id) => {
  const res = await api.get(`/movies/getComments/${id}`);
  return res.data;
};

// Add comment to a movie (authenticated)
export const addMovieComment = async (id, comment) => {
  const res = await api.post(`/movies/addComment/${id}`, { comment });
  return res.data;
};

// Admin routes
export const addMovie = async (movieData) => {
  const res = await api.post("/movies/addMovie", movieData);
  return res.data;
};

export const updateMovie = async (id, movieData) => {
  const res = await api.put(`/movies/updateMovie/${id}`, movieData);
  return res.data;
};

export const deleteMovie = async (id) => {
  const res = await api.delete(`/movies/deleteMovie/${id}`);
  return res.data;
};

export default api;
