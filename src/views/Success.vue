<template>

    <div class="success">

        <h1>✅ Order Successful</h1>

        <p>
            Thank you for your purchase.
        </p>

        <router-link to="/products">
            Continue Shopping
        </router-link>

    </div>

</template>

<style scoped>
.success{
    text-align:center;
    margin-top:80px;
}

.success h1{
    color:#22c55e;
}

.success a{
    display:inline-block;
    margin-top:20px;
    padding:12px 20px;

    background:#2563eb;
    color:white;

    text-decoration:none;
    border-radius:8px;
}
</style>