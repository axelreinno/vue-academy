<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@/utils/class.util';

interface Props {
    disabled?: boolean;
    loading?: boolean;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'alternative' | 'success' | 'danger' | 'warning';
    size?: 'sm' | 'md' | 'lg';
    class?: string;
    pill?: boolean;
}

const {
    disabled = false,
    type = 'button',
    variant = 'primary',
    size = 'md',
    pill = false,
    ...props
} = defineProps<Props>();

const buttonColor = computed(() => {
    switch (variant) {
        case 'success':
            return 'focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-green-300 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800';
        case 'danger':
            return 'focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800';
        case 'warning':
            return 'focus:outline-none text-white bg-yellow-700 hover:bg-yellow-800 focus:ring-yellow-300 dark:bg-yellow-600 dark:hover:bg-yellow-700 dark:focus:ring-yellow-800';
        default:
            return 'text-white bg-blue-700 hover:bg-blue-800 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800';
    }
});

const buttonSize = computed(() => {
    switch (size) {
        case 'sm':
            return 'text-sm px-5 py-2.5 me-2 mb-2';
        case 'md':
            return 'text-sm px-5 py-2.5 me-2 mb-2';
        case 'lg':
            return 'text-sm px-5 py-2.5 me-2 mb-2';
        default:
            return 'text-sm px-5 py-2.5 me-2 mb-2';
    }
});

const buttonPill = computed(() => {
    return pill ? 'rounded-full' : 'rounded-lg';
});
</script>

<template>
    <button
        :disabled="disabled" :type="type" :class="cn(
            'font-medium text-sm px-5 py-2.5 me-2 mb-2 focus:ring-4 ', buttonPill, buttonColor, buttonSize, props.class)"
    >
        <slot />
    </button>
</template>
