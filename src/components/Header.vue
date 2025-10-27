<template>
  <header class="header">
    <div></div>
    <div class="acc" @click="toggleAuth">
      <img v-if="user && user.photoURL" :src="user.photoURL" class="avatar" />
      <span v-if="user">{{ user.displayName }}</span>
      <button v-else class="acc-btn">Acc</button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { loginWithGoogle, logout, onUserChanged } from '../firebase';

const user = ref(null);

onMounted(() => {
  const unsub = onUserChanged(u => { user.value = u; });
  onUnmounted(unsub);
});

async function toggleAuth() {
  if (!user.value) {
    try {
      await loginWithGoogle();
    } catch(e) {
      console.error(e);
      alert('Ошибка входа: ' + e.message);
    }
  } else {
    await logout();
  }
}
</script>

<style scoped>
.header{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;border-bottom:1px solid rgba(255,255,255,0.03)}
.acc{display:flex;gap:10px;align-items:center;cursor:pointer}
.acc-btn{background:var(--accent);border:none;padding:8px 12px;color:white;border-radius:8px}
.avatar{width:36px;height:36px;border-radius:50%;object-fit:cover}
</style>
