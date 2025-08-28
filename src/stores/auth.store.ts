import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth--store', () => {
    const isAuthenticated = ref(false);

    const setAuthenticated = (value: boolean) => {
        isAuthenticated.value = value;
    };

    return { isAuthenticated, setAuthenticated };
});
