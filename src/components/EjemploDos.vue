
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  p.setup = () => {
    p.createCanvas(800, 600)
    
    p.noLoop()

  }

  p.draw = () => {
    p.background(170, 220, 250)

    p.noStroke()

    p.fill(80, 160, 60)
    p.rect(0, 440, 800, 160)
    
    p.fill(205, 190, 165)
    p.beginShape()
    p.vertex(270, 440)
    p.vertex(330, 440)
    p.vertex(350,540)
    p.vertex(800,540)
    p.vertex(800,600)
    p.vertex(225,600)
    p.endShape()

    // Flor amarilla
    p.fill(255, 255, 100)
    p.ellipse(135, 554, 9, 10) 
    p.ellipse(141, 560, 10, 9) 
    p.ellipse(129, 560, 10, 9)
    p.fill(220, 120, 20)
    p.ellipse(135, 560, 9, 9)

    // Flor rosa
    p.fill(240, 140, 200);
    p.ellipse(600, 500, 12, 9) 
    p.ellipse(600, 500, 12, 9)
    p.ellipse(594, 505, 9, 13) 
    p.ellipse(606, 505, 9, 13)
    p.fill(255, 230, 100)
    p.ellipse(600, 505, 9, 9)

    // Briznas de hierba
    p.stroke(60, 120, 50)
    p.strokeWeight(2)
    p.line(705, 440, 700, 425)
    p.line(720, 440, 726, 424)

    p.noStroke()

    p.fill(255, 230, 60, 100)
    p.ellipse(600, 150, 140, 140)
    p.fill(255, 230, 60)
    p.ellipse(600, 150, 100, 100)

    //nube
    p.fill(255, 255, 255, 150)
    p.ellipse(100, 100, 130, 60)
    p.ellipse(130, 90, 90, 50)
    p.ellipse(80, 90, 70, 60)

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

    // Puerta con arco (esquinas superiores redondeadas)
    p.fill(140, 100, 50)
    p.rect(271, 372, 58, 68, 30, 30, 0, 0)
    p.fill(218, 178, 48)
    p.ellipse(318, 410, 8, 8)
    // Ventana izquierda
    p.stroke(150)
    p.strokeWeight(4)
    p.fill(180)
    p.rect(206, 308, 65, 48)
    p.line(206+32, 308, 206+32, 356)
    p.line(206, 308+24, 206+65, 308+24)
    // Ventana derecha
    p.fill(180)
    p.rect(329, 308, 65, 48)
    p.line(329+32, 308, 329+32, 356)
    p.line(329, 308+24, 329+65, 308+24)
    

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
