
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  const verba = ['Libertad', 'Gracia', 'Arte', 'Misterio', 'Esperanza', 'Memoria', 'Verdad', 'Tradición']
  
  let verbum = 0

  let mulier: p5.Image | null = null

  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(0)

    p.frameRate(6)

    p.textAlign(p.LEFT, p.BASELINE)

    p.loadImage('/perfil.jpg', (img: p5.Image) => { mulier = img})

  }

  p.draw = () => {
   p.fill(0, 70)
   p.rect(0, 0, p.width, p.height)

   const r = p.random(255)
   const g = p.random(255)
   const b = p.random(255)

   const dim = p.random(20, 120)
   const ang = p.radians(p.random(-110, 50))

   p.fill(r, g, b)
   p.textSize(dim)

   p.push()
   p.translate(200, 390)
   p.rotate(ang)
   p.text(verba[verbum % verba.length], 0, 0)
   p.pop()

   if( mulier ) p.image(mulier, 50, 400)

   verbum += 1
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