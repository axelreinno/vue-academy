<script setup lang="ts">
import BaseButton from '@/components/atoms/BaseButton/BaseButton.vue';
</script>

<template>
    <div class="container mx-auto py-10">
        <h1 class="text-2xl font-bold">
            Button
        </h1>
        <div class="flex gap-4">
            <div>
                <BaseButton variant="primary">
                    Click me
                </BaseButton>
            </div>
            <div>
                <BaseButton variant="success">
                    Click me
                </BaseButton>
            </div>
            <div>
                <BaseButton variant="danger">
                    Click me
                </BaseButton>
            </div>
            <div>
                <BaseButton variant="warning">
                    Click me
                </BaseButton>
            </div>
        </div>
        <div class="flex gap-4">
            <div>
                <BaseButton variant="primary" pill>
                    Click me
                </BaseButton>
            </div>
            <div>
                <BaseButton variant="success" pill>
                    Click me
                </BaseButton>
            </div>
            <div>
                <BaseButton variant="danger" pill>
                    Click me
                </BaseButton>
            </div>
            <div>
                <BaseButton variant="warning" pill>
                    Click me
                </BaseButton>
            </div>
        </div>
    </div>
</template>
