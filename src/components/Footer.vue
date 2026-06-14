<template>

  <footer class="footer">

    <!-- About -->
    <div class="footer-section">
      <h3>MyShop</h3>

      <p>
        Your trusted online shopping destination.
      </p>
    </div>

    <!-- Quick Links -->
    <div class="footer-section">
      <h3>Quick Links</h3>

      <router-link to="/">
        Home
      </router-link>

      <router-link to="/products">
        Products
      </router-link>

      <router-link to="/about">
        About
      </router-link>

      <router-link to="/contact">
        Contact
      </router-link>
    </div>

    <!-- Customer Service -->
    <div class="footer-section">
      <h3>Customer Service</h3>

      <p>Help Center</p>
      <p>Shipping Info</p>
      <p>Returns</p>
      <p>Privacy Policy</p>
    </div>

    <!-- Contact -->
    <div class="footer-section">
      <h3>Contact</h3>

      <p>Email: chingpav2035@gmail.com</p>
      <p>Phone: +855 96 7066 001</p>
      <p>Phnom Penh, Cambodia</p>
    </div>

  </footer>

  <!-- Copyright -->
  <div class="copyright">
    © 2026 MyShop. All Rights Reserved.
  </div>

</template>

<style scoped>

/* Footer */
.footer{
  background:#222;
  color:white;

  display:grid;
  grid-template-columns:repeat(4,1fr);

  gap:30px;

  padding:50px 80px;
}

/* Section */
.footer-section{
  display:flex;
  flex-direction:column;
  gap:10px;
}

.footer-section h3{
  margin-bottom:10px;
}

/* Links */
.footer-section a{
  color:white;
  text-decoration:none;
}

/* Copyright */
.copyright{
  text-align:center;

  background:#111;
  color:white;

  padding:15px;
}

/* Responsive */
@media(max-width:768px){

  .footer{
    grid-template-columns:1fr;
    padding:30px;
  }

}

</style>