
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  p.setup = () => {
    p.createCanvas(800, 600)

  }

  p.draw = () => {
    p.background(170, 220, 250)

    p.noStroke()

    p.fill(80, 160, 60)
    p.rect(0, 440, 800, 160)

    p.fill(255, 230, 60, 100)
    p.ellipse(600, 150, 140, 140)
    p.fill(255, 230, 60)
    p.ellipse(600, 150, 100, 100)

    p.fill(245, 228, 198)
    p.rect(188, 284, 224, 156)

    p.fill(150, 108, 88)
    p.rect(222, 155, 40, 80)

    p.fill(188, 108, 88)
    p.beginShape()
    p.vertex(168, 284)
    p.vertex(432, 284)
    p.vertex(300, 142)
    p.endShape(p.CLOSE)
    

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
