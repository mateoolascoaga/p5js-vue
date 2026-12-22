
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';

// inicializar p5 
const { continens } = useP5((p: p5) => {

  // array con todas las palabras de la frase
  //  elemento ' ' (espacio) para  pequeña pausa 
  const palabras: string[] = ['Con', 'este', 'vaivén', 'se', 'acaba', 'el', 'curso', 'de', 'Apps', 'y', 'arte', 'multimedia', ' ', 'Hasta pronto' ]

  let indice = 0  
  let x = 0 
  let sentido = 1  // dirección del movimiento: 1 = derecha   -1 = izquierda
  let angulo = 0   // angulo de rotación para la última palabra

  p.setup = () => {
    p.createCanvas(800, 600)       
    p.textAlign(p.LEFT, p.CENTER)    
  }

  p.draw = () => {
    p.background(120) 
    p.fill(255)       
    p.noStroke()      
    p.textSize(100)   

    // obtener palabra actual y calcular cuánto ocupa de ancho en píxeles
    const palabraActual = palabras[indice]
    const ancho = p.textWidth(palabraActual)

    // comprobar si hemos llegado a la última palabra3
    if (indice === palabras.length - 1) {
      p.push() 
      p.translate(p.width / 2, p.height / 2) //origen al centro
      p.rotate(p.radians(angulo))            
      // dibujar el texto desplazado a la izquierda la mitad de su ancho para que gire sobre su propio centro
      p.text(palabraActual, -ancho / 2, 0)
      p.pop()  

      angulo += 2 // aumentar el ángulo en cada fotograma para que siga girando
    } else {

      //calcular el espacio libre horizontal que deja la palabra
      const espacioLibre = p.width - ancho
      // palabras cortas van más rápido (hasta 12) y las largas más lento (mínimo 2)
      const velocidad = p.map(espacioLibre, 0, p.width, 2, 12, true)

      // actualizar la posición horizontal según la velocidad y el sentido
      x += velocidad * sentido

      //  choque con el borde derecho
      if (x + ancho > p.width) {
        sentido = -1 
        indice++     

        // ancho de la nueva palabra para colocarla pegada al borde derecho
        const nuevoAncho = p.textWidth(palabras[indice])
        x = p.width - nuevoAncho
      }
      //choque con el borde izquierdo
      else if (x < 0) {
        sentido = 1 
        indice++    
        x = 0       
      }

      p.text(palabras[indice], x, p.height / 2)
    }
  }

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    // Si estamos en la última palabra reiniciar
    if (indice === palabras.length - 1) {
      indice = 0
      sentido = 1
      x = 0
      angulo = 0
    } else {
      // si no avanzar a la siguiente palabra e invertir el sentido
      indice++
      sentido *= -1

      const nuevoAncho = p.textWidth(palabras[indice])
      x = sentido === -1 ? p.width - nuevoAncho : 0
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