<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-blue-50 p-4 sm:p-6">
    <!-- Card Container -->
    <div class="bg-white rounded-2xl shadow-soft w-full max-w-6xl flex flex-col md:flex-row overflow-hidden border-8 border-white border-opacity-20">
      <!-- Visual Section (Left) -->
      <div class="hidden md:flex md:w-2/5 bg-gradient-to-br from-teal-100 to-blue-100 items-center justify-center p-6 lg:p-10">
        <div class="text-center max-w-xs">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-40 w-40 mx-auto text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4m13-3l-3 3 3 3M7 17l3-3-3-3"/>
            <circle cx="12" cy="12" r="3" fill="currentColor"/>
          </svg>
          <h3 class="text-2xl font-semibold mt-6 text-gray-800 leading-snug">Pantau Tumbuh Kembang Si Kecil</h3>
          <p class="text-gray-600 mt-3 text-sm leading-relaxed">Dapatkan update perkembangan anak Anda setiap bulannya</p>
        </div>
      </div>

      <!-- Form Section (Right) -->
      <div class="w-full md:w-3/5 p-6 sm:p-8 md:p-10">
        <!-- Header -->
        <header class="text-center mb-6 sm:mb-8">
          <h1 class="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
            Selamat Datang Bunda!
          </h1>
          <p class="text-gray-600 mt-2 text-sm sm:text-base">Masuk untuk mengakses dashboard tumbuh kembang</p>
        </header>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-4 sm:space-y-5">
          <!-- Email Input -->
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
                :class="{'border-rose-400': errors.email}"
              >
            </div>
            <p v-if="errors.email" class="text-xs text-rose-500 mt-1">{{ errors.email[0] }}</p>
          </div>

          <!-- Password Input -->
          <div class="space-y-1">
            <div class="flex justify-between items-center">
              <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
              <a href="/lupa-password" class="text-xs text-teal-600 hover:text-teal-800 hover:underline transition-colors duration-150">Lupa password?</a>
            </div>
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
                autocomplete="current-password"
                class="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-teal-50 bg-opacity-50 rounded-lg focus:ring-2 focus:ring-teal-300 focus:bg-white text-gray-700 placeholder-teal-500 transition-all duration-150 border border-teal-400 focus:border-teal-300"
                :class="{'border-rose-400': errors.password}"
              >
            </div>
            <p v-if="errors.password" class="text-xs text-rose-500 mt-1">{{ errors.password[0] }}</p>
          </div>

          <!-- Remember Me -->
          <div class="flex items-center">
            <input
              id="remember"
              type="checkbox"
              v-model="remember"
              class="h-4 w-4 text-teal-500 focus:ring-teal-300 border-gray-300 rounded cursor-pointer"
            >
            <label for="remember" class="ml-2 block text-sm text-gray-700 cursor-pointer">
              Ingat saya
            </label>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-4 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium sm:font-semibold rounded-lg shadow-sm hover:shadow-md transform hover:scale-[1.01] active:scale-[0.99] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-offset-2 text-base disabled:opacity-70 disabled:cursor-not-allowed"
            aria-label="Masuk ke akun"
          >
            <span v-if="!loading" class="drop-shadow-sm">Masuk Sekarang</span>
            <span v-else class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Memproses...
            </span>
          </button>

          <!-- Error Message -->
          <div v-if="errorMessage" class="p-3 bg-rose-50 text-rose-600 rounded-lg text-sm text-center">
            {{ errorMessage }}
          </div>

          <!-- Social Login -->
          <div class="relative flex items-center py-3">
            <div class="flex-grow border-t border-gray-200"></div>
            <span class="flex-shrink mx-3 text-gray-400 text-xs sm:text-sm">atau masuk dengan</span>
            <div class="flex-grow border-t border-gray-200"></div>
          </div>
          
          <div class="grid grid-cols-2 gap-3">
            <button 
              type="button" 
              class="flex items-center justify-center py-2 px-3 sm:px-4 border border-gray-200 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors duration-150 text-xs sm:text-sm"
              aria-label="Masuk dengan Google"
            >
              <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
              </svg>
              Google
            </button>
            <button 
              type="button" 
              class="flex items-center justify-center py-2 px-3 sm:px-4 border border-gray-200 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors duration-150 text-xs sm:text-sm"
              aria-label="Masuk dengan Facebook"
            >
              <svg class="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 5.425 4.432 9.846 9.846 9.846V15.18H7.692v-3.692h4.154V9.846c0-3.692 2.308-5.538 5.538-5.538 1.538 0 2.846.115 3.23.154v3.692h-2.154c-1.077 0-1.385.538-1.385 1.385v2.308h3.692l-.462 3.692h-3.23v6.769C18.615 21.077 22 17.077 22 12z"/>
              </svg>
              Facebook
            </button>
          </div>
        </form>

        <!-- Footer -->
        <footer class="mt-6 sm:mt-8 pt-4 border-t border-gray-100 text-center">
          <p class="text-gray-600 text-xs sm:text-sm">
            Belum punya akun? 
            <NuxtLink 
              to="/daftar" 
              class="text-teal-600 font-medium hover:text-teal-800 hover:underline transition-colors duration-150"
              aria-label="Daftar akun baru"
            >
              Daftar Gratis
            </NuxtLink>
          </p>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const remember = ref(false)
const loading = ref(false)
const errors = ref({})
const errorMessage = ref('')

const handleLogin = async () => {
  loading.value = true
  errors.value = {}
  errorMessage.value = ''

  try {
    const { $api } = useNuxtApp()
    const response = await $api.post('/login', {
      email: email.value,
      password: password.value,
      remember: remember.value
    })

    const token = useCookie('token', {
      maxAge: remember.value ? 60 * 60 * 24 * 7 : undefined
    })
    token.value = response.data.token

    await router.push('/dashboard')
    
  } catch (error) {
    if (error.response?.status === 422) {
      errors.value = error.response.data.errors
    } else {
      errorMessage.value = error.response?.data?.message || 'Terjadi kesalahan saat login'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style>
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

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