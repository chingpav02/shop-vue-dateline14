<template>
  <Navbar />

  <main class="container">
    <router-view />
  </main>

  <Footer />
</template>

<script setup>
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
</script>

<style>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
}

body{
  font-family: Arial, sans-serif;
}

.container{
  max-width:1200px;
  margin:auto;
  padding-top:120px;
  min-height:80vh;
}
@media(max-width:768px){

  .container{
    padding-top: 250px;
  }

}
</style>