<script setup lang="ts">
import { onMounted } from 'vue'
import { useP5 } from '../composables/useP5'
import p5 from 'p5'

const { continens } = useP5((p: p5) => {

    let positionX: number
    let incrementum: number

    p.setup = () => {
        positionX = 400
        incrementum = 6
        p.createCanvas(800,600)
    }

    p.draw = () => {
        p.background(255)
        p.fill(200, 0, 0)
        p.noStroke()
        p.circle(positionX, 300, 150)

        positionX += incrementum

        if (positionX > 925) positionX = -75
    }

    p.mousePressed = () => {
       incrementum = incrementum === 0 ? 6 : 0
    }

})

onMounted (() => {
    if (continens.value) {
        continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
    }
})

</script>

<template>
    <div class="flex justify-center mt-6">
        <div ref="continens" class="w-fit"></div>
    </div>
</template>

