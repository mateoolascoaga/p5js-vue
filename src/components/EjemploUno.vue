<script setup lang="ts">
import { onMounted } from 'vue'
import { useP5 } from '../composables/useP5'
import p5 from 'p5'

const { continens } = useP5((p: p5) => {
    p.setup = () => {
        p.createCanvas(640,480)
    }

    p.draw = () => {
        p.background(190)
        p.fill(0)
        p.noStroke()
        p.circle(320, 240, 100)
    }
})

onMounted (() => {
    if (continens.value) {
        continens.value.style.border = '2px solid red'
    }
})

</script>

<template>
    <div ref="continens"></div>
</template>

