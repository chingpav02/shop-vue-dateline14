// =========================
// IMPORT ROUTER
// =========================
import { createRouter, createWebHistory } from "vue-router";

// =========================
// PAGES (VIEWS)
// =========================
import Home from "../views/Home.vue";
import Products from "../views/Products.vue";
import Detail from "../views/Detail.vue";
import Cart from "../views/Cart.vue";
import Favorite from "../views/Favorite.vue";
import About from "../views/About.vue";
import Contact from "../views/Contact.vue";
import Checkout from "../views/Checkout.vue";
import Success from "../views/Success.vue";
import OrderHistory from "../views/OrderHistory.vue";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Account from "../views/Account.vue";

// =========================
// ROUTES
// =========================
const routes = [

  // Home Page
  {
    path: "/",
    name: "home",
    component: Home,
  },

  // All Products Page
  {
    path: "/products",
    name: "products",
    component: Products,
  },

  // Products by Category (shoes, phones, etc)
  {
    path: "/products/:category",
    name: "products-category",
    component: Products,
  },

  // Product Detail Page
  {
    path: "/detail/:id",
    name: "detail",
    component: Detail,
  },

  // Cart Page
  {
    path: "/cart",
    name: "cart",
    component: Cart,
  },

  // Favorite Page
  {
    path: "/favorite",
    name: "favorite",
    component: Favorite,
  },

  // About Page
  {
    path: "/about",
    name: "about",
    component: About,
  },

  // Contact Page
  {
    path: "/contact",
    name: "contact",
    component: Contact,
  },
  {
    path: '/checkout',
    component: Checkout
  },
  {
    path: "/success",
    component: Success
  },
  {
    path: "/orders",
    component: OrderHistory
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/register',
    component: Register
  },
  {
    path: '/account',
    component: Account
  },
  {
    path: '/about',
    component: About
  },


];

// =========================
// CREATE ROUTER
// =========================
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// =========================
// EXPORT
// =========================
export default router;