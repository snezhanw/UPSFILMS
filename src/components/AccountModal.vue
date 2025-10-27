<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal">
      <h2>{{ user ? 'Welcome!' : 'Login to UpsFilms' }}</h2>

      <div v-if="!user" class="login-form">
        <input v-model="username" type="text" placeholder="Enter your name" />
        <input v-model="email" type="email" placeholder="Email (optional)" />
        <button @click="login">Login</button>
      </div>

      <div v-else class="welcome">
        <p>Hello, <strong>{{ user.name }}</strong> 👋</p>
        <button @click="logout">Logout</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/userStore'

const store = useUserStore()
const username = ref('')
const email = ref('')

const user = store.user

function login() {
  if (!username.value) return alert('Enter your name!')
  store.login(username.value, email.value)
}

function logout() {
  store.logout()
  close()
}

function close() {
  store.showModal = false
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: #111;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
  width: 300px;
  text-align: center;
}

.modal h2 {
  color: white;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.login-form input {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.6rem;
  border: none;
  border-radius: 8px;
  background: #222;
  color: white;
}

.login-form button,
.welcome button {
  background: white;
  color: black;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.2rem;
  cursor: pointer;
  font-weight: 600;
}

.login-form button:hover,
.welcome button:hover {
  background: #ccc;
}

.welcome p {
  color: #fff;
  margin-bottom: 1rem;
}
</style>
