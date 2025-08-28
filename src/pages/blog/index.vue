<script lang="ts" setup>
import { watchEffect } from 'vue';
import { useRoute } from 'vue-router/auto';
import useFetch from '@/composables/fetch.composable';

interface BlogList {
    createdAt: string;
    title: string;
    content: string;
    author: string;
    authorJob: string;
    totalViews: number;
    totalComments: number;
    id: string;
}

const route = useRoute();

const { data, execute } = useFetch<BlogList[]>(
    'https://68a71c55639c6a54e9a1029b.mockapi.io/api/v1/blogs',
);

// watchEffect(() => {
//   const controller = new AbortController();
//   fetch('https://68a71c55639c6a54e9a1029b.mockapi.io/api/v1/blogs', { signal: controller.signal })
//     .then((res) => res.json())
//     .then((res) => (data.value = res));

//   onWatcherCleanup(() => {
//     controller.abort();
//   });
// });

// watchEffect(() => {
//   const cancelToken = axios.CancelToken.source();

//   axios
//     .get('https://68a71c55639c6a54e9a1029b.mockapi.io/api/v1/blogs', {
//       cancelToken: cancelToken.token,
//     })
//     .then((res) => {
//       data.value = res.data;
//     });

//   onWatcherCleanup(() => {
//     cancelToken.cancel();
//   });
// });

watchEffect(() => {
    execute();
});
</script>

<template>
    {{ route }}
    <section class="text-gray-600 body-font overflow-hidden">
        <div class="container px-5 py-24 mx-auto">
            <div class="flex flex-wrap -m-12">
                <div
                    v-for="(blog, index) in data"
                    :key="index"
                    class="p-12 md:w-1/2 flex flex-col items-start"
                >
                    <span
                        class="inline-block py-1 px-2 rounded bg-indigo-50 text-indigo-500 text-xs font-medium tracking-widest"
                    >CATEGORY</span>
                    <h2 class="sm:text-3xl text-2xl title-font font-medium text-gray-900 mt-4 mb-4">
                        {{ blog.title }}
                    </h2>
                    <p class="leading-relaxed mb-8">
                        {{ blog.content }}
                    </p>
                    <div
                        class="flex items-center flex-wrap pb-4 mb-4 border-b-2 border-gray-100 mt-auto w-full"
                    >
                        <a class="text-indigo-500 inline-flex items-center">Learn More
                            <svg
                                class="w-4 h-4 ml-2"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                stroke-width="2"
                                fill="none"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <path d="M5 12h14" />
                                <path d="M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <span
                            class="text-gray-400 mr-3 inline-flex items-center ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200"
                        >
                            <svg
                                class="w-4 h-4 mr-1"
                                stroke="currentColor"
                                stroke-width="2"
                                fill="none"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                viewBox="0 0 24 24"
                            >
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" /></svg>1.2K
                        </span>
                        <span class="text-gray-400 inline-flex items-center leading-none text-sm">
                            <svg
                                class="w-4 h-4 mr-1"
                                stroke="currentColor"
                                stroke-width="2"
                                fill="none"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                                /></svg>6
                        </span>
                    </div>
                    <a class="inline-flex items-center">
                        <img
                            alt="blog"
                            src="https://dummyimage.com/104x104"
                            class="w-12 h-12 rounded-full flex-shrink-0 object-cover object-center"
                        >
                        <span class="flex-grow flex flex-col pl-4">
                            <span class="title-font font-medium text-gray-900">{{ blog.author }}</span>
                            <span class="text-gray-400 text-xs tracking-widest mt-0.5">{{ blog.authorJob }}</span>
                        </span>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<route lang="json">
{
  "name": "name-override",
  "meta": {
    "requiresAuth": false,
    "isAuthenticated": true
  }
}
</route>
