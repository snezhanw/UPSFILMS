// src/stores/userStore.js
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null
  }),

  actions: {
    // "Фейковый" вход (без Firebase)
    loginFake(name) {
      this.user = { name }
      localStorage.setItem('user', JSON.stringify(this.user))
    },

    // "Фейковый" выход
    logoutFake() {
      this.user = null
      localStorage.removeItem('user')
    },

    // Восстановить пользователя при перезапуске страницы
    restore() {
      const saved = localStorage.getItem('user')
      if (saved) {
        this.user = JSON.parse(saved)
      }
    }
  }
})
