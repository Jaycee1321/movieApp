import { createApp } from "vue"
import { createRouter, createWebHistory } from "vue-router"
import { createPinia } from "pinia"
import App from "./App.vue"
import "notyf/notyf.min.css"

// Pages
import HomePage from "./pages/HomePage.vue"
import Movies from "./pages/Movies.vue"
import MovieDetails from "./pages/MovieDetails.vue"
import Login from "./pages/Login.vue"
import Register from "./pages/Register.vue"

// Router setup
const routes = [
  { path: "/", component: HomePage },
  { path: "/movies", component: Movies },
  { path: "/movies/:id", component: MovieDetails },
  { path: "/login", component: Login },
  { path: "/register", component: Register }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Create app + Pinia
const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

// Route guard (admin protection)
import { useGlobalStore } from "./stores/globalStores"

router.beforeEach((to, from, next) => {
  const store = useGlobalStore()

  if (to.meta.requiresAdmin && !store.user.isAdmin) {
    return next("/") // redirect non-admins
  }

  next()
})

app.use(router)

// Mount app
app.mount("#app")
