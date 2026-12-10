
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let locV = 100

    let salutatio = 'Buenas noches'

    let colorFundi!: p5.Color

    let mane!: p5.Color 
    let vespere!: p5.Color 
    let noctem!: p5.Color 

  p.setup = () => {
    p.createCanvas(800, 600)

    p.textSize(52)
    p.textFont('Courier New')

    mane = p.color(100, 185, 240)
    vespere = p.color(230, 150, 90)
    noctem = p.color(25, 30, 60)

    colorFundi = noctem

  }

  p.draw = () => {
    p.background(colorFundi)

    locV += 1.5 

    if (locV > 600) locV = -100

    if (p.mouseX > 70 && p.mouseX < 170 && p.mouseY > locV && p.mouseY < locV + 100) {

        salutatio = "Buenos días"
        colorFundi = p.lerpColor(colorFundi, mane, 0.06)
        
    } else if (p.mouseX > 520 && p.mouseX < 620 && p.mouseY > 250 && p.mouseY < 350) {

        salutatio = "Buenas tardes"
        colorFundi = p.lerpColor(colorFundi, vespere, 0.06)

    } else {

        salutatio = "Buenas noches"
        colorFundi = p.lerpColor(colorFundi, noctem, 0.06)
    }

    p.noStroke()
    p.fill(220, 230, 255)
    p.rect(70, locV, 100, 100)

    p.fill(255, 220, 60)
    p.rect(520, 250, 100, 100)

    p.fill(255)
    p.text(salutatio, 300, 500)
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