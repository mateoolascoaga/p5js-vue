<script setup lang="ts">
import { RouterView} from 'vue-router';
import { links } from '../router/index';

</script>

<template>
    <nav class="bg-white border border-b border-gray-200 fixed z-30 w-full">
     <div class="px-5 py-2">
        <div class="flex justify-between items-center">
        <span class="text-xl font-bold flex items-center">
            p5js-vue
        </span>
        <div class="bg-blue-500 flex items-center justify-center h-10 w-10 rounded-full text-white">
            MO
        </div> 
        </div>
    </div>
    </nav>

    <aside class="fixed hidden lg:flex flex-col h-full w-56 top-0 left-0 pt-14 flex-shrink-0">
       <div class="flex flex-col flex-1 min-h-0 border border-gray-200 bg-white pt-5 pb-4 overflow-y-auto px-1">
        <ul class="space-y-2 pl-4 pb-2">
            <li v-for="link in links" :key="link.to">
                <RouterLink 
                :to="`/${link.to}`"
                active-class="font-semibold text-blue-600"
                >
                {{ link.name }}
            </RouterLink>
            </li>
        </ul>
        </div>
    </aside>

    <div class="bg-gray-200 w-full pt-14 min-h-[calc(100vh-50px)] lg:w-[calc(100%-14rem)] relative overflow-y-auto lg:ml-56">
        <RouterView />
    </div>

</template>

<style scoped>

</style>