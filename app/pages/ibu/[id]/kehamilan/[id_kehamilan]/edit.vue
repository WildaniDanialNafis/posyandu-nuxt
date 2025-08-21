<template>
  <div>
    <NuxtLayout name="admin">
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <!-- Header Card -->
          <div class="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-6 shadow-soft border border-gray-100 mb-6 transition-all duration-300 hover:shadow-md">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 class="text-2xl font-bold text-gray-800 flex items-center">
                  <svg class="w-6 h-6 mr-2 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Data Kehamilan
                </h1>
                <p class="text-sm text-gray-600 mt-1">Perbarui data kehamilan untuk ibu</p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 md:mt-0">
                <button 
                  @click="router.push(`/ibu/${route.params.id}/kehamilan`)"
                  class="px-4 py-2.5 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center text-sm font-medium border border-gray-200 shadow-xs hover:shadow-sm active:scale-95"
                >
                  <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Kembali ke Data Kehamilan
                </button>

               <button 
                  @click="router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/show`)"
                  class="px-4 py-2.5 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center text-sm font-medium border border-gray-200 shadow-xs hover:shadow-sm"
                >
                  <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Lihat Data
                </button>

                <button
                  @click="submitForm"
                  :disabled="isSubmitting || formCompletion < 100"
                  class="px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:from-pink-600 hover:to-rose-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md disabled:opacity-70 active:scale-95"
                >
                  <span class="flex items-center">
                    <svg v-if="isSubmitting" class="animate-spin mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <svg v-else class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    Perbarui Data Kehamilan
                  </span>
                </button>
              </div>
            </div>
          </div>

          <!-- Status Messages -->
          <transition
            enter-active-class="transition-opacity duration-300 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-200 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div v-if="errorMessage" class="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-start border border-red-100">
              <svg class="flex-shrink-0 h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="flex-1">{{ errorMessage }}</div>
              <button @click="errorMessage = ''" class="ml-2 text-red-400 hover:text-red-600 transition-colors">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </transition>

          <transition
            enter-active-class="transition-opacity duration-300 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-200 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div v-if="successMessage" class="mb-6 p-4 bg-green-50 text-green-600 rounded-lg flex items-start border border-green-100">
              <svg class="flex-shrink-0 h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="flex-1">{{ successMessage }}</div>
              <button @click="successMessage = ''" class="ml-2 text-green-400 hover:text-green-600 transition-colors">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </transition>

          <!-- Loading Progress Bar -->
          <div v-if="isSubmitting" class="mb-6 overflow-hidden rounded-full">
            <div class="h-1.5 w-full bg-gray-100 relative">
              <div class="h-full bg-pink-500 rounded-full absolute top-0 left-0 animate-loading-bar"></div>
            </div>
          </div>

          <!-- Form Section -->
          <div class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-md">
            <form @submit.prevent="submitForm" class="p-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Hamil Anak Ke -->
                <div class="relative group">
                  <label for="hamil_anak_ke" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Hamil Anak Ke-<span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <input
                      type="number"
                      id="hamil_anak_ke"
                      v-model.number="formData.hamil_anak_ke"
                      min="1"
                      max="20"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      required
                      @focus="activeField = 'hamil_anak_ke'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'hamil_anak_ke'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.hamil_anak_ke" class="mt-1 text-xs text-red-500">{{ errors.hamil_anak_ke[0] }}</p>
                </div>

                <!-- Jarak Kehamilan -->
                <div class="relative group">
                  <label for="jarak_kehamilan_bulan" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Jarak dengan Kehamilan Sebelumnya (bulan)
                  </label>
                  <div class="relative">
                    <input
                      type="number"
                      id="jarak_kehamilan_bulan"
                      v-model.number="formData.jarak_kehamilan_bulan"
                      min="0"
                      max="240"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      @focus="activeField = 'jarak_kehamilan_bulan'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'jarak_kehamilan_bulan'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">Kosongkan jika ini kehamilan pertama</p>
                  <p v-if="errors.jarak_kehamilan_bulan" class="mt-1 text-xs text-red-500">{{ errors.jarak_kehamilan_bulan[0] }}</p>
                </div>

                <!-- Berat Badan -->
                <div class="relative group">
                  <label for="berat_badan" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Berat Badan (kg) <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span class="text-gray-500 sm:text-sm">kg</span>
                    </div>
                    <input
                      type="number"
                      id="berat_badan"
                      v-model.number="formData.berat_badan"
                      min="30"
                      max="200"
                      step="0.1"
                      class="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      required
                      @focus="activeField = 'berat_badan'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'berat_badan'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.berat_badan" class="mt-1 text-xs text-red-500">{{ errors.berat_badan[0] }}</p>
                </div>

                <!-- Tinggi Badan -->
                <div class="relative group">
                  <label for="tinggi_badan" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Tinggi Badan (cm) <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span class="text-gray-500 sm:text-sm">cm</span>
                    </div>
                    <input
                      type="number"
                      id="tinggi_badan"
                      v-model.number="formData.tinggi_badan"
                      min="120"
                      max="220"
                      step="0.1"
                      class="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      required
                      @focus="activeField = 'tinggi_badan'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'tinggi_badan'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.tinggi_badan" class="mt-1 text-xs text-red-500">{{ errors.tinggi_badan[0] }}</p>
                </div>

                <!-- Status Gizi -->
                <div class="relative group">
                  <label for="status_gizi" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Status Gizi <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <select
                      id="status_gizi"
                      v-model="formData.status_gizi"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 appearance-none group-hover:shadow-sm"
                      required
                      @focus="activeField = 'status_gizi'"
                      @blur="activeField = ''"
                    >
                      <option value="" disabled>Pilih status gizi</option>
                      <option value="Normal">Normal</option>
                      <option value="Kurus">Kurus</option>
                      <option value="Obesitas">Obesitas</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'status_gizi'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.status_gizi" class="mt-1 text-xs text-red-500">{{ errors.status_gizi[0] }}</p>
                </div>

                <!-- Resiko Tinggi -->
                <div class="relative group p-4 border border-gray-200 rounded-lg shadow-xs hover:shadow-sm transition-all">
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Kehamilan Risiko Tinggi
                  </label>
                  <div class="flex items-center space-x-4">
                    <label class="inline-flex items-center">
                      <input
                        type="radio"
                        v-model="formData.resiko_tinggi"
                        :value="true"
                        class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300"
                      >
                      <span class="ml-2 text-sm text-gray-700">Ya</span>
                    </label>
                    <label class="inline-flex items-center">
                      <input
                        type="radio"
                        v-model="formData.resiko_tinggi"
                        :value="false"
                        class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300"
                      >
                      <span class="ml-2 text-sm text-gray-700">Tidak</span>
                    </label>
                  </div>
                  <p v-if="errors.resiko_tinggi" class="mt-1 text-xs text-red-500">{{ errors.resiko_tinggi[0] }}</p>
                </div>

                <!-- Usia Kehamilan -->
                <div class="relative group">
                  <label for="usia_kehamilan_saat_pertama_periksa" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Usia Kehamilan Saat Pertama Periksa (minggu)
                  </label>
                  <div class="relative">
                    <input
                      type="number"
                      id="usia_kehamilan_saat_pertama_periksa"
                      v-model.number="formData.usia_kehamilan_saat_pertama_periksa"
                      min="1"
                      max="42"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      @focus="activeField = 'usia_kehamilan_saat_pertama_periksa'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'usia_kehamilan_saat_pertama_periksa'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.usia_kehamilan_saat_pertama_periksa" class="mt-1 text-xs text-red-500">{{ errors.usia_kehamilan_saat_pertama_periksa[0] }}</p>
                </div>

                <!-- Tanggal Periksa Pertama -->
                <div class="relative group">
                  <label for="tanggal_periksa_pertama" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Tanggal Periksa Pertama
                  </label>
                  <div class="relative">
                    <input
                      type="date"
                      id="tanggal_periksa_pertama"
                      v-model="formData.tanggal_periksa_pertama"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      @focus="activeField = 'tanggal_periksa_pertama'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'tanggal_periksa_pertama'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.tanggal_periksa_pertama" class="mt-1 text-xs text-red-500">{{ errors.tanggal_periksa_pertama[0] }}</p>
                </div>

                <!-- Tempat Periksa Pertama -->
                <div class="relative group">
                  <label for="tempat_periksa_pertama" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Tempat Periksa Pertama
                  </label>
                  <div class="relative">
                    <select
                      id="tempat_periksa_pertama"
                      v-model="formData.tempat_periksa_pertama"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 appearance-none group-hover:shadow-sm"
                      @focus="activeField = 'tempat_periksa_pertama'"
                      @blur="activeField = ''"
                    >
                      <option value="">Pilih tempat periksa</option>
                      <option value="Puskesmas">Puskesmas</option>
                      <option value="Posyandu">Posyandu</option>
                      <option value="RS">Rumah Sakit</option>
                      <option value="Bidan">Bidan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'tempat_periksa_pertama'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.tempat_periksa_pertama" class="mt-1 text-xs text-red-500">{{ errors.tempat_periksa_pertama[0] }}</p>
                </div>

                <!-- Dirujuk Awal -->
                <div class="relative group p-4 border border-gray-200 rounded-lg shadow-xs hover:shadow-sm transition-all">
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Dirujuk pada Pemeriksaan Awal
                  </label>
                  <div class="flex items-center space-x-4">
                    <label class="inline-flex items-center">
                      <input
                        type="radio"
                        v-model="formData.dirujuk_awal"
                        :value="true"
                        class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300"
                      >
                      <span class="ml-2 text-sm text-gray-700">Ya</span>
                    </label>
                    <label class="inline-flex items-center">
                      <input
                        type="radio"
                        v-model="formData.dirujuk_awal"
                        :value="false"
                        class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300"
                      >
                      <span class="ml-2 text-sm text-gray-700">Tidak</span>
                    </label>
                  </div>
                  <p v-if="errors.dirujuk_awal" class="mt-1 text-xs text-red-500">{{ errors.dirujuk_awal[0] }}</p>
                </div>

                <!-- Riwayat Penyakit -->
                <div class="relative group md:col-span-2">
                  <label for="riwayat_penyakit" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Riwayat Penyakit (jika ada)
                  </label>
                  <div class="relative">
                    <textarea
                      id="riwayat_penyakit"
                      v-model="formData.riwayat_penyakit"
                      rows="3"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent sm:text-sm transition-all hover:border-gray-300 group-hover:shadow-sm"
                      placeholder="Misal: Hipertensi, Diabetes, dll"
                      @focus="activeField = 'riwayat_penyakit'"
                      @blur="activeField = ''"
                    ></textarea>
                    <div v-if="activeField === 'riwayat_penyakit'" class="absolute inset-x-0 bottom-0 h-0.5 bg-pink-500 animate-input-focus"></div>
                  </div>
                  <p v-if="errors.riwayat_penyakit" class="mt-1 text-xs text-red-500">{{ errors.riwayat_penyakit[0] }}</p>
                </div>
              </div>
            </form>
          </div>

          <!-- Form Completion Progress -->
          <div class="mt-6 bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 p-4 transition-all duration-300 hover:shadow-md">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-sm font-medium text-gray-700">Kelengkapan Formulir</h3>
              <span class="text-xs font-medium" :class="formCompletion === 100 ? 'text-green-600' : 'text-pink-600'">
                {{ formCompletion }}%
              </span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div 
                class="h-full h-2.5 rounded-full transition-all duration-500 ease-out" 
                :class="formCompletion === 100 ? 'bg-green-500' : 'bg-pink-500'"
                :style="{ width: `${formCompletion}%` }"
              ></div>
            </div>
            <p class="mt-2 text-xs text-gray-500">
              {{ completedFields }} dari {{ totalFields }} field wajib terisi
              <span v-if="formCompletion < 100" class="text-red-500">* Semua field wajib diisi</span>
            </p>
          </div>
        </div>
      </div>

      <!-- Loading Overlay -->
      <transition
        enter-active-class="transition-opacity duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div v-if="isSubmitting" class="fixed inset-0 z-50 bg-black bg-opacity-20 flex items-center justify-center">
          <div class="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full transform transition-all duration-300 scale-95 hover:scale-100">
            <div class="flex items-center space-x-3">
              <svg class="animate-spin h-8 w-8 text-pink-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <div>
                <h3 class="text-lg font-medium text-gray-900">Memperbarui data kehamilan...</h3>
                <p class="text-sm text-gray-500">Harap tunggu sebentar</p>
              </div>
            </div>
            <div class="mt-4 w-full bg-gray-200 rounded-full h-1.5">
              <div class="bg-pink-500 h-1.5 rounded-full animate-pulse" style="width: 70%"></div>
            </div>
          </div>
        </div>
      </transition>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

interface KehamilanData {
  hamil_anak_ke: number
  jarak_kehamilan_bulan: number | null
  berat_badan: number | null
  tinggi_badan: number | null
  status_gizi: string
  resiko_tinggi: boolean
  usia_kehamilan_saat_pertama_periksa: number | null
  tanggal_periksa_pertama: string | null | undefined
  tempat_periksa_pertama: string | null
  dirujuk_awal: boolean
  riwayat_penyakit: string | null
}

const route = useRoute()
const router = useRouter()
const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const activeField = ref('')
const errors = ref<Record<string, string[]>>({})

const formData = ref<KehamilanData>({
  hamil_anak_ke: 1,
  jarak_kehamilan_bulan: null,
  berat_badan: null,
  tinggi_badan: null,
  status_gizi: '',
  resiko_tinggi: false,
  usia_kehamilan_saat_pertama_periksa: null,
  tanggal_periksa_pertama: null,
  tempat_periksa_pertama: null,
  dirujuk_awal: false,
  riwayat_penyakit: null
})

// Fetch existing data when component mounts
onMounted(async () => {
  try {
    const { $api } = useNuxtApp()
    const response = await $api.get(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}`)
    
    // Format data to match our form structure
    formData.value = {
      hamil_anak_ke: response.data.hamil_anak_ke,
      jarak_kehamilan_bulan: response.data.jarak_kehamilan_bulan,
      berat_badan: response.data.berat_badan,
      tinggi_badan: response.data.tinggi_badan,
      status_gizi: response.data.status_gizi,
      resiko_tinggi: Boolean(response.data.resiko_tinggi),
      usia_kehamilan_saat_pertama_periksa: response.data.usia_kehamilan_saat_pertama_periksa,
      tanggal_periksa_pertama: response.data.tanggal_periksa_pertama ? formatDateForInput(response.data.tanggal_periksa_pertama) : null,
      tempat_periksa_pertama: response.data.tempat_periksa_pertama,
      dirujuk_awal: Boolean(response.data.dirujuk_awal),
      riwayat_penyakit: response.data.riwayat_penyakit
    }
  } catch (error) {
    errorMessage.value = 'Gagal memuat data kehamilan. Silakan coba lagi.'
    console.error('Error fetching kehamilan data:', error)
  }
})

// Helper function to format date for input field
const formatDateForInput = (dateString: string) => {
  const date = new Date(dateString)
  return date.toISOString().split('T')[0]
}

// Calculate form completion
const formCompletion = computed(() => {
  const requiredFields = [
    formData.value.hamil_anak_ke,
    formData.value.berat_badan,
    formData.value.tinggi_badan,
    formData.value.status_gizi
  ]
  
  const totalRequiredFields = requiredFields.length
  const completedRequiredFields = requiredFields.filter(field => {
    if (typeof field === 'number') return field !== null
    return field !== null && field !== ''
  }).length
  
  return Math.round((completedRequiredFields / totalRequiredFields) * 100)
})

const completedFields = computed(() => {
  const requiredFields = [
    formData.value.hamil_anak_ke,
    formData.value.berat_badan,
    formData.value.tinggi_badan,
    formData.value.status_gizi
  ]
  
  return requiredFields.filter(field => {
    if (typeof field === 'number') return field !== null
    return field !== null && field !== ''
  }).length
})

const totalFields = 4 // Jumlah field yang wajib diisi

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''
  errors.value = {}
  
  try {
    // Validate required fields
    if (!formData.value.hamil_anak_ke || !formData.value.berat_badan || 
        !formData.value.tinggi_badan || !formData.value.status_gizi) {
      throw new Error('Semua field wajib diisi')
    }

    const payload = {
      ...formData.value,
      // Pastikan backend menerima boolean untuk field ini
      dirujuk_awal: formData.value.dirujuk_awal,
      resiko_tinggi: formData.value.resiko_tinggi
    }

    const { $api } = useNuxtApp()
    await $api.put(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}`, payload)
    
    successMessage.value = 'Data kehamilan berhasil diperbarui!'
    
    // Scroll to success message
    setTimeout(() => {
      const successElement = document.querySelector('.bg-green-50')
      if (successElement) {
        successElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
    
    // Redirect after success
    setTimeout(() => {
      router.push(`/ibu/${route.params.id}/show`)
    }, 2000)
  } catch (error: any) {
    if (error.response?.data?.errors) {
      errors.value = error.response.data.errors
      errorMessage.value = 'Terdapat kesalahan pada inputan. Silakan periksa kembali.'
    } else {
      errorMessage.value = error.message || 'Terjadi kesalahan saat menyimpan data. Silakan coba lagi.'
    }
    
    console.error('Error updating kehamilan:', error)
    
    // Scroll to error message
    setTimeout(() => {
      const errorElement = document.querySelector('.bg-red-50')
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes loading-bar {
  0% {
    width: 0%;
    left: 0;
    right: auto;
  }
  50% {
    width: 100%;
    left: 0;
    right: auto;
  }
  51% {
    width: 100%;
    left: auto;
    right: 0;
  }
  100% {
    width: 0%;
    left: auto;
    right: 0;
  }
}

.animate-loading-bar {
  animation: loading-bar 2s ease-in-out infinite;
}

@keyframes input-focus {
  0% {
    transform: scaleX(0);
    opacity: 0;
  }
  100% {
    transform: scaleX(1);
    opacity: 1;
  }
}

.animate-input-focus {
  animation: input-focus 0.3s ease-out forwards;
}

.shadow-soft {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.shadow-xs {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
}

.group:hover .group-hover\:shadow-sm {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Transition for all interactive elements */
button, input, select, textarea, .transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

/* Focus styles */
input:focus, select:focus, textarea:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
  --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
  --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
  box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
  --tw-ring-color: rgba(236, 72, 153, 0.5);
  --tw-ring-opacity: 1;
}
</style>