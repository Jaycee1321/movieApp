<template>
  <div class="auth-page">
    <h1>Register</h1>
    <form @submit.prevent="handleRegister">
      <div class="form-group">
        <label>Name</label>
        <input v-model="name" type="text" placeholder="Enter name" required />
      </div>
      <div class="form-group">
        <label>Email</label>
        <input v-model="email" type="email" placeholder="Enter email" required />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input v-model="password" type="password" placeholder="Enter password" required />
      </div>
      <button :disabled="!name || !email || !password">Register</button>
    </form>

    <p>
      Already have an account? <router-link to="/login">Login here</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { Notyf } from "notyf"
import { useGlobalStore } from "../stores/globalStores"

const name = ref("")
const email = ref("")
const password = ref("")
const router = useRouter()
const store = useGlobalStore()
const notyf = new Notyf()

async function handleRegister() {
  try {
    await store.register(name.value, email.value, password.value)
    notyf.success("Registration successful")

    if (store.user.isAdmin) {
      router.push("/admin-dashboard")
    } else {
      router.push("/")
    }
  } catch (err) {
    notyf.error(err.message)
  }
}
</script>

<style scoped>
.auth-page {
  max-width: 400px;
  margin: 3rem auto;
  padding: 2rem;
  background-color: #fbf7ff;
  border-radius: 10px;
}

h1 {
  text-align: center;
  color: #252159;
}

.form-group {
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
}

input {
  padding: 0.5rem;
  border-radius: 5px;
  border: 1px solid #9282ec;
}

button {
  width: 100%;
  padding: 0.5rem;
  background-color: #9282ec;
  color: #fbf7ff;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background-color: #252159;
}
</style>
