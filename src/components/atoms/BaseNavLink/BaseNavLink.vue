<script setup lang="ts">
import { RouterLink } from 'vue-router';

interface Props {
    to: string;
    dropdown?: boolean;
}

const { to, dropdown = false } = defineProps<Props>();
</script>

<template>
    <RouterLink
        :to="to"
        class="flex items-center p-2 text-base font-medium text-gray-900 rounded-lg transition duration-75 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white group"
        :class="[dropdown && 'pl-8']"
    >
        <slot name="icon" />
        <span class="ml-3">
            <slot />
        </span>
    </RouterLink>
</template>
