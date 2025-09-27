import { setupLayouts } from 'virtual:generated-layouts';
import { createRouter, createWebHistory } from 'vue-router';
import { routes } from 'vue-router/auto-routes';
import { useAuthStore } from '@/stores/auth.store';

const router = createRouter({
    history: createWebHistory(),
    routes: setupLayouts(routes),
});

router.beforeEach((to, _from, next) => {
    if (to.meta.isAuthenticated) {
        const authStore = useAuthStore();
        if (authStore.isAuthenticated) {
            next();
        }
        else {
            next('/contact');
        }
    }
    else {
        next();
    }
});

export { router };
