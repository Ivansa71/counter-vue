<script >

</script>

<template>
  <div class="counter-pinia">
    <nav>
      <RouterLink to="/">Home</RouterLink> |
      <RouterLink to="/about">About</RouterLink>
    </nav>
    <RouterView/>
  </div>

</template>

<style>
  .counter-pinia {
    text-align: center;
  }
</style>
