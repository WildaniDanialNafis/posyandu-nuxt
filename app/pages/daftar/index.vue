<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-blue-50 p-4 sm:p-6">
    <!-- Card Container - Optimized for performance -->
    <div class="bg-white rounded-2xl shadow-soft w-full max-w-6xl flex flex-col md:flex-row overflow-hidden border-8 border-white border-opacity-20">
      <!-- Visual Section (Left) - Optimized loading -->
      <div class="hidden md:flex md:w-2/5 bg-gradient-to-br from-teal-100 to-blue-100 items-center justify-center p-6 lg:p-10">
        <div class="text-center max-w-xs">
          <!-- Optimized SVG with reduced path -->
          <svg xmlns="http://www.w3.org/2000/svg" class="h-40 w-40 mx-auto text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4m13-3l-3 3 3 3M7 17l3-3-3-3"/>
            <circle cx="12" cy="12" r="3" fill="currentColor"/>
          </svg>
          <h3 class="text-2xl font-semibold mt-6 text-gray-800 leading-snug">Mulai Pantau Tumbuh Kembang Si Kecil</h3>
          <p class="text-gray-600 mt-3 text-sm leading-relaxed">Daftarkan diri Anda untuk memulai perjalanan tumbuh kembang anak</p>
        </div>
      </div>

      <!-- Form Section (Right) - Optimized interaction -->
      <div class="w-full md:w-3/5 p-6   sm:p-8 md:p-10">
        <!-- Header with loading optimization -->
        <header class="text-center mb-6 sm:mb-8">
          <h1 class="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
            Daftar Akun Baru
          </h1>
          <p class="text-gray-600 mt-2 text-sm sm:text-base">Isi data diri untuk membuat akun</p>
        </header>

        <!-- Form with optimized inputs -->
        <form @submit.prevent="handleRegister" class="space-y-4 sm:space-y-5">
          <!-- Full Name Input -->
          <div class="space-y-1">
            <label for="fullname" class="block text-sm font-medium text-gray-700">Nama Lengkap Bunda</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-teal-600">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <input
                id="fullname"
                type="text"
                v-model="fullname"
                placeholder="Nama lengkap Anda"
                required
                autocomplete="name"
                class="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-teal-50 bg-opacity-50 rounded-lg focus:ring-2 focus:ring-teal-300 focus:bg-white text-gray-700 placeholder-teal-500 transition-all duration-150 border border-teal-400 focus:border-teal-300"
              >
            </div>
          </div>

          <!-- Email Input - Optimized accessibility -->
          <div class="space-y-1">
            <label for="email" class="block text-sm font-medium text-gray-700">Email Bunda</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-teal-600">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <input
                id="email"
                type="email"
                v-model="email"
                placeholder="email@bundahebat.com"
                required
                autocomplete="email"
                class="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-teal-50 bg-opacity-50 rounded-lg focus:ring-2 focus:ring-teal-300 focus:bg-white text-gray-700 placeholder-teal-500 transition-all duration-150 border border-teal-400 focus:border-teal-300"
                aria-describedby="email-help"
              >
            </div>
            <p id="email-help" class="text-xs text-gray-500 mt-1">Gunakan email aktif Anda</p>
          </div>

          <!-- Password Input - Optimized security -->
          <div class="space-y-1">
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-teal-600">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
              </div>
              <input
                id="password"
                type="password"
                v-model="password"
                placeholder="minimal 8 karakter"
                required
                minlength="8"
                autocomplete="new-password"
                class="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-teal-50 bg-opacity-50 rounded-lg focus:ring-2 focus:ring-teal-300 focus:bg-white text-gray-700 placeholder-teal-500 transition-all duration-150 border border-teal-400 focus:border-teal-300"
              >
            </div>
            <p class="text-xs text-gray-500 mt-1">Gunakan kombinasi huruf, angka, dan simbol</p>
          </div>

          <!-- Confirm Password Input -->
          <div class="space-y-1">
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700">Konfirmasi Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-teal-600">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <input
                id="confirmPassword"
                type="password"
                v-model="confirmPassword"
                placeholder="ketik ulang password"
                required
                minlength="8"
                autocomplete="new-password"
                class="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-teal-50 bg-opacity-50 rounded-lg focus:ring-2 focus:ring-teal-300 focus:bg-white text-gray-700 placeholder-teal-500 transition-all duration-150 border border-teal-400 focus:border-teal-300"
              >
            </div>
          </div>

          <!-- Terms Checkbox -->
          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                v-model="agreeTerms"
                required
                class="focus:ring-teal-500 h-4 w-4 text-teal-600 border-gray-300 rounded"
              >
            </div>
            <div class="ml-3 text-sm">
              <label for="terms" class="font-medium text-gray-700">Saya menyetujui</label>
              <p class="text-gray-500">Dengan mendaftar, saya menyetujui Syarat & Ketentuan serta Kebijakan Privasi</p>
            </div>
          </div>

          <!-- Submit Button - Optimized CTA -->
          <button
            type="submit"
            class="w-full py-3 px-4 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium sm:font-semibold rounded-lg shadow-sm hover:shadow-md transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-offset-2 text-base"
            aria-label="Daftar akun baru"
          >
            <span class="drop-shadow-sm">Daftar Sekarang</span>
          </button>
        </form>

        <!-- Footer - Optimized navigation -->
        <footer class="mt-6 sm:mt-8 pt-4 border-t border-gray-100 text-center">
          <p class="text-gray-600 text-xs sm:text-sm">
            Sudah punya akun? 
            <NuxtLink 
              to="/masuk" 
              class="text-teal-600 font-medium hover:text-teal-800 hover:underline transition-colors duration-150"
              aria-label="Masuk ke akun"
            >
              Masuk di sini
            </NuxtLink>
          </p>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const fullname = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreeTerms = ref(false)

const handleRegister = () => {
  if (!fullname.value || !email.value || !password.value || !confirmPassword.value) {
    alert('Harap isi semua field')
    return
  }
  
  if (password.value.length < 8) {
    alert('Password harus minimal 8 karakter')
    return
  }

  if (password.value !== confirmPassword.value) {
    alert('Password dan konfirmasi password tidak cocok')
    return
  }

  if (!agreeTerms.value) {
    alert('Anda harus menyetujui syarat dan ketentuan')
    return
  }

  console.log('Registration attempt:', { 
    fullname: fullname.value, 
    email: email.value, 
    password: password.value 
  })
  // Add actual registration logic here
}
</script>

<style>
/* Reusing the same styles from login page for consistency */
.shadow-soft {
  box-shadow: 0 4px 20px -2px rgba(94, 234, 212, 0.15);
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

button, input, a {
  transition: 
    color 100ms ease,
    background-color 150ms ease,
    transform 150ms ease,
    box-shadow 150ms ease;
}

@media (max-width: 767px) {
  .shadow-soft {
    box-shadow: 0 2px 10px -1px rgba(94, 234, 212, 0.1);
  }
}

:focus-visible {
  outline: 2px solid rgba(6, 182, 212, 0.6);
  outline-offset: 2px;
}

@media print {
  .no-print {
    display: none;
  }
}
</style>