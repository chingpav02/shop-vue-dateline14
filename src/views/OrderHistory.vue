<template>

    <h1>My Orders</h1>

    <div v-for="order in StoreMe.orders" :key="order.id" class="order">

        <h3>
            Order #{{ order.id }}
        </h3>

        <p>
            Customer:
            {{ order.customer }}
        </p>

        <p>
            Total:
            ${{ order.total }}
        </p>

        <div v-for="item in order.items" :key="item.id">
            {{ item.title }}
            x {{ item.qty }}
        </div>
        <button class="delete-btn" @click="StoreMe.removeOrder(order.id)">
            Delete Order
        </button>

    </div>

</template>

<script setup>
import ProductStore from "../stores/ProductStore";

const StoreMe = ProductStore();
const deleteOrder = (id) => {

    if(confirm("Delete this order?")){

        StoreMe.removeOrder(id);

    }

};

</script>

<style scoped>
.order {
    border: 1px solid #ddd;
    padding: 20px;
    margin-bottom: 20px;
    border-radius: 10px;
}

@media(max-width:768px) {

    .order {
        padding: 15px;
    }

}
.delete-btn{
    margin-top:15px;

    padding:10px 15px;

    border:none;
    border-radius:8px;

    background:#ef4444;
    color:white;

    cursor:pointer;
}

.delete-btn:hover{
    opacity:.9;
}
</style>