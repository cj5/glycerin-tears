<template>
  <section class="section-bio">
    <a id="bio" class="anchor"></a>
    <div class="container">
      <h2 class="heading">Bio</h2>
      <div style="max-width: 815px; margin: 0 auto;">

        <p v-if="data" v-for="(p, index) of data[0].paragraph" :key="index" v-html="p"></p>

      </div>
    </div>
  </section>
</template>

<script setup>
const { data, pending, error, refresh, clear } = await useFetch('https://glycerintears-admin.chrisstack.co/wp-json/wp/v2/bio')
</script>

<style lang="scss" scoped>
@use '/ui/styles/variables' as *;

.section-bio {
  background-color: $cream;
  padding: 40px 0 100px;
  @media #{$mxw-md} {
    padding: 40px 0 70px;
  }
}

.heading {
  margin: 40px 0 50px;
  @media #{$mxw-md} {
    margin: 20px 0 30px;
  }
}

p {
  font-size: 22px;
  padding-bottom: 18px;
  &:last-of-type {
    padding-bottom: 0;
  }
  @media #{$mxw-md} {
    font-size: 18px;
  }
}
</style>
