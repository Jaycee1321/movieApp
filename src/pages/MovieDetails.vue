<template>
  <div class="container my-4 movie-details">
    <div v-if="loadingMovie" class="text-center fw-bold text-primary">Loading movie...</div>
    <div v-else-if="errorMovie" class="text-center fw-bold text-danger">{{ errorMovie }}</div>

    <div v-else-if="movie" class="row">
      <!-- Left: Movie Info -->
      <div class="col-md-6 mb-3">
        <div class="card shadow-sm p-3 bg-cream">
          <h2 class="title">{{ movie.title }}</h2>
          <p class="director"><strong>Directed by:</strong> {{ movie.director || "N/A" }}</p>

          <!-- Star Rating -->
          <div class="star-wrapper my-2">
            <div class="stars-back">★★★★★</div>
            <div
              class="stars-front"
              :style="{ width: `${Math.min(Math.max(Number(movie.rating) || 0, 0), 5)/5 * 100}%` }"
            >★★★★★</div>
          </div>

          <p><strong>Description:</strong> {{ movie.description }}</p>
          <p><strong>Genre:</strong> {{ movie.genre }}</p>
          <p><strong>Year:</strong> {{ movie.year }}</p>
          <p><strong>Rating:</strong> {{ movie.rating || "N/A" }}</p>
        </div>
      </div>


      <!-- Right: Comments -->
      <div class="col-md-6 mb-3">
        <div class="card shadow-sm p-3 bg-cream comments-section">
          <h3 class="title">Comments</h3>

          <div v-if="loadingComments" class="text-center fw-bold text-primary">Loading comments...</div>
          <div v-else-if="errorComments" class="text-center fw-bold text-danger">{{ errorComments }}</div>

          <div v-else>
            <div v-if="comments.length === 0" class="text-muted">No comments yet.</div>
            <ul class="list-group list-group-flush mt-2">
              <li
                v-for="c in comments"
                :key="c._id || c.timestamp"
                class="list-group-item bg-cream text-dark border-0 px-0"
              >
                <strong>{{ c.username }}:</strong> {{ c.text }}
              </li>
            </ul>
          </div>

          <!-- Add Comment -->
          <div class="input-group mt-3">
            <input
              type="text"
              class="form-control"
              v-model="newComment"
              placeholder="Write a comment..."
              @keyup.enter="submitComment"
              :disabled="!isLoggedIn || commentSubmitting"
            />
            <button
              class="btn btn-purple"
              @click="submitComment"
              :disabled="!isLoggedIn || commentSubmitting"
            >
              {{ isLoggedIn ? 'Submit' : 'Login to comment' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- No Movie Found -->
    <div v-else class="text-center fw-bold text-danger">No movie found.</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Notyf } from "notyf";
import api from "../api";
import { useGlobalStore } from "../stores/globalStores";

const route = useRoute();
const router = useRouter();
const notyf = new Notyf();
const store = useGlobalStore();

const movieId = route.params.id;
const movie = ref(null);
const comments = ref([]);
const newComment = ref("");
const loadingMovie = ref(false);
const loadingComments = ref(false);
const errorMovie = ref("");
const errorComments = ref("");
const commentSubmitting = ref(false);

const isLoggedIn = computed(() => !!store.user.token);

// Fetch movie
async function fetchMovie() {
  if (!movieId) return;
  loadingMovie.value = true;
  errorMovie.value = "";
  try {
    const { data } = await api.get(`/movies/getMovie/${movieId}`);
    movie.value = data.movie;
  } catch (err) {
    errorMovie.value = err.response?.data?.message || "Failed to fetch movie";
    notyf.error(errorMovie.value);
  } finally {
    loadingMovie.value = false;
  }
}

// Fetch comments
async function fetchComments() {
  if (!movieId) return;
  loadingComments.value = true;
  errorComments.value = "";
  try {
    const { data } = await api.get(`/movies/getComments/${movieId}`);
    comments.value = data.comments || [];
  } catch (err) {
    errorComments.value = err.response?.data?.message || "Failed to load comments";
    notyf.error(errorComments.value);
  } finally {
    loadingComments.value = false;
  }
}

// Add comment and refresh list
async function submitComment() {
  if (!newComment.value.trim()) return;

  if (!isLoggedIn.value) {
    notyf.error("You must log in to add a comment");
    return;
  }

  commentSubmitting.value = true;
  try {
    // Send to backend
    await api.post(`/movies/addComment/${movieId}`, {
      text: newComment.value
    });

    // Fetch updated comments from server
    await fetchComments();

    newComment.value = "";
    notyf.success("Comment added");
  } catch (err) {
    console.error(err);
    notyf.error(err.response?.data?.message || "Failed to add comment");
  } finally {
    commentSubmitting.value = false;
  }
}

onMounted(() => {
  if (movieId) {
    fetchMovie();
    fetchComments();
  } else {
    notyf.error("Invalid movie ID, redirecting to home");
    setTimeout(() => router.push("/"), 1500);
  }
});
</script>

<style scoped>
.bg-cream {
  background-color: #fbf7ff !important;
  border-radius: 12px;
}

.title {
  color: #252159;
  font-weight: bold;
}

.star-wrapper {
  position: relative;
  display: inline-block;
  font-size: 1.2rem;
  line-height: 1;
  margin: 0.5rem 0;
}

.stars-back {
  color: #ccc;
}

.stars-front {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  white-space: nowrap;
  color: #f5c518;
}

.director {
  color: #252159;
  margin-bottom: 0.5rem;
  font-style: italic;
}

.btn-purple {
  background-color: #9282ec;
  color: #fbf7ff;
  font-weight: bold;
  border-radius: 5px;
  transition: background-color 0.2s;
}

.btn-purple:hover {
  background-color: #252159;
  color: #fffade;
}

input:disabled {
  background-color: #eee;
}
button:disabled {
  cursor: not-allowed;
}

.comments-section ul li {
  color: #252159;
}
</style>
