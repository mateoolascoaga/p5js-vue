
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let positioX = 150
    let angulus = 0
    
    let primusColor = 0
    let secundusColor = 255

  p.setup = () => {
    p.createCanvas(800, 600)
    p.noStroke()
    p.fill(0)

  }

  p.draw = () => {
    p.background(255)

    if (p.mouseX > 320 && p.mouseX < 480 && p.mouseY > 380 && p.mouseY < 540) {
        
        positioX = p.map(p.mouseX, 320, 480, -100, 900)
        angulus = p.map(p.mouseY, 380, 540, 0, 360)
        primusColor = p.map(p.mouseY, 380, 540, 0, 255)
        secundusColor = 255 - primusColor
    }

    p.fill(primusColor, 0, primusColor)
    p.rect(320, 380, 160, 160)

    p.push()
    p.translate(positioX, 160)
    p.rotate(p.radians(angulus))

    p.fill(secundusColor, secundusColor, 0)
    p.rect(-90, -90, 180, 180)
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