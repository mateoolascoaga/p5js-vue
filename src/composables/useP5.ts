import p5 from "p5"
import { onMounted, onUnmounted, ref } from "vue"

export const useP5 = (sketchFn: (p: p5) => void) => {

    const continens = ref<HTMLDivElement | null>()
    
    let instans: p5 | null = null

    onMounted(() => {
        if (continens.value) {
            instans = new p5(sketchFn, continens.value)

        }
    })

    onUnmounted(() => {
        instans?.remove()
    })
    
    return {
        continens

    }
}