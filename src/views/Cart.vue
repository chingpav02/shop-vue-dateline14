<template>

    <h1>Shopping Cart</h1>

    <!-- Empty Cart -->
    <div v-if="StoreMe.cart.length === 0">
        Cart is empty...
    </div>

    <!-- Cart Items -->
    <!-- <div v-for="item in StoreMe.cart" :key="item.id" class="cart-item"> -->
    <div v-for="item in StoreMe.cart" :key="item.cartId" class="cart-item">

        <!-- Image -->
        <img :src="item.image" class="product-image" />

        <!-- Info -->
        <div class="info">

            <h3>{{ item.title }}</h3>

            <p>Color: {{ item.color }}</p>

            <p>Size: {{ item.size }}</p>

            <p>$ {{ item.price }}</p>

            <p>
                Subtotal:
                $ {{ item.price * item.qty }}
            </p>

        </div>
        <!-- button - , + -->
        <div class="qty-box">

            <button @click="StoreMe.decreaseQty(item)">
                -
            </button>

            <span>
                {{ item.qty }}
            </span>

            <button @click="StoreMe.increaseQty(item)">
                +
            </button>

        </div>

        <!-- Remove -->
        <!-- <button class="remove-btn" @click="StoreMe.removeCart(item.id)"> -->
        <button class="remove-btn" @click="StoreMe.removeCart(item.cartId)">
            Remove
        </button>

    </div>

    <!-- Total -->
    <div v-if="StoreMe.cart.length > 0" class="total">
        Total: $ {{ totalPrice }}
    </div>
    <router-link to="/checkout" class="checkout-btn">
        Checkout
    </router-link>

</template>

<script setup>

import { computed } from "vue";
import ProductStore from "../stores/ProductStore";

const StoreMe = ProductStore();

const totalPrice = computed(() => {

    return StoreMe.cart.reduce(
        (total, item) => total + (item.price * item.qty),
        0
    );

});

</script>
<style scoped>
.cart-item {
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
    width: 90px;
    height: 40px;

    display: flex;
    justify-content: center;
    align-items: center;

    background: red;
    color: white;

    border: none;
    border-radius: 6px;

    cursor: pointer;
}

.total {
    margin-top: 20px;

    font-size: 24px;
    font-weight: bold;
}

/* - , + */
.qty-box {
    display: flex;
    align-items: center;
    gap: 10px;

}

.qty-box button {
    width: 40px;
    height: 40px;

    border: none;
    border-radius: 6px;

    background: #2563eb;
    color: white;

    font-size: 20px;
    font-weight: bold;

    cursor: pointer;
}

.qty-box span {
    min-width: 25px;
    text-align: center;
    font-weight: bold;
}
/* checkout */
.checkout-btn{
    display:inline-block;

    margin-top:20px;

    background:#22c55e;
    color:white;

    padding:12px 20px;

    border-radius:8px;

    text-decoration:none;
}
@media(max-width:768px){

  .cart-item{
    flex-direction:column;
    text-align:center;
  }

}
</style>