
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {
    let r = 0
    let fondo = 0
    let contador = 0

  p.setup = () => {
    p.createCanvas(800, 600)
    p.ellipseMode(p.RADIUS)

  }

  p.draw = () => {
    p.background(fondo)

    p.fill(255)
    p.noStroke()
    p.ellipse(p.width / 2, p.height / 2, r, r)

    fondo = r > 100 ? 100 : 0

    if ( contador % 2 === 0 ) {

    r = p.dist(p.width / 2, p.height / 2, p.mouseX, p.mouseY)

    p.fill(255, 0, 0)
    p.ellipse(p.width / 2, p.height / 2, 4, 4)
    p.ellipse(p.mouseX, p.mouseY, 4, 4)

    p.stroke(255, 0, 0)
    p.line(p.width / 2, p.height / 2, p.mouseX, p.mouseY)
    }

    p.textSize(48)
    p.fill(0, 200, 100)
    p.text(contador, 20, 60)

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    contador++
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