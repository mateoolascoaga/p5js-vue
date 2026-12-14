
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let angulus1 = 0

    let angulus2 = 0
    let locationH = 0
    let scala = 1

  p.setup = () => {
    p.createCanvas(800, 600)

  }

  p.draw = () => {
    p.background(255)
    p.noStroke()

    p.push()
    p.translate(locationH, 250)
    p.scale(scala)
    p.rotate(p.radians(angulus2))

    p.fill(255, 0, 0)
    p.rect(-45, -45, 90, 90)

    locationH += 2
    if (locationH > p.width) locationH = 0

    scala += 0.01
    if (scala > 12) scala = 1

    angulus2 -= (2)

    p.pop()

    p.push()
    p.translate(p.width/2, 350)
    p.rotate(p.radians(angulus1))
   
    p.fill(0)
    p.rect(-60, -60, 120, 120)

    angulus1 += 4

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