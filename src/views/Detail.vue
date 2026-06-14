<template>
    <!-- <div v-if="showMessage" class="toast"> -->
    <div v-if="showMessage" :class="[
        'toast',
        toastType
    ]">
        {{ message }}
    </div>
    <!-- =========================
       BACK BUTTON
  ========================= -->
    <router-link to="/products" class="back">
        ← Back
    </router-link>

    <!-- =========================
       PRODUCT NOT FOUND
  ========================= -->
    <div v-if="!product">
        Loading...
    </div>

    <!-- =========================
       PRODUCT DETAIL
  ========================= -->
    <div v-else class="detail">

        <!-- IMAGE -->
        <div class="image">
            <img :src="product.image" />
        </div>

        <!-- INFO -->
        <div class="info">

            <h1>{{ product.title }}</h1>

            <p class="price">
                $ {{ product.price }}
            </p>

            <p class="desc">
                {{ product.description || "No description" }}
            </p>

            <!-- COLOR -->
            <div class="section">
                <h4>Color</h4>
                <!-- <div class="colors">
                    <span>⚫</span>
                    <span>⚪</span>
                    <span>🔴</span>
                </div> -->
                <div class="colors">

                    <button :class="{ active: selectedColor === 'Black' }" @click="selectedColor = 'Black'">
                        ⚫
                    </button>

                    <button :class="{ active: selectedColor === 'White' }" @click="selectedColor = 'White'">
                        ⚪
                    </button>

                    <button :class="{ active: selectedColor === 'Red' }" @click="selectedColor = 'Red'">
                        🔴
                    </button>

                </div>
            </div>

            <!-- SIZE -->
            <div class="section">
                <h4>Size</h4>
                <!-- <div class="sizes">
                    <button>39</button>
                    <button>40</button>
                    <button>41</button>
                    <button>42</button>
                </div> -->
                <div class="sizes">

                    <button :class="{ active: selectedSize === 39 }" @click="selectedSize = 39">
                        39
                    </button>

                    <button :class="{ active: selectedSize === 40 }" @click="selectedSize = 40">
                        40
                    </button>

                    <button :class="{ active: selectedSize === 41 }" @click="selectedSize = 41">
                        41
                    </button>

                    <button :class="{ active: selectedSize === 42 }" @click="selectedSize = 42">
                        42
                    </button>

                </div>
            </div>

            <!-- ACTIONS -->
            <div class="actions">

                <button class="cart" @click="addCart">
                    🛒 Add To Cart
                </button>

                <!-- <button class="fav" @click="addFavorite">
                    ❤️ Favorite
                </button> -->
                <button class="fav" :class="{ activeFav: isFavorite }" @click="addFavorite">
                    {{ isFavorite ? "💚 Favorited" : "❤️ Favorite" }}
                </button>

            </div>

        </div>

    </div>

</template>

<script setup>

/* =========================
   IMPORTS
========================= */
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import ProductStore from "../stores/ProductStore";

/* =========================
   STORE
========================= */
const StoreMe = ProductStore();

/* =========================
   ROUTE PARAM
========================= */
const route = useRoute();
const id = route.params.id;

/* =========================
   LOAD PRODUCT
========================= */
onMounted(() => {

    if (StoreMe.products.length === 0) {
        StoreMe.getProducts();
    }

    StoreMe.fetchProByID(id);

});

/* =========================
   CURRENT PRODUCT
========================= */
const product = computed(() => StoreMe.product);

const isFavorite = computed(() => {

    return StoreMe.favorites.some(
        item => item.id === product.value?.id
    );

});

// =========================
// SELECTED OPTIONS
// =========================
const selectedColor = ref("Black");
const selectedSize = ref(40);

const showMessage = ref(false);
const message = ref("");

const toastType = ref("success");
// =========================
// ADD TO CART
// =========================
// const addCart = () => {
//     StoreMe.addToCart(product.value);
// };
const addCart = () => {

    StoreMe.addToCart({
        ...product.value,
        color: selectedColor.value,
        size: selectedSize.value
    });

    // alert("Added To Cart");
    // alert(`${product.value.title} Added To Cart`);
    message.value = `${product.value.title} added to cart`;

    showMessage.value = true;

    setTimeout(() => {
        showMessage.value = false;
    }, 1000);
};

// =========================
// ADD TO FAVORITE
// =========================
// const addFavorite = () => {
//     StoreMe.toggleFavorite(product.value);
// };
// const addFavorite = () => {

//     StoreMe.toggleFavorite(product.value);

//     message.value =
//         `${product.value.title} added to favorite`;

//     showMessage.value = true;

//     setTimeout(() => {
//         showMessage.value = false;
//     }, 1000);

// };
const addFavorite = () => {

    const exists = StoreMe.favorites.find(
        item => item.id === product.value.id
    );

    StoreMe.toggleFavorite(product.value);

    if (exists) {

        toastType.value = "error";

        message.value =
            `${product.value.title} removed from favorite`;

    } else {

        toastType.value = "success";

        message.value =
            `${product.value.title} added to favorite`;

    }

    showMessage.value = true;

    setTimeout(() => {
        showMessage.value = false;
    }, 1000);

};



</script>

<style scoped>
/* =========================
   BACK BUTTON
========================= */
.back {
    display: inline-block;
    margin-bottom: 20px;
    text-decoration: none;
    color: #333;
}

/* =========================
   DETAIL LAYOUT
========================= */
.detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
}

/* IMAGE */
.image img {
    width: 100%;
    border-radius: 10px;
}

/* INFO */
.info {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.price {
    font-size: 22px;
    color: green;
    font-weight: bold;
}

/* SECTION */
.section h4 {
    margin-bottom: 5px;
}

/* COLORS */
/* .colors span {
    font-size: 20px;
    margin-right: 10px;
} */

/* SIZE BUTTONS */
.sizes button {
    margin-right: 10px;
    padding: 5px 10px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
}

/* ACTIONS */
.actions {
    margin-top: 20px;
    display: flex;
    gap: 15px;
}

.cart {
    background: #2563eb;
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius: 6px;
}

.fav {
    background: #ef4444;
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius: 6px;
}

/* =========================
   RESPONSIVE
========================= */
@media(max-width:768px) {
    .detail {
        grid-template-columns: 1fr;
    }
}

/* style color and size */
.colors button,
.sizes button {
    margin-right: 10px;
    padding: 8px 12px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    border-radius: 6px;
    transition: all 0.2s ease;
}

.active {
    border: 3px solid #2563eb !important;
    background: #2563eb !important;
    color: white !important;
    font-weight: bold;
    transform: scale(1.1);
}

/* alert  */
.toast {
    position: fixed;

    top: 8%;
    left: 50%;

    transform: translate(-50%, -50%);

    background: #22c55e;
    color: white;

    padding: 15px 25px;

    border-radius: 10px;

    font-size: 18px;
    font-weight: bold;

    box-shadow: 0 4px 15px rgba(0, 0, 0, .2);

    z-index: 9999;
    animation: toastAnimation 2s ease forwards;
}

/* animation alert  */
@keyframes toastAnimation {

    /* ចាប់ផ្តើម */
    0% {
        opacity: 0;
        transform: translate(-50%, -60%) scale(0.8);
    }

    /* លេចចេញ */
    15% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }

    /* ឈរនៅ */
    85% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }

    /* បាត់ទៅវិញ */
    100% {
        opacity: 0;
        transform: translate(-50%, -40%) scale(0.8);
    }

}

.toast.success {
    background: #22c55e;
}

.toast.error {
    background: #ef4444;
}

.activeFav {
    background: #22c55e !important;
    transform: scale(1.05);
}
</style>