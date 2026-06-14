<template>

  <!-- =========================
       PAGE TITLE
  ========================= -->
  <h1>
    Products - {{ category || "All" }}
  </h1>

  <!-- =========================
       EMPTY STATE
  ========================= -->
  <div v-if="filteredProducts.length === 0">
    No products found...
  </div>

  <!-- =========================
       PRODUCT GRID
  ========================= -->
  <div class="grid">

    <ProductCard
      v-for="item in filteredProducts"
      :key="item.id"
      :product="item"
    />

  </div>

</template>

<script setup>

/* =========================
   IMPORTS
========================= */
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
// import ProductStore from "../stores/ProductStore";
import ProductStore from '/src/stores/ProductStore.js';
import ProductCard from "../components/ProductCard.vue";

/* =========================
   STORE
========================= */
const StoreMe = ProductStore();

/* =========================
   ROUTE PARAM
========================= */
const route = useRoute();
const category = computed(() => route.params.category);

/* =========================
   LOAD PRODUCTS
========================= */
onMounted(() => {
  StoreMe.getProducts();
});

/* =========================
   FILTER PRODUCTS
========================= */
const filteredProducts = computed(() => {

  // show all products
  if (!category.value) {
    return StoreMe.filteredProducts;
  }

  // filter by category
  return StoreMe.filteredProducts.filter(
    (p) => p.category === category.value
  );
});

</script>

<style scoped>

/* =========================
   GRID LAYOUT
========================= */
.grid{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:20px;
  margin-top:20px;
}

/* =========================
   RESPONSIVE TABLET
========================= */
@media(max-width:768px){
  .grid{
    grid-template-columns:repeat(2,1fr);
  }
}

/* =========================
   RESPONSIVE MOBILE
========================= */
@media(max-width:480px){
  .grid{
    grid-template-columns:1fr;
  }
}

</style>