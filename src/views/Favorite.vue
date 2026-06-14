<template>

  <h1>Favorite Products</h1>

  <!-- Empty -->
  <div v-if="StoreMe.favorites.length === 0">
    No favorite products...
  </div>

  <!-- List -->
  <div v-for="item in StoreMe.favorites" :key="item.id" class="favorite-item">

    <img :src="item.image" class="product-image" />

    <div class="info">

      <h3>{{ item.title }}</h3>

      <p>$ {{ item.price }}</p>

    </div>

    <button class="remove-btn" @click="StoreMe.removeFavorite(item.id)">
      Remove
    </button>
    <button class="cart-btn" @click="
      StoreMe.addToCart(item);
    StoreMe.removeFavorite(item.id);
    ">
      Move To Cart
    </button>
  </div>

</template>

<script setup>

import ProductStore from "../stores/ProductStore";

const StoreMe = ProductStore();

</script>

<style scoped>
.favorite-item {
  display: flex;
  align-items: center;

  gap: 20px;

  border: 1px solid #ddd;

  padding: 15px;
  margin-bottom: 15px;

  border-radius: 10px;
}

.product-image {
  width: 100px;
  height: 100px;

  object-fit: cover;
}

.info {
  flex: 1;
}

.remove-btn {
  background: red;
  color: white;

  border: none;

  padding: 10px 15px;

  border-radius: 6px;

  cursor: pointer;
}
/* move to cart */
.cart-btn{
  background:#2563eb;
  color:white;

  border:none;

  padding:10px 15px;

  border-radius:6px;

  cursor:pointer;

  margin-right:10px;
}
</style>