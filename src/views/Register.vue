<template>
  <div class="register-wrapper">
    <div class="register-container">
      <div class="register-header">
        <h2>Join MyShop</h2>
        <p>Create your account to start shopping</p>
      </div>

      <form @submit.prevent="handleRegister">
        <div class="input-group">
          <input type="text" v-model="form.fullName" placeholder="Full Name" required />
        </div>

        <div class="input-group">
          <input type="email" v-model="form.email" placeholder="Email Address" required />
        </div>

        <div class="input-group password-group">
          <input :type="isPasswordVisible ? 'text' : 'password'" v-model="form.password" placeholder="Password" required />
          <span class="toggle-password" @click="isPasswordVisible = !isPasswordVisible">
            {{ isPasswordVisible ? 'Hide' : 'Show' }}
          </span>
        </div>

        <div class="input-group">
          <input type="password" v-model="form.confirmPassword" placeholder="Confirm Password" required />
        </div>

        <div class="terms-group">
          <label>
            <input type="checkbox" v-model="form.agreeTerms" required /> 
            I agree to the <a href="#">Terms & Conditions</a>
          </label>
        </div>

        <button type="submit" class="register-btn">Create Account</button>

        <div class="login-link">
          Already have an account? <router-link to="/login">Log In</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const isPasswordVisible = ref(false)

const form = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false
})

const handleRegister = () => {
  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match!")
    return
  }
  console.log('Registering with:', form)
  alert('Registration Successful!')
}
</script>

<style scoped>
/* ប្រើប្រាស់ Style ដូចគ្នាទៅនឹង Login ដើម្បីឱ្យមាន Consistency */
.register-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 85vh;
  background: #f9f9f9;
  padding: 40px 20px;
}

.register-container {
  background: white;
  width: 100%;
  max-width: 400px;
  padding: 40px 30px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.register-header {
  text-align: center;
  margin-bottom: 25px;
}

.register-header h2 {
  color: #222;
  margin-bottom: 5px;
  font-size: 24px;
}

.register-header p {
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
  border-color: #222;
}

/* រៀបចំស្ទីលសម្រាប់ Show/Hide Password */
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

.terms-group {
  font-size: 13px;
  margin-bottom: 20px;
  color: #444;
}

.terms-group label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.terms-group a, .login-link a {
  color: #222;
  text-decoration: none;
  font-weight: bold;
}

.terms-group a:hover, .login-link a:hover {
  text-decoration: underline;
}

/* ប៊ូតុងពណ៌ខ្មៅស៊ីជាមួយ Footer */
.register-btn {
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

.register-btn:hover {
  background: #111;
}

.login-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #555;
}
</style>