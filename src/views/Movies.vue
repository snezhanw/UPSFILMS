<template>
  <div class="movies-page">
    <h1 class="page-title">Фильмы</h1>

    <div class="movies-grid">
      <div
        v-for="movie in movies"
        :key="movie.id"
        class="movie-card"
        @click="goToMovie(movie)"
      >
        <img :src="movie.poster" :alt="movie.title" />
        <h3>{{ movie.title }}</h3>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const movies = [
  { id: 1, title: 'Они', poster: new URL('../assets/фотки/ониу.jpg', import.meta.url).href },
  { id: 2, title: 'Миньоны', poster: new URL('../assets/фотки/миньоны.jpg', import.meta.url).href },
  { id: 3, title: 'Очень странные дела', poster: new URL('../assets/фотки/осд.jpg', import.meta.url).href },
  { id: 4, title: 'Веном', poster: new URL('../assets/фотки/веном.jpg', import.meta.url).href },
  { id: 5, title: 'Тетрадь смерти', poster: new URL('../assets/фотки/тетрадь.jpg', import.meta.url).href },
  { id: 6, title: 'Джокер', poster: 'https://m.media-amazon.com/images/I/81xZ7gkq7GL._AC_SY679_.jpg' },
];

function goToMovie(movie) {
  if (movie.title === 'Они') {
    router.push('/movie/oni')
  } else {
    alert(`Детали фильма "${movie.title}" пока недоступны`)
  }
}
</script>

<style scoped>
.movies-page {
  padding: 2rem;
  color: white;
  text-align: center;
}

.page-title {
  font-size: 2rem;
  margin-bottom: 1.5rem;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1.5rem;
  justify-items: center;
}

.movie-card {
  background-color: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  width: 180px;
  text-align: center;
}

.movie-card img {
  width: 100%;
  height: 270px;
  object-fit: cover;
}

.movie-card h3 {
  padding: 0.5rem;
  font-size: 1rem;
}

.movie-card:hover {
  box-shadow: 0 0 20px red;
  transform: scale(1.05);
}
</style>
