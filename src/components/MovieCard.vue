<template>
  <div class="movie-card">
    <img :src="movie.poster" :alt="movie.title" />
    <div class="overlay">
      <h3>{{ movie.title }}</h3>
    </div>
  </div>
</template>

<script setup>
defineProps({
  movie: Object
});
</script>

<style scoped>
.movie-card {
  position: relative;
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}
.movie-card img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  display: block;
}
.movie-card:hover {
  transform: scale(1.08);
  box-shadow: 0 0 20px 5px #f00;
}
.overlay {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  padding: 0.5rem;
  text-align: center;
}
.overlay h3 {
  color: white;
  font-size: 1rem;
}
</style>
