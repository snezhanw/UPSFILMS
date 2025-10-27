import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Favourites from '../views/Favourites.vue'
import Last from '../views/Last.vue'
import Movies from '../views/Movies.vue'
import Oni from '../views/Oni.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/favourites', name: 'Favourites', component: Favourites },
  { path: '/last', name: 'Last', component: Last },
  { path: '/movies', name: 'Movies', component: Movies },
  { path: '/movie/oni', name: 'Oni', component: Oni },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
