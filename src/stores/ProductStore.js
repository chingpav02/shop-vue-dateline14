import { defineStore } from "pinia";
import productsData from "../data/products";

const ProductStore = defineStore("products", {

  // =========================
  // STATE
  // =========================
  state: () => ({
    products: [],
    product: null,

    // cart: [],
    cart: JSON.parse(localStorage.getItem("cart")) || [],

    // favorites: [],
    favorites: JSON.parse(localStorage.getItem("favorites")) || [],

    search: "",
    //order
    orders: JSON.parse(
      localStorage.getItem("orders")
    ) || [],

  }),

  // =========================
  // GETTERS
  // =========================
  getters: {

    // Total Price
    cartTotal: (state) => {
      return state.cart.reduce(
        (total, item) =>
          total + item.price * item.qty,
        0
      );
    },

    // Total Items
    cartCount: (state) => {
      return state.cart.reduce(
        (total, item) =>
          total + item.qty,
        0
      );
    },

    // Search Product
    filteredProducts: (state) => {
      return state.products.filter(
        product =>
          product.title
            .toLowerCase()
            .includes(
              state.search.toLowerCase()
            )
      );
    },


    // Total Favorite Items
    favoriteCount: (state) => {
      return state.favorites.length;
    }

  },

  // =========================
  // ACTIONS
  // =========================
  actions: {

    //save localStorege
    saveCart() {
      localStorage.setItem(
        "cart",
        JSON.stringify(this.cart)
      );
    },

    saveFavorite() {
      localStorage.setItem(
        "favorites",
        JSON.stringify(this.favorites)
      );
    },

    // Load Products
    getProducts() {
      this.products = productsData;
    },

    // Find Product By ID
    fetchProByID(id) {

      this.product = this.products.find(
        item => item.id == id
      );

    },

    // Add To Cart
    addToCart(product) {
      // yk tam ID jab ban tea 1
      // const exists = this.cart.find(
      //   item => item.id === product.id
      // );

      //tam id , coler and size 
      const exist = this.cart.find(
        item =>
          item.id === product.id &&
          item.color === product.color &&
          item.size === product.size
      );

      if (exist) {

        exist.qty++;

      } else {

        // this.cart.push({
        //   ...product,
        //   qty: 1
        // });
        this.cart.push({
          ...product,
          cartId: Date.now() + Math.random(),
          qty: 1
        });

      }
      this.saveCart();

    },

    // Remove Cart
    removeCart(cartId) {

      this.cart = this.cart.filter(
        item => item.cartId !== cartId
      );

      this.saveCart();
    },

    // Increase Qty
    increaseQty(cartItem) {

      // const item = this.cart.find(
      //   item => item.id === id
      // );

      // if (item) {
      //   item.qty++;
      //   this.saveCart();
      // }
      cartItem.qty++
      this.saveCart()

    },

    // Decrease Qty
    decreaseQty(cartItem) {

      // const item = this.cart.find(
      //   item => item.id === id
      // );

      // if (item && item.qty > 1) {
      //   item.qty--;
      //   this.saveCart();
      // }

      if (cartItem.qty > 1) {
        cartItem.qty--;
      }

      this.saveCart();

    },

    // Favorite
    toggleFavorite(product) {

      const exists = this.favorites.find(
        item => item.id === product.id
      );

      if (exists) {

        this.favorites =
          this.favorites.filter(
            item => item.id !== product.id
          );

      } else {

        this.favorites.push(product);

      }
      this.saveFavorite();

    },

    // Remove Favorite
    removeFavorite(id) {

      this.favorites =
        this.favorites.filter(
          item => item.id !== id
        );
      this.saveFavorite();

    },
    //order
    saveOrder() {
      localStorage.setItem(
        "orders",
        JSON.stringify(this.orders)
      );
    },
    //delete history
    removeOrder(id) {

      this.orders = this.orders.filter(
        order => order.id !== id
      );

      this.saveOrder();

    },

  }

});

export default ProductStore;