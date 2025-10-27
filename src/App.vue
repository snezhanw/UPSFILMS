<template>
  <div id="app">
    <header class="app-header">
      <h1>UpsFilms</h1>
    </header>
    <router-view />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: 'Poppins', sans-serif;
  background-color: #000;
  color: #fff;
}
#app {
  min-height: 100vh;
}
.app-header {
  text-align: center;
  padding: 1.5rem 0;
  background: #000;
  border-bottom: 1px solid #222;
  box-shadow: 0 0 15px rgba(255,0,0,0.3);
}
.app-header h1 {
  color: #ff4444;
  letter-spacing: 2px;
  font-weight: 600;
}
</style>
