<template>
  <header class="navbar">

    <div class="top-nav">

      <div class="logo-area">
        <button class="menu-toggle" @click="isMenuOpen = !isMenuOpen" :class="{ 'active': isMenuOpen }">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
        <div class="logo">🛍️ MyShop</div>
      </div>

      <div class="search-box">
        <input type="text" v-model="StoreMe.search" placeholder="Search products..." />
      </div>

      <div class="actions">
        <router-link to="/favorite" class="icon">
          ❤️
          <span class="badge">{{ StoreMe.favoriteCount }}</span>
        </router-link>

        <router-link to="/cart" class="icon">
          🛒
          <span class="badge">{{ StoreMe.cartCount }}</span>
        </router-link>

        <router-link to="/account" class="icon">👤</router-link>
      </div>

    </div>

    <nav class="menu" :class="{ 'open': isMenuOpen }">
      <router-link to="/" @click="isMenuOpen = false">Home</router-link>
      <router-link to="/products" @click="isMenuOpen = false">Products</router-link>
      <router-link to="/about" @click="isMenuOpen = false">About</router-link>
      <router-link to="/contact" @click="isMenuOpen = false">Contact</router-link>
      <router-link to="/orders" @click="isMenuOpen = false">Orders</router-link>
      <router-link to="/login" @click="isMenuOpen = false">Login</router-link>
      <router-link to="/register" @click="isMenuOpen = false">Register</router-link>
    </nav>

  </header>
</template>

<script setup>
import { ref } from 'vue'
import ProductStore from "../stores/ProductStore";

const StoreMe = ProductStore();
// បង្កើត State សម្រាប់គ្រប់គ្រងការ បិទ/បើក Menu
const isMenuOpen = ref(false)
</script>

<style scoped>
/* =========================
   NAVBAR
========================= */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, .1);
  z-index: 1000;
}

/* =========================
   TOP NAV
========================= */
.top-nav {
  max-width: 1200px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 15px;
}

/* =========================
   LOGO
========================= */
.logo {
  font-size: 24px;
  font-weight: bold;
}

/* =========================
   SEARCH
========================= */
.search-box {
  flex: 1;
  margin: 0 20px;
}

.search-box input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

/* =========================
   ICONS
========================= */
.actions {
  display: flex;
  gap: 20px;
}

.icon {
  position: relative;
  font-size: 24px;
  text-decoration: none;
  color: black;
  width: 35px;
  height: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.badge {
  position: absolute;
  top: -5px;
  right: -8px;
  min-width: 18px;
  height: 18px;
  border-radius: 50%;
  background: red;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
}

/* =========================
   MENU (Desktop)
========================= */
.menu {
  display: flex;
  justify-content: center;
  gap: 30px;
  padding: 12px;
  border-top: 1px solid #eee;
  transition: all 0.3s ease-in-out;
}

.menu a {
  color: black;
  text-decoration: none;
  font-weight: 500;
}

/* ប៊ូតុងត្រេបី (លាក់នៅលើ Desktop) */
.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}

.menu-toggle .bar {
  width: 100%;
  height: 3px;
  background-color: black;
  border-radius: 2px;
  transition: all 0.3s ease;
}

/* =========================
   RESPONSIVE (Mobile)
========================= */
/* ===================================================
   ជំនួសចូលត្រង់ផ្នែក @media (max-width: 768px) ក្នុង Navbar.vue
   =================================================== */
@media (max-width: 768px) {
  .top-nav {
    display: flex;
    flex-direction: column; /* ឱ្យធ្លាក់ជា ២ ជួរឈរលើគ្នា */
    gap: 12px;
    padding: 12px 15px;
  }

  /* បង្កើតជួរទី១៖ ត្រេបី, ឡូហ្គោ និង អាយខុន ឱ្យដេកជួរជាមួយគ្នា */
  .logo-area {
    width: 100%;
    display: flex;
    justify-content: space-between; /* រុញអាយខុនទៅខាងស្តាំបំផុត */
    align-items: center;
    position: relative;
  }

  /* ប្តូរទីតាំង .actions (Icons) ឱ្យរត់មកនៅក្នុង .logo-area វិញ ឬប្រើល្បិច CSS ខាងក្រោម */
  /* ដើម្បីកុំឱ្យអ្នកពិបាកដូរកូដ HTML ខ្ញុំប្រើ Flexbox លៃតម្រឹមជំនួស */
  .top-nav {
    display: flex;
    flex-wrap: wrap; /* អនុញ្ញាតឱ្យធ្លាក់ជួរ */
    justify-content: space-between;
  }

  .logo-area {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  }

  .actions {
    display: flex;
    gap: 12px; /* បង្រួមគម្លាត Icons ឱ្យតូចបន្តិចកុំឱ្យចង្អៀត */
    align-items: center;
  }

  .icon {
    font-size: 20px; /* បង្រួមទំហំ Icon តូចជាងមុនបន្តិច */
    width: 30px;
    height: 30px;
  }

  /* ជួរទី២៖ ឱ្យប្រឡោះ Search ធ្លាក់មកនៅម្នាក់ឯង ហើយពេញអេក្រង់ */
  .search-box {
    width: 100%;
    margin: 0;
    order: 3; /* បង្ខំឱ្យធ្លាក់មកក្រោមគេបង្អស់ */
  }

  .search-box input {
    padding: 8px 12px; /* បង្រួមប្រឡោះ Search ឱ្យរាងស្លីមស្អាត */
    font-size: 14px;
  }

  /* --- ផ្នែក Menu Dropdown នៅដដែល --- */
  .menu-toggle {
    display: flex;
  }

  .menu-toggle.active .bar:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
  .menu-toggle.active .bar:nth-child(2) { opacity: 0; }
  .menu-toggle.active .bar:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

  .menu {
    max-height: 0;
    overflow: hidden;
    flex-direction: column;
    gap: 0;
    padding: 0 20px;
    border-top: none;
    background: white;
  }

  .menu.open {
    max-height: 350px; 
    padding: 15px 20px;
    border-top: 1px solid #eee;
  }

  .menu a {
    width: 100%;
    padding: 12px 0;
    border-bottom: 1px solid #fafafa;
  }

  .menu a:last-child { border-bottom: none; }
}
</style>