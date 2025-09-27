<script setup lang="ts"></script>

<template>
    <div class="antialiased bg-gray-300 min-h-screen dark:bg-gray-900">
        <header class="bg-white h-18 px-8 flex items-center justify-between gap-8">
            <button type="button" class="md:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
            </button>

            <a href="/">
                <img src="https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg" alt="logo" class="h-8">
            </a>

            <div class="hidden flex-1 items-center gap-4  md:flex">
                <nav>
                    <a class="px-3 py-2 rounded-md hover:bg-purple-100 hover:text-gray-900">Jelajahi</a>
                </nav>
                <div class="relative max-w-[475px] w-full">
                    <input type="text" class="px-3 py-2.5 pl-12 w-full rounded-full border border-gray-300" placeholder="Cari">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="absolute top-1/2 -translate-y-1/2 left-4"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                </div>
                <nav class="shrink-0">
                    <a class="px-3 py-2 rounded-md hover:bg-purple-100 hover:text-gray-900 hidden lg:inline-flex">Udemy Business</a>
                    <a class="px-3 py-2 rounded-md hover:bg-purple-100 hover:text-gray-900">Mengajar di Udemy</a>
                    <a class="px-3 py-2 rounded-md hover:bg-purple-100 hover:text-gray-900">Pembelajaran Saya</a>
                </nav>
            </div>

            <div class="flex items-center gap-4 md:hidden">
                <button type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                </button>
                <button type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart-icon lucide-shopping-cart"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                </button>
            </div>
        </header>

        <!-- Sidebar -->
        <!-- <BaseSidebar /> -->

        <!-- <main class="p-4 md:ml-64 h-auto pt-20">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div
                    class="border-2 border-dashed border-gray-300 rounded-lg dark:border-gray-600 h-32 md:h-64"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-32 md:h-64"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-32 md:h-64"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-32 md:h-64"
                />
            </div>
            <div
                class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-96 mb-4"
            />
            <div class="grid grid-cols-2 gap-4 mb-4">
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
            </div>
            <div
                class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-96 mb-4"
            />
            <div class="grid grid-cols-2 gap-4">
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
                <div
                    class="border-2 border-dashed rounded-lg border-gray-300 dark:border-gray-600 h-48 md:h-72"
                />
            </div>
        </main> -->
    </div>
</template>
