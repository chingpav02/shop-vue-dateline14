<!-- <template>

    <div class="auth-container">

        <div class="auth-card">

            <h1 style="text-align: center;">Login</h1>

            <input type="email" placeholder="Email">

            <input type="password" placeholder="Password">

            <button>
                Login
            </button>

        </div>

    </div>

</template>
<style scoped>
.auth-container {
    min-height: 80vh;

    display: flex;
    justify-content: center;
    align-items: center;
}

.auth-card {
    width: 100%;
    max-width: 400px;

    padding: 30px;

    border: 1px solid #ddd;
    border-radius: 12px;

    display: flex;
    flex-direction: column;
    gap: 15px;
}

.auth-card input {
    padding: 12px;
}

.auth-card button {
    padding: 12px;

    background: #2563eb;
    color: white;

    border: none;
    border-radius: 8px;
}

@media(max-width:768px) {

    .auth-card {
        max-width: 100%;
    }

}
</style> -->
<template>
  <div class="login-wrapper">
    <div class="login-container">
      <div class="login-header">
        <h2>Login to MyShop</h2>
        <p>Enter your details to continue shopping</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="input-group">
          <input type="email" v-model="email" placeholder="Email Address" required />
        </div>

        <div class="input-group password-group">
          <input :type="isPasswordVisible ? 'text' : 'password'" v-model="password" placeholder="Password" required />
          <span class="toggle-password" @click="isPasswordVisible = !isPasswordVisible">
            {{ isPasswordVisible ? 'Hide' : 'Show' }}
          </span>
        </div>

        <div class="remember-forgot">
          <label>
            <input type="checkbox" v-model="rememberMe" /> Remember me
          </label>
          <a href="#">Forgot Password?</a>
        </div>

        <button type="submit" class="login-btn">Log In</button>

        <div class="signup-link">
          Don't have an account? <a href="#">Sign Up</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const isPasswordVisible = ref(false)

const handleLogin = () => {
  console.log('Logging in with:', { email: email.value, password: password.value, rememberMe: rememberMe.value })
  alert('Logging in...')
}
</script>

<style scoped>
/* លៃតម្រឹមឱ្យត្រូវជាមួយ Theme ខ្មៅ/ប្រផេះ របស់ Footer */
.login-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh; /* កម្ពស់ល្មមសមរម្យពេលនៅពីលើ Footer */
  background: #f9f9f9;
  padding: 40px 20px;
}

.login-container {
  background: white;
  width: 100%;
  max-width: 400px;
  padding: 40px 30px;
  border: 1px solid #ddd;
  border-radius: 4px; /* បន្ថយភាពកោងឱ្យមើលទៅលក្ខណៈ e-commerce */
}

.login-header {
  text-align: center;
  margin-bottom: 25px;
}

.login-header h2 {
  color: #222; /* ពណ៌ដូច Header របស់ Footer */
  margin-bottom: 5px;
  font-size: 24px;
}

.login-header p {
  color: #666;
  font-size: 14px;
}

.input-group {
  margin-bottom: 15px;
}

.input-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
}

.input-group input:focus {
  border-color: #222; /* ពេលចុចឱ្យចេញពណ៌ខ្មៅដូច Footer */
}

/* ប៊ូតុងបង្ហាញ/លាក់លេខសម្ងាត់ */
.password-group {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: #666;
  cursor: pointer;
  user-select: none;
}

.remember-forgot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  margin-bottom: 20px;
  color: #444;
}

.remember-forgot label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}

.remember-forgot a, .signup-link a {
  color: #222;
  text-decoration: none;
  font-weight: bold;
}

.remember-forgot a:hover, .signup-link a:hover {
  text-decoration: underline;
}

/* ប៊ូតុងពណ៌ខ្មៅ #222 ស៊ីគ្នាជាមួយ Footer */
.login-btn {
  width: 100%;
  padding: 12px;
  background: #222;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.login-btn:hover {
  background: #111; /* ពេល Hover ឱ្យខ្មៅដិតដូច Copyright */
}

.signup-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #555;
}
</style>