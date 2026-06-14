import { createApp } from "vue";
import App from "./App.vue";

// =========================
// ROUTER (FIX PATH)
// =========================
import router from "./routers/index.js";  // ✅ FIX HERE

import { createPinia } from "pinia";

const app = createApp(App);

app.use(router);
app.use(createPinia());

app.mount("#app");