<template>
  <!-- =========================
       PRODUCT CARD
  ========================= -->
  <div class="card">

    <!-- PRODUCT IMAGE -->
    <img :src="product.image" :alt="product.title" />

    <!-- PRODUCT INFO -->
    <div class="info">

      <h3>{{ product.title }}</h3>

      <p class="price">
        $ {{ product.price }}
      </p>

      <!-- ACTION BUTTON -->
      <!-- <router-link
        :to="`/detail/${product.id}`"
        class="btn"
      >
        View Details
      </router-link> -->
      <div class="actions">

        <button class="cart-btn" @click="addCart">
          🛒 Add To Cart
        </button>

        <router-link :to="`/detail/${product.id}`" class="btn">
          View Details
        </router-link>

      </div>

    </div>

  </div>
</template>

<script setup>
import ProductStore from '../stores/ProductStore';

const StoreMe = ProductStore();
// =========================
// RECEIVE PRODUCT FROM PARENT
// =========================
// defineProps({
//   product: Object
// });
const props = defineProps({
  product: Object
});

// const addCart = () => {

//   StoreMe.addToCart({
//     ...props.product,
//     color: "Default",
//     size: "Default"
//   });

// };
const addCart = () => {

  console.log(props.product);

  StoreMe.addToCart({
    ...props.product,
    color: "Black",
    size: "39"
  });

};

</script>

<style scoped>
/* =========================
   CARD DESIGN
========================= */
.card {
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  background: white;

  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

/* =========================
   IMAGE
========================= */
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

/* =========================
   INFO
========================= */
.info {
  padding: 10px;
  text-align: center;
}

.price {
  color: green;
  font-weight: bold;
  margin: 5px 0;
}

/* =========================
   BUTTON
========================= */
.btn {
  flex: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 8px 12px;

  background: #2563eb;
  color: white;

  border-radius: 6px;
  text-decoration: none;
}

/* =========================
   RESPONSIVE
========================= */
@media(max-width:768px) {
  .card img {
    height: 160px;
  }
}

/* add */
.actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.cart-btn {
  flex: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  border: none;
  padding: 8px 12px;

  background: #22c55e;
  color: white;

  border-radius: 6px;
  cursor: pointer;
}

.btn {
  flex: 1;
  text-align: center;
}
@media(max-width:768px){

  .actions{
    flex-direction:column;
  }

}
</style>