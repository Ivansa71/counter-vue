<script setup>
import {useCounterStore} from '../stores/counter.js';

const store = useCounterStore();

</script>


<template>
  <div class="about">
    <h1>About</h1>
    <button @click="store.increaseCount()">{{ store.count }}</button>
  </div>
</template>

<style>

</style>