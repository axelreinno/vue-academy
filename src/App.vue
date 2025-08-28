<script setup lang="ts">
import Footer from './components/organisms/Footer/Footer.vue';
import Header from './components/organisms/Header/Header.vue';
</script>

<template>
    <Header />
    <main>
        <RouterView />
    </main>
    <Footer />
</template>
