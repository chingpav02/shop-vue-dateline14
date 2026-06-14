<template>

    <div class="about">

        <div class="hero">

            <h1>About MyShop</h1>

            <p>
                Your trusted online shopping destination.
            </p>

        </div>

        <div class="content">

            <div class="card">

                <h2>🏪 Who We Are</h2>

                <p>
                    MyShop is an online store that provides
                    quality products including electronics,
                    fashion, gaming accessories and more.
                </p>

            </div>

            <div class="card">

                <h2>🎯 Our Mission</h2>

                <p>
                    To make online shopping easy, fast
                    and affordable for everyone.
                </p>

            </div>

            <div class="card">

                <h2>⭐ Why Choose Us</h2>

                <ul>
                    <li>High Quality Products</li>
                    <li>Fast Delivery</li>
                    <li>Secure Payment</li>
                    <li>24/7 Customer Support</li>
                </ul>

            </div>

        </div>

    </div>

</template>
<style scoped>

.about{
    padding:20px;
}

.hero{
    text-align:center;
    padding:50px 20px;

    background:#2563eb;
    color:white;

    border-radius:15px;
}

.hero h1{
    font-size:40px;
}

.content{
    margin-top:30px;

    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:20px;
}

.card{
    background:white;

    padding:20px;

    border-radius:12px;

    box-shadow:0 4px 12px rgba(0,0,0,.1);
}

.card ul{
    padding-left:20px;
}

@media(max-width:768px){

    .content{
        grid-template-columns:1fr;
    }

    .hero h1{
        font-size:30px;
    }

}

</style>