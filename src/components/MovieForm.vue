<template>
  <div class="modal show d-block" tabindex="-1" style="background: rgba(0,0,0,0.6);">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ movie ? "Edit Movie" : "Add Movie" }}</h5>
          <button type="button" class="btn-close" @click="$emit('close')"></button>
        </div>
        <form @submit.prevent="submitForm">
          <div class="modal-body">
            <div class="mb-3">
              <input
                v-model="form.title"
                type="text"
                class="form-control"
                placeholder="Title"
                required
              />
            </div>
            <div class="mb-3">
              <input
                v-model="form.director"
                type="text"
                class="form-control"
                placeholder="Director"
                required
              />
            </div>
            <div class="mb-3">
              <textarea
                v-model="form.description"
                class="form-control"
                placeholder="Description"
                rows="3"
                required
              ></textarea>
            </div>
            <div class="mb-3">
              <input
                v-model.number="form.year"
                type="number"
                class="form-control"
                placeholder="Year (1900-2100)"
                min="1900"
                max="2100"
                required
              />
            </div>
            <div class="mb-3">
              <input
                v-model="form.genre"
                type="text"
                class="form-control"
                placeholder="Genre"
                required
              />
            </div>
            <div class="mb-3">
              <input
                v-model.number="form.rating"
                type="number"
                class="form-control"
                placeholder="Rating (1-5)"
                min="1"
                max="5"
                step="0.1"
                required
              />
            </div>
          </div>
          <div class="modal-footer">
            <button type="submit" class="btn btn-primary">
              {{ movie ? "Update" : "Add" }}
            </button>
            <button type="button" class="btn btn-secondary" @click="$emit('close')">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from "vue"

const props = defineProps({
  movie: Object
})

const emit = defineEmits(["submit", "close"])

const form = reactive({
  title: "",
  director: "",
  description: "",
  year: 2023,
  genre: "",
  rating: 1,
})

watch(
  () => props.movie,
  (movie) => {
    if (movie) {
      form.title = movie.title
      form.director = movie.director || ""
      form.description = movie.description
      form.year = movie.year
      form.genre = movie.genre
      form.rating = movie.rating || 1
    } else {
      form.title = ""
      form.director = ""
      form.description = ""
      form.year = 2023
      form.genre = ""
      form.rating = 1
    }
  },
  { immediate: true }
)

function submitForm() {
  if (form.rating < 1) form.rating = 1
  if (form.rating > 5) form.rating = 5
  if (form.year < 1900) form.year = 1900
  if (form.year > 2100) form.year = 2100

  emit("submit", { ...form })
}
</script>

<style scoped>
.modal.show {
  display: flex !important;
  align-items: center;
  justify-content: center;
}
</style>
