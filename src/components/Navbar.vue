<template>
  <nav class="navbar navbar-expand-lg navbar-dark" style="background-color: #252159;">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">DuckHub</router-link>

      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item mt-1"><router-link class="nav-link" to="/">Home</router-link></li>
        <li class="nav-item mt-1"><router-link class="nav-link" to="/movies">Movies</router-link></li>
      </ul>

      <div class="d-flex align-items-center gap-2">
        <span v-if="user.token" class="text-light me-2">Logged in as: {{ user.email }}</span>

        <router-link
          v-if="!user.token"
          to="/login"
          class="btn auth-btn btn-sm"
        >Login</router-link>
        <router-link
          v-if="!user.token"
          to="/register"
          class="btn auth-btn btn-sm"
        >Register</router-link>

        <button v-if="user.token" @click="logout" class="btn auth-btn btn-sm">
          Logout
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from "vue"
import { useRouter } from "vue-router"
import { useGlobalStore } from "../stores/globalStores"

const store = useGlobalStore()
const router = useRouter()

const user = computed(() => store.user)

function logout() {
  store.logout()
  router.push("/")
}
</script>

<style scoped>
.auth-btn {
  background-color: #9282ec;
  border: none;
  color: #fbf7ff;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
}

.auth-btn:hover {
  background-color: #252159;
}
</style>
