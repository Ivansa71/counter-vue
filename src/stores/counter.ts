import {defineStore} from "pinia";
import {computed, ref} from "vue";


export const useCounterStore = defineStore('counterStore', () => {
    const count = ref(0)

    const oddEven = computed(() => {
        if (count.value % 2 === 0) {
            return 'even'
        } return 'odd'
    })

    const increaseCount = () => {
        count.value++
    }

    const decreaseCount = () => {
        count.value--
    }

    return {
        count,
        oddEven,
        increaseCount,
        decreaseCount,
    }
})