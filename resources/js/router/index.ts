import { createRouter, createWebHistory } from 'vue-router';
import { authRoutes } from '@/domains/auth/routes';
import { authStore } from '@/domains/auth/store';

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        ...authRoutes,
        {
            path: '/:pathMatch(.*)*',
            redirect: { name: 'auth.dashboard' },
        },
    ],
});

router.beforeEach(async (to) => {
    await authStore.actions.ensureReady();

    if (to.meta.requiresAuth && !authStore.getters.isAuthenticated.value) {
        return { name: 'auth.login' };
    }

    if (to.meta.guestOnly && authStore.getters.isAuthenticated.value) {
        return { name: 'auth.dashboard' };
    }

    return true;
});
