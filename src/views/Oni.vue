<template>
  <div class="oni-page">
    <div class="movie-header">
      <img 
        class="movie-poster" 
        :src="oniPoster"
        alt="Они (2019)"
      />
      <div class="movie-info">
        <h1>Они (Haunt, 2019)</h1>
        <p><strong>Режиссёры:</strong> Скотт Бек, Брайан Вудс</p>
        <p><strong>Страна:</strong> США</p>
        <p><strong>Год:</strong> 2019</p>
        <p><strong>Жанр:</strong> Ужасы</p>
        <p><strong>Рейтинг:</strong> 6.3 / 10</p>
        <p class="desc">
          В ночь на Хэллоуин группа друзей решает посетить "экстремальный дом с привидениями", 
          обещающий воплотить их самые страшные кошмары. Но вскоре они понимают, 
          что кошмар стал реальностью, а выйти оттуда — почти невозможно...
        </p>
      </div>
    </div>

    <div class="reviews">
      <h2>Отзывы зрителей</h2>
      <textarea placeholder="Оставьте свой отзыв..."></textarea>
      <button>Отправить</button>
    </div>
  </div>
</template>

<script setup>
const oniPoster = new URL('../assets/фотки/ониу.jpg', import.meta.url).href;
</script>

<style scoped>
.oni-page {
  background: #000;
  color: #fff;
  min-height: 100vh;
  padding: 2rem;
}

.movie-header {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid #333;
  padding-bottom: 2rem;
}

.movie-poster {
  width: 300px;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(255, 0, 0, 0.4);
}

.movie-info h1 {
  font-size: 2rem;
  color: #ff4444;
  margin-bottom: 1rem;
}

.desc {
  margin-top: 1rem;
  line-height: 1.5;
  color: #ccc;
}

.reviews {
  margin-top: 3rem;
}

.reviews h2 {
  margin-bottom: 1rem;
}

.reviews textarea {
  width: 100%;
  height: 100px;
  background: #111;
  color: #fff;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 1rem;
  resize: none;
}

.reviews button {
  margin-top: 1rem;
  background: #ff4444;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  color: #fff;
  font-weight: 600;
  transition: background 0.3s;
}

.reviews button:hover {
  background: #ff2222;
}
</style>
