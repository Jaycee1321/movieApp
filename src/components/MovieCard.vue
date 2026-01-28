<template>
  <div class="movie-card">
    <h3>{{ movie.title }}</h3>

    <!-- Star rating -->
    <div class="star-wrapper">
      <div class="stars-back">★★★★★</div>
      <div
        class="stars-front"
        :style="{ width: `${Math.min(Math.max(Number(movie.rating) || 0, 0), 5)/5 * 100}%` }"
      >★★★★★</div>
    </div>

    <p>Rating: {{ (Number(movie.rating) || 0).toFixed(1) }}</p>

    <!-- View Movie button -->
    <button class="view-btn" @click="$emit('details', movie._id)">View Movie</button>

    <!-- Admin buttons -->
    <div v-if="isAdmin" class="card-actions">
      <button @click.stop="$emit('edit', movie)">Edit</button>
      <button @click.stop="$emit('delete', movie._id)">Delete</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"
import { useGlobalStore } from "../stores/globalStores"

defineProps({
  movie: Object
})

const store = useGlobalStore()
const isAdmin = computed(() => store.user.isAdmin)
</script>

<style scoped>
.movie-card {
  width: 220px;
  background: #fffade;
  border-radius: 12px;
  box-shadow: 0 6px 14px rgba(37,33,89,0.25);
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.2s;
  min-height: 200px;
  position: relative;
}

.movie-card:hover {
  transform: translateY(-6px);
}

.movie-card h3 {
  color: #252159;
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.movie-card p {
  color: #9282ec;
  font-weight: bold;
  margin-top: 0.5rem;
  font-size: 1rem;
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

/* View Movie button */
.view-btn {
  background-color: #9282ec;
  border: none;
  color: #fbf7ff;
  padding: 0.4rem 0.8rem;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 0.6rem;
  width: 100%;
  transition: background-color 0.2s;
}

.view-btn:hover {
  background-color: #252159;
}

/* Admin buttons */
.card-actions {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.8rem;
}

.card-actions button {
  background-color: #9282ec;
  border: none;
  color: #fbf7ff;
  padding: 0.3rem 0.6rem;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  font-size: 0.85rem;
  transition: background-color 0.2s;
}

.card-actions button:hover {
  background-color: #252159;
}
</style>
