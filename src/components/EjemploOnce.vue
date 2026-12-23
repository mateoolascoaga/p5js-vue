<script setup lang="ts">
/*
 * proyecto ejemplo 11
 * es una pieza de escritura creativa en p5.js con mi texto completo.
 * en el bucle de animacion las letras van envejeciendo, flotan 
 * y los fragmentos que salen al hacer clic tienen un circulo que se expande
 *
 * como interactuar:
 * - mover el raton: escribir el texto letra a letra siguiendo el cursor
 * - hacer clic: estampar un fragmento destacado del texto con un circulo
 * - pulsar espacio: alternar entre flotar (estado b) y caer al suelo (estado a)
 */
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  const textoCompleto =
    'Cinco figuras hinchables sobre un escenario blandito. Iluminadas desde dentro, se presentan como un conjunto particular: el recién nacido sonríe, ha nacido en la época de los animales y ahora en su familia hay una oveja y un burro llenos de aire también. La criatura lanuda de la derecha abraza a la madre, brindándole todo su apoyo. El padre encuentra consuelo en el hermano del caballo, quien le susurra que todo irá bien. La casa aparece perfectamente adaptada para las condiciones y particularidades de todos sus habitantes. Clásica unidad familiar de naturaleza neumática. El zumbido nos lleva hasta el cable, que está ahí solo para que pensemos en lo que pasaría si se deshincharan. Arrugadas sobre el suelo, alguien se daría cuenta de que todas las figuras son la misma y no existe separación; comparten su aire. Los dobleces marcados de la superficie ahora en pie nos indican que el estado inicial de este aclamado conjunto fue el que más nos tememos: un plano compartido. El estado inflado y erguido (B) no es solo una tensión temporal. Aunque baste cortar la corriente para volver al desorden arrugado (A), este siempre tenderá a hincharse. '

  // fragmentos clave para estampar al hacer clic
  const fragmentos: string[] = [
    'cinco figuras hinchables',
    'naturaleza neumática',
    'comparten su aire',
    'un plano compartido',
    'estado (A): desorden arrugado',
    'estado (B): siempre tenderá a hincharse'
  ]

  let indiceLetra = 0
  let indiceFragmento = 0
  let ultimoX = 0
  let ultimoY = 0
  let cayendo = false // false para flotar (estado b) y true para caer (estado a)

  // guardar cada letra con su posicion, velocidad, fase y vida
  const letras: {
    char: string
    x: number
    y: number
    vy: number
    fase: number
    vida: number
  }[] = []

  // guardar cada fragmento estampado con el raton
  const sellos: {
    texto: string
    x: number
    y: number
    vy: number
    radio: number
    vida: number
  }[] = []

  p.setup = () => {
    p.createCanvas(800, 600)
    p.textFont('Georgia')
    p.textAlign(p.CENTER, p.CENTER)
  }

  p.draw = () => {
    p.background(245, 242, 235)

    // comprobar si el raton esta dentro y se ha movido lo suficiente para sacar letra
    const dentro = p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height
    const distancia = p.dist(p.mouseX, p.mouseY, ultimoX, ultimoY)

    if (dentro && distancia > 14) {
      letras.push({
        char: textoCompleto[indiceLetra],
        x: p.mouseX,
        y: p.mouseY,
        vy: 0,
        fase: p.random(p.TWO_PI),
        vida: 255
      })

      indiceLetra = (indiceLetra + 1) % textoCompleto.length
      ultimoX = p.mouseX
      ultimoY = p.mouseY
    }

    // recorrer los fragmentos al reves para poder borrar los que se apagan
    for (let i = sellos.length - 1; i >= 0; i--) {
      const s = sellos[i]
      s.vida -= 0.7
      s.radio += 0.6

      // aplicar gravedad si toca caer o dejar quieto si toca flotar
      if (cayendo) {
        s.vy += 0.15
        s.y = Math.min(s.y + s.vy, p.height - 28)
      } else {
        s.vy = 0
      }

      // dibujar circulo fino que se expande
      p.noFill()
      p.stroke(100, 88, 72, s.vida * 0.4)
      p.strokeWeight(1)
      p.circle(s.x, s.y, s.radio * 2)

      // dibujar texto del fragmento
      p.noStroke()
      p.fill(40, 35, 30, s.vida)
      p.textSize(18)
      p.text(s.texto, s.x, s.y)

      // quitar de la lista cuando ya no se ve
      if (s.vida <= 0) {
        sellos.splice(i, 1)
      }
    }

    // recorrer las letras al reves para actualizar y borrar las que desaparecen
    for (let i = letras.length - 1; i >= 0; i--) {
      const l = letras[i]
      l.vida -= 0.75

      // caer al suelo o flotar un poco
      if (cayendo) {
        l.vy += 0.18
        l.y = Math.min(l.y + l.vy, p.height - 14)
      } else {
        l.vy = 0
        l.y -= 0.08
        l.x += p.sin(p.frameCount * 0.03 + l.fase) * 0.35
      }

      p.noStroke()
      p.fill(35, 30, 25, l.vida)
      p.textSize(18)
      p.text(l.char, l.x, l.y)

      // borrar letra cuando se acaba su vida
      if (l.vida <= 0) {
        letras.splice(i, 1)
      }
    }

    // mostrar mensaje de ayuda si el lienzo esta vacio o el estado abajo si hay texto
    if (letras.length === 0 && sellos.length === 0) {
      p.noStroke()
      p.fill(120, 112, 100, 150 + p.sin(p.frameCount * 0.05) * 40)
      p.textSize(16)
      p.text('Mueve el ratón para escribir  ·  Clic: fragmento  ·  Espacio: dejar caer / flotar', p.width / 2, p.height / 2)
    } else {
      p.noStroke()
      p.fill(120, 112, 100, 160)
      p.textSize(12)
      const etiqueta = cayendo ? 'Estado (A): cayendo  ·  Pulsa Espacio para volver a flotar' : 'Estado (B): flotando  ·  Pulsa Espacio para dejar caer'
      p.text(etiqueta, p.width / 2, p.height - 20)
    }
  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    // añadir nuevo fragmento en el punto del clic
    sellos.push({
      texto: fragmentos[indiceFragmento],
      x: p.mouseX,
      y: p.mouseY,
      vy: 0,
      radio: 10,
      vida: 255
    })

    indiceFragmento = (indiceFragmento + 1) % fragmentos.length
  }


  p.keyPressed = () => {
    // cambiar entre flotar y caer al pulsar espacio
    if (p.key === ' ') {
      cayendo = !cayendo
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