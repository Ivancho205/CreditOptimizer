import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import ProfileView from '../views/ProfileView.vue';
import ChatsView from '../views/ChatsView.vue';
import ChatDetailView from '../views/ChatDetailView.vue';
import { useAuth } from '../composables/useAuth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
    { path: '/register', name: 'register', component: RegisterView, meta: { guestOnly: true } },
    { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } },
    { path: '/chats', name: 'chats', component: ChatsView, meta: { requiresAuth: true } },
    { path: '/chats/:id', name: 'chat-detail', component: ChatDetailView, meta: { requiresAuth: true } },
  ],
});

router.beforeEach((to) => {
  const { isAuthenticated } = useAuth();
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return '/login';
  }
  if (to.meta.guestOnly && isAuthenticated.value) {
    return '/chats';
  }
  return true;
});

export default router;
