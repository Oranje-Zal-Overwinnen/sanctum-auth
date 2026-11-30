import type { RouteRecordRaw } from 'vue-router';
import Dashboard from './pages/Dashboard.vue';
import Login from './pages/Login.vue';

export const authRoutes: RouteRecordRaw[] = [
    {
        path: '/login',
        component: Login,
        name: 'auth.login',
        meta: { guestOnly: true },
    },
    {
        path: '/',
        component: Dashboard,
        name: 'auth.dashboard',
        meta: { requiresAuth: true },
    },
];
