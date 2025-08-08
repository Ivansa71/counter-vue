<script setup>
import {useCounterStore} from '../stores/counter.js';
import Counter from "../components/Counter.vue";

const store = useCounterStore();

</script>

<template>
  <div class="home">
    <Counter/>
    <div class="buttons">
      <button @click="store.decreaseCount">-</button>
      <button @click="store.increaseCount">+</button>
    </div>
    <hr>
    <div>
      The counter is: {{store.oddEven}}
    </div>
    <hr>
    <h3>Edit counter:</h3>
    <input
        type="number"
        v-model="store.count"
    >
  </div>
</template>

<style>
.counter {
  font-size: 60px;
  margin: 20px;
}

.buttons button {
  font-size: 40px;
  margin: 10px;
}
</style>