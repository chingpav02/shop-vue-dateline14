<template>

  <!-- Slideshow -->
  <section class="hero">

    <div class="hero-content">
      <h1>Welcome To MyShop</h1>

      <p>
        Find your favorite products at the best price.
      </p>

      <router-link
        to="/products"
        class="shop-btn"
      >
        Shop Now
      </router-link>
    </div>

  </section>

  <!-- Shop By Category -->
  <section class="category-section">

    <h2>Shop By Category</h2>

    <div class="category-grid">

      <div
        v-for="item in categories"
        :key="item.id"
        class="category-card"
      >

        <router-link
          :to="`/products/${item.slug}`"
        >

          <img
            :src="item.image"
            :alt="item.name"
          >

          <h3>
            {{ item.name }}
          </h3>

        </router-link>

      </div>

    </div>

  </section>

</template>

<script setup>

import categories from "../data/categories";

</script>

<style scoped>

/* Hero */
.hero{
  height:500px;

  background:url("https://images.unsplash.com/photo-1441986300917-64674bd600d8");

  background-size:cover;
  background-position:center;

  display:flex;
  justify-content:center;
  align-items:center;

  text-align:center;
}

/* Hero Content */
.hero-content{
  background:rgba(0,0,0,.5);

  color:white;

  padding:30px;
  border-radius:10px;
}

.hero-content h1{
  font-size:40px;
}

.hero-content p{
  margin:15px 0;
}

/* Button */
.shop-btn{
  display:inline-block;

  padding:10px 20px;

  background:#2563eb;
  color:white;

  border-radius:5px;
  text-decoration:none;
}

/* Category Section */
.category-section{
  padding:60px 20px;
}

.category-section h2{
  text-align:center;
  margin-bottom:30px;
}

/* Category Grid */
.category-grid{
  display:grid;
  grid-template-columns:repeat(4,1fr);

  gap:20px;
}

/* Card */
.category-card{
  
  border:1px solid #ddd;

  border-radius:10px;

  overflow:hidden;

  border: none;  text-decoration: none;
  color: black;

  transition:.3s;
}

.category-card:hover{
  transform:translateY(-5px);
}

.category-card img{
  width:100%;
  height:250px;

  object-fit:cover;
}

.category-card h3{
  text-align:center;
  padding:15px;
}

/* Responsive */
@media(max-width:768px){

  .category-grid{
    grid-template-columns:1fr 1fr;
  }

}

</style>