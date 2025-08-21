<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-amber-50">
    <!-- Card Container -->
    <div class="bg-white p-8 rounded-3xl shadow-soft w-full max-w-md mx-4 border-[12px] border-white border-opacity-40">
      <!-- Header Section -->
      <div class="text-center mb-8">
        <div class="relative mx-auto w-28 h-28 mb-4 cursor-default animate-float">
          <div class="absolute inset-0 bg-amber-200 rounded-full opacity-30 blur-sm"></div>
          <svg class="absolute inset-3 text-amber-500 w-22 h-22" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400 leading-tight">
          Daftar Yuk!<br>
          <span class="text-xl font-normal text-gray-600">Mulai pantau tumbuh kembang si kecil</span>
        </h1>
      </div>

      <!-- Form Section -->
      <form @submit.prevent="handleRegister" class="space-y-6">
        <!-- Name Input -->
        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700 pl-1 cursor-pointer">Nama Bunda</label>
          <div class="relative group">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-300 group-focus-within:text-amber-500 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <input
              type="text"
              v-model="name"
              placeholder="Nama lengkap"
              class="w-full pl-10 pr-4 py-3 bg-amber-50 bg-opacity-50 rounded-xl focus:ring-2 focus:ring-amber-300 focus:bg-white text-amber-700 placeholder-amber-300 transition-all duration-200 border border-transparent focus:border-amber-100 cursor-text"
            >
          </div>
        </div>

        <!-- Email Input -->
        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700 pl-1 cursor-pointer">Email Bunda</label>
          <div class="relative group">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-300 group-focus-within:text-amber-500 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="email"
              v-model="email"
              placeholder="email@bundahebat.com"
              class="w-full pl-10 pr-4 py-3 bg-amber-50 bg-opacity-50 rounded-xl focus:ring-2 focus:ring-amber-300 focus:bg-white text-amber-700 placeholder-amber-300 transition-all duration-200 border border-transparent focus:border-amber-100 cursor-text"
            >
          </div>
        </div>

        <!-- Password Input -->
        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700 pl-1 cursor-pointer">Password</label>
          <div class="relative group">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-300 group-focus-within:text-amber-500 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <input
              type="password"
              v-model="password"
              placeholder="minimal 8 karakter"
              class="w-full pl-10 pr-4 py-3 bg-amber-50 bg-opacity-50 rounded-xl focus:ring-2 focus:ring-amber-300 focus:bg-white text-amber-700 placeholder-amber-300 transition-all duration-200 border border-transparent focus:border-amber-100 cursor-text"
            >
          </div>
        </div>

        <!-- Confirm Password Input -->
        <div class="space-y-2">
          <label class="block text-sm font-medium text-gray-700 pl-1 cursor-pointer">Konfirmasi Password</label>
          <div class="relative group">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-300 group-focus-within:text-amber-500 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <input
              type="password"
              v-model="confirmPassword"
              placeholder="ketik ulang password"
              class="w-full pl-10 pr-4 py-3 bg-amber-50 bg-opacity-50 rounded-xl focus:ring-2 focus:ring-amber-300 focus:bg-white text-amber-700 placeholder-amber-300 transition-all duration-200 border border-transparent focus:border-amber-100 cursor-text"
            >
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="w-full py-3 px-4 bg-gradient-to-r from-amber-400 to-rose-400 hover:from-amber-500 hover:to-rose-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
        >
          <span class="drop-shadow-sm">Daftar Sekarang</span>
        </button>
      </form>

      <!-- Footer Section -->
      <div class="mt-8 pt-5 border-t border-amber-100 text-center">
        <p class="text-gray-500 text-sm">
          Sudah punya akun? 
          <a href="/masuk" class="text-amber-500 font-medium hover:text-amber-600 hover:underline transition-colors">
            Masuk di sini
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const handleRegister = () => {
  console.log('Register attempt:', { 
    name: name.value,
    email: email.value, 
    password: password.value,
    confirmPassword: confirmPassword.value
  })
}
</script>

<style>
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.animate-float {
  animation: float 3s ease-in-out infinite;
}
.shadow-soft {
  box-shadow: 0 10px 25px -5px rgba(253, 230, 138, 0.4);
}
</style>