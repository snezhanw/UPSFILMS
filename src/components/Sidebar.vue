<template>
  <aside class="sidebar">
    <h2 class="logo">UpsFilms</h2>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/favourites">Favourites</router-link>
      <router-link to="/last">Last</router-link>
      <div class="genres">
        <small>Genres</small>
        <ul>
          <li v-for="g in genres" :key="g">{{ g }}</li>
        </ul>
      </div>
    </nav>
  </aside>
</template>

<script setup>
const genres = ['adventure','anime','comedy','crime','horror','melodrama','scifi'];
</script>

<style scoped>
.sidebar{width:220px;padding:20px;background:linear-gradient(180deg,var(--panel),#0f0b0b);color:var(--muted)}
.logo{color:var(--accent);margin:0 0 12px 0}
nav a{display:block;padding:8px 0;color:var(--muted);text-decoration:none}
.genres{margin-top:16px;font-size:13px}
.genres ul{list-style:none;padding:0;margin:6px 0}
.genres li{padding:4px 0;opacity:0.9}
</style>
