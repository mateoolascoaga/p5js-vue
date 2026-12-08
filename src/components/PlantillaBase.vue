<script setup lang="ts">
import { ref } from 'vue'

const copiatum = ref(false)

const codexString = `
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  p.setup = () => {
    p.createCanvas(800, 600)

  }

  p.draw = () => {
    p.background(255)

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

  }

});

onMounted(() => {
  if (continens.value) {
    continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
  }
})

<\/script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continens"></div>
  </div>

</template>


<style scoped>

</style>`

const copiareCodicem = () => {
  navigator.clipboard.writeText(codexString)
  copiatum.value = true
  setTimeout(() => { 
    copiatum.value = false 
  }, 2000)
}

</script>

<template>
  <div class="max-w-3xl mx-auto mt-8 rounded-xl overflow-hidden shadow-md">
    <div  class="bg-zinc-700 text-white px-4 py-2 flex justify-between items-center">
      <!-- 8 -->
      <span class="text-sm font-mono text-zinc-300">
        PlantillaBase.vue
      </span>
      <button
        class="text-sm bg-zinc-500 hover:bg-zinc-400 px-3 py-1 rounded transition-colors cursor-pointer"
        @click="copiareCodicem"
      >
        {{ copiatum ? 'Copiado ✓' : 'Copiar' }}
      </button>
    </div>
  
    <pre class="bg-zinc-900 text-zinc-100 p-6 overflow-x-auto text-sm font-mono leading-relaxed">
      <code>{{ codexString }}</code>
    </pre>
  </div>
  
  
</template>

<style scoped>

</style>


