<script setup>
import {useCounterStore} from '../stores/counter.js';

const store = useCounterStore();
</script>

<template>
  <div class="counter">{{store.count}}</div>
</template>

<style scoped>

</style>