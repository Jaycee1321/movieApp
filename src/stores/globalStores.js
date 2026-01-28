import { defineStore } from "pinia"
import { reactive } from "vue"
import api from "../api"

export const useGlobalStore = defineStore("globalStore", () => {
  const user = reactive({
    token: localStorage.getItem("token") || null,
    email: localStorage.getItem("email") || null,
    isAdmin: localStorage.getItem("isAdmin") === "true" || false,
  })

  // Login
  async function login(email, password) {
    try {
      const res = await api.post("/users/login", { email, password })
      const token = res.data.access
      const isAdmin = res.data.user?.isAdmin || false

      user.token = token
      user.email = email
      user.isAdmin = Boolean(isAdmin)

      localStorage.setItem("token", token)
      localStorage.setItem("email", email)
      localStorage.setItem("isAdmin", isAdmin ? "true" : "false")
      return true
    } catch (err) {
      console.error("Login failed:", err.response?.data?.message || err)
      throw new Error(err.response?.data?.message || "Login failed")
    }
  }

  // Register
  async function register(name, email, password) {
    try {
      const res = await api.post("/users/register", { name, email, password })
      const token = res.data.access
      const isAdmin = res.data.user?.isAdmin || false

      user.token = token
      user.email = email
      user.isAdmin = isAdmin

      localStorage.setItem("token", token)
      localStorage.setItem("email", email)
      localStorage.setItem("isAdmin", isAdmin)

      return true
    } catch (err) {
      console.error("Register failed:", err.response?.data?.message || err)
      throw new Error(err.response?.data?.message || "Register failed")
    }
  }

  function logout() {
    user.token = null
    user.email = null
    user.isAdmin = false
    localStorage.removeItem("token")
    localStorage.removeItem("email")
    localStorage.removeItem("isAdmin")
  }

  return { user, login, register, logout }
})
