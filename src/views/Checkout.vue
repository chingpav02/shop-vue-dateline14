<template>
    <h1>Checkout</h1>

    <div class="checkout">

        <!-- Customer Info -->
        <div class="form">

            <input type="text" placeholder="Full Name" v-model="name">

            <input type="email" placeholder="Email" v-model="email">

            <input type="text" placeholder="Address" v-model="address">

            <button @click="placeOrder">
                Place Order
            </button>

        </div>

        <!-- Order Summary -->
        <div class="summary">

            <h3>Order Summary</h3>

            <div v-for="item in StoreMe.cart" :key="item.id">
                {{ item.title }}
                x {{ item.qty }}
                =
                ${{ item.price * item.qty }}
            </div>

            <hr>

            <h2>
                Total:
                ${{ StoreMe.cartTotal }}
            </h2>

        </div>

    </div>
</template>

<script setup>
import { ref } from "vue";
import ProductStore from "../stores/ProductStore";
import { useRouter } from "vue-router";

//success
const router = useRouter()

const StoreMe = ProductStore();

const name = ref("");
const email = ref("");
const address = ref("");

const placeOrder = () => {

    if (
        !name.value ||
        !email.value ||
        !address.value
    ) {
        alert("Please fill all fields");
        return;
    }

    // alert("Order placed successfully!");

    // StoreMe.cart = [];
    StoreMe.orders.push({
        id: Date.now(),
        customer: name.value,
        total: StoreMe.cartTotal,
        items: [...StoreMe.cart]
    });

    StoreMe.saveOrder();
    StoreMe.saveCart();


    router.push("/success");
};
</script>

<style scoped>
.checkout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
}

.form {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.form input {
    padding: 12px;
}

.form button {
    padding: 12px;
    border: none;
    background: #2563eb;
    color: white;
    border-radius: 6px;
    cursor: pointer;
}

.summary {
    border: 1px solid #ddd;
    padding: 20px;
    border-radius: 10px;
}

@media(max-width:768px) {
    .checkout {
        grid-template-columns: 1fr;
    }
}
</style>