<template>
  <div class="home-container">
    <!-- ЛЕВАЯ ПАНЕЛЬ -->
    <aside class="sidebar">
      <nav>
        <RouterLink to="/mylist">MyList</RouterLink>
        <RouterLink to="/movies">Movies</RouterLink>
        <RouterLink to="/favourites">Favourites</RouterLink>
        <RouterLink to="/last">Last</RouterLink>
      </nav>
    </aside>

    <!-- ОСНОВНОЙ КОНТЕНТ -->
    <main class="main-content">
      <!-- ВЕРХНЯЯ ПАНЕЛЬ -->
      <header class="top-bar">
        <div class="header-left">
          <div class="logo">UpsFilms</div>
        </div>

        <div class="header-right">
          <input 
            type="text" 
            placeholder="Search..." 
            class="search-input"
          />
          <button class="account-btn" @click="toggleAccount">
            {{ store.user ? store.user.name : 'MyAcc' }}
          </button>
        </div>
      </header>

      <!-- СЕТКА ФИЛЬМОВ -->
      <section class="movie-grid">
        <MovieCard 
          v-for="movie in movies" 
          :key="movie.id"
          :movie="movie"
        />
      </section>
    </main>

    <!-- МОДАЛ -->
    <AccountModal v-if="store.showModal" />
  </div>
</template>

<script setup>
import { useUserStore } from '../stores/userStore'
import MovieCard from '../components/MovieCard.vue'
import AccountModal from '../components/AccountModal.vue'

const store = useUserStore()

const movies = [
  { id: 1, title: 'Хорро', poster: new URL('../assets/фотки/ониу.jpg', import.meta.url).href },
  { id: 2, title: 'Аниме', poster: new URL('../assets/фотки/аниме.jpg', import.meta.url).href },
  { id: 3, title: 'Драма', poster: new URL('../assets/фотки/дарама.jpg', import.meta.url).href },
  { id: 4, title: 'Экшн', poster: new URL('../assets/фотки/экш.jpg', import.meta.url).href },
  { id: 5, title: 'Наука', poster: new URL('../assets/фотки/скифий.jpg', import.meta.url).href },
];


function toggleAccount() {
  if (store.user) {
    if (confirm('Logout?')) store.logout()
  } else {
    store.showModal = true
  }
}
</script>

<style scoped>
.home-container {
  display: flex;
  min-height: 100vh;
  background: #000;
  color: #fff;
}

/* ==== БОКОВАЯ ПАНЕЛЬ ==== */
.sidebar {
  width: 200px;
  background: #000;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-right: 1px solid #333;
  box-shadow: 5px 0 15px rgba(255, 0, 0, 0.1);
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.sidebar a {
  color: #ccc;
  text-decoration: none;
  font-size: 1.05rem;
  transition: color 0.3s;
}

.sidebar a:hover {
  color: #fff;
}

/* ==== ВЕРХНЯЯ ПАНЕЛЬ ==== */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 2rem;
  border-bottom: 1px solid #222;
  background: #000;
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  font-size: 1.5rem;
  color: #ff4444;
  font-weight: 600;
  letter-spacing: 1px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* ==== SEARCH ==== */
.search-input {
  background: #111;
  border: 1px solid #333;
  border-radius: 20px;
  padding: 0.4rem 1rem;
  color: #fff;
  font-size: 0.95rem;
  width: 180px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #ff4444;
  box-shadow: 0 0 6px #ff4444;
}

/* ==== АККАУНТ ==== */
.account-btn {
  background: none;
  border: none;
  color: #fff;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: color 0.3s;
}

.account-btn:hover {
  color: #ff4444;
}

/* ==== СЕТКА ФИЛЬМОВ ==== */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
}
</style>
