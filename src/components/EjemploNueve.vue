
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let x = 50
    let numColor = 0

    let gris = 150
    let lado = 60
    let sentido = 1

    let listaColores: p5.Color[] = []

    const sobreBotonA = () => p.mouseX > 170 && p.mouseX < 230 && p.mouseY > 170 && p.mouseY < 230
    const sobreBotonB = () => p.mouseX > p.width / 2 - lado / 2
                             && p.mouseX < p.width / 2  + lado / 2 
                             && p.mouseY > 450 - lado && 450 + lado / 2
     

  p.setup = () => {
    p.createCanvas(800, 600)
    p.noStroke()

    listaColores[0] = p.color(30, 220, 220)
    listaColores[1] = p.color(170, 70, 220)
    listaColores[2] = p.color(255, 180, 30)
    listaColores[3] = p.color(150, 150, 150)

  }

  p.draw = () => {
    p.background(255)
    p.fill(0)
    p.rect(170, 170, 60, 60)

    if ( sobreBotonA() ) {
        p.fill(listaColores[numColor])
        p.ellipse(x, 60, 80, 80)
    }

    p.fill(gris)
    p.rect(p.width / 2 -lado / 2, 450 - lado, lado, lado)

    if ( sobreBotonB() ) {
        gris += 3 * sentido
        if (gris > 240 || gris < 10) sentido *= -1
    }

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    if ( sobreBotonA() ) {
       numColor = p.int(p.random(listaColores.length))
    }

  }

  p.mouseReleased = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

     if ( sobreBotonA() ) {
        x = p.random(40, 760)
       
    } else if ( sobreBotonB() ) {
        lado = p.random(20, 200)
    }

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