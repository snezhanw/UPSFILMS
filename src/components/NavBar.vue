<template>
  <aside class="sidebar">
    <div class="brand">UpsFilms</div>

    <RouterLink to="/" class="nav-link" :class="{active: $route.path === '/'}">Home</RouterLink>
    <RouterLink to="/favourites" class="nav-link" :class="{active: $route.path === '/favourites'}">Favourites</RouterLink>
    <RouterLink to="/last" class="nav-link" :class="{active: $route.path === '/last'}">Last</RouterLink>

    <div style="flex:1"></div>

    <div style="font-size:13px;color:var(--muted)">Made with ❤️</div>
  </aside>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router';
const route = useRoute();
</script>
