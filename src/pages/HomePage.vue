<template>
  <div class="homepage d-flex justify-content-center align-items-center vh-100">
    <div class="welcome-section text-center p-4 rounded shadow">
      <h1 class="display-3">Welcome to DuckHub!</h1>
      <p class="lead mb-4">
        Discover your favorite movies! Click the button below to browse all movies.
      </p>
      <button class="btn btn-purple btn-lg" @click="goToMovies">Browse Movies</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"

const router = useRouter()

function goToMovies() {
  router.push("/movies")
}
</script>

<style scoped>
.homepage {
  background: linear-gradient(135deg, #9282ec, #fbf7ff);
}

.welcome-section {
  max-width: 500px;
  color: #252159;
  background-color: rgba(255, 255, 255, 0.85);
}

.btn-purple {
  background-color: #252159;
  color: #fff;
  border-radius: 8px;
  font-weight: bold;
  transition: background 0.2s;
}

.btn-purple:hover {
  background-color: #3b37a5;
  color: #fff;
}
</style>
