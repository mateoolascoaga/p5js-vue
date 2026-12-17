
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let palabras = ['Con', 'este', 'vaivén', 'se', 'acaba', 'el', 'curso', 'de', 'Apps', 'y', 'arte', 'multimedia', 'Hasta pronto' ]

    let index = 0

  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(100, 100, 100)

    

  }

  p.draw = () => {
    p.fill(255, 255, 255) 
    p.textSize(100)
    p.height / 2
    //p.textWidth()
    p.text(palabras, 50, 300)

    p.push()
    //p.translate()
    //p.rotate()

    p.pop()
    
    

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

</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continens"></div>
  </div>

</template>


<style scoped>

</style>