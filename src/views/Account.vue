<template>

    <div class="account-container">

        <div class="profile-card">

            <div class="avatar">
                <img
                    src="/src/assets/images/categories/fashion.png"
                    alt="profile"
                >
            </div>

            <h2>Ching Pav</h2>

            <p class="email">
                chingpav@gmail.com
            </p>

            <div class="stats">

                <div>
                    <h3>{{ StoreMe.orders.length }}</h3>
                    <span>Orders</span>
                </div>

                <div>
                    <h3>{{ StoreMe.favoriteCount }}</h3>
                    <span>Favorites</span>
                </div>

            </div>

            <div class="info">

                <p>
                    📱 +855 12 345 678
                </p>

                <p>
                    📍 Phnom Penh
                </p>

                <p>
                    📅 Member Since 2025
                </p>

            </div>

            <button class="edit-btn">
                Edit Profile
            </button>

            <button class="logout-btn">
                Logout
            </button>

        </div>

    </div>

</template>
<script setup>
import ProductStore from "../stores/ProductStore";

const StoreMe = ProductStore();
</script>
<style scoped>
.account-container{
    display:flex;
    justify-content:center;
    padding:40px 20px;
}

.profile-card{
    width:100%;
    max-width:500px;

    background:white;

    border-radius:16px;
    padding:30px;

    box-shadow:0 5px 20px rgba(0,0,0,.1);

    text-align:center;
}

.avatar img{
    width:120px;
    height:120px;

    border-radius:50%;
    object-fit:cover;

    border:4px solid #2563eb;
}

.email{
    color:#666;
    margin-bottom:20px;
}

.stats{
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:20px;

    margin:25px 0;
}

.stats div{
    background:#f8fafc;
    padding:15px;
    border-radius:10px;
}

.info{
    text-align:left;
    margin-bottom:20px;
}

.info p{
    margin:10px 0;
}

.edit-btn,
.logout-btn{
    width:100%;
    padding:12px;

    border:none;
    border-radius:8px;

    cursor:pointer;
    margin-top:10px;
}

.edit-btn{
    background:#2563eb;
    color:white;
}

.logout-btn{
    background:#ef4444;
    color:white;
}

@media(max-width:768px){

    .profile-card{
        padding:20px;
    }

    .stats{
        grid-template-columns:1fr;
    }

}
</style>