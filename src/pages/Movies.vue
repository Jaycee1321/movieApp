<template>
  <div class="movies-page">
    <h1>Movies</h1>

    <div v-if="loading" class="loading">Loading movies...</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <div v-else>
      <div v-if="movies.length === 0" class="no-movies">No movies available.</div>

      <!-- Movies grid -->
     <div class="movies-grid">
       <MovieCard
         v-for="movie in movies"
         :key="movie._id"
         :movie="movie"
         @details="goToDetails"
         @edit="editMovie"
         @delete="deleteMovieById"
       />
     </div>

    </div>

    <!-- Admin Add Movie button -->
    <div v-if="user.isAdmin" class="add-movie">
      <button @click="showAddModal = true">Add New Movie</button>
    </div>

    <!-- Add/Edit Movie Modal -->
    <MovieForm
      v-if="showAddModal"
      :movie="editingMovie"
      @close="closeModal"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import { useRouter } from "vue-router"
import { Notyf } from "notyf"
import MovieCard from "../components/MovieCard.vue"
import MovieForm from "../components/MovieForm.vue"
import { useGlobalStore } from "../stores/globalStores"
import { getMovies, addMovie, updateMovie, deleteMovie } from "../api"

const movies = ref([])
const loading = ref(false)
const error = ref("")
const showAddModal = ref(false)
const editingMovie = ref(null)
const notyf = new Notyf()

const store = useGlobalStore()
const user = computed(() => store.user)
const router = useRouter()

// Fetch movies
async function fetchMovies() {
  loading.value = true
  error.value = ""
  try {
    const data = await getMovies()
    movies.value = Array.isArray(data) ? data : data.movies || []
  } catch (err) {
    console.error(err)
    error.value = err.response?.data?.message || "Failed to load movies"
    notyf.error(error.value)
  } finally {
    loading.value = false
  }
}

// Navigate to movie details
function goToDetails(id) {
  if (!id) return
  router.push(`/movies/${id}`)
}

// Admin: edit
function editMovie(movie) {
  editingMovie.value = { ...movie }
  showAddModal.value = true
}

// Admin: delete
async function deleteMovieById(id) {
  if (!confirm("Are you sure you want to delete this movie?")) return
  try {
    await deleteMovie(id)
    movies.value = movies.value.filter(m => m._id !== id)
    notyf.success("Movie deleted")
  } catch (err) {
    console.error(err)
    notyf.error(err.response?.data?.message || "Failed to delete movie")
  }
}

// Add/Edit movie submission
async function handleSubmit(movieData) {
  try {
    movieData.rating = Math.min(Math.max(movieData.rating || 1, 1), 5)
    movieData.year = Math.min(Math.max(movieData.year || 1900, 1900), 2100)

    let res
    if (editingMovie.value) {
      res = await updateMovie(editingMovie.value._id, movieData)
      const index = movies.value.findIndex(m => m._id === editingMovie.value._id)
      if (index !== -1) movies.value[index] = res.updatedMovie || res
      notyf.success("Movie updated")
    } else {
      res = await addMovie(movieData)
      movies.value.push(res.movie || res)
      notyf.success("Movie added")
    }

    closeModal()
  } catch (err) {
    console.error("Movie save error:", err)
    const serverData = err.response?.data || {}
    const msg = serverData.message || serverData.error?.message || serverData.error || "Failed to save movie"
    notyf.error(msg)
  }
}

// Close modal
function closeModal() {
  showAddModal.value = false
  editingMovie.value = null
}

onMounted(fetchMovies)
</script>

<style scoped>
.movies-page {
  padding: 2rem;
  font-family: sans-serif;
  background-color: #fbf7ff;
}

h1 {
  text-align: center;
  color: #252159;
  margin-bottom: 2rem;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
  justify-items: center;
  margin-top: 1rem;
}

.add-movie {
  display: flex;
  justify-content: center;
  margin-top: 2rem;
}

.add-movie button {
  background-color: #9282ec;
  border: none;
  padding: 0.6rem 1.2rem;
  color: #fbf7ff;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
}

.add-movie button:hover {
  background-color: #252159;
  color: #fffade;
}

.loading,
.error,
.no-movies {
  text-align: center;
  font-size: 1.1rem;
  margin-top: 1rem;
  color: #252159;
}
.error {
  color: red;
}
</style>
