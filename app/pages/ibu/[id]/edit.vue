<template>
  <div>
    <NuxtLayout name="admin">
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <!-- Header Card -->
          <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 shadow-soft border border-gray-100 mb-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 class="text-2xl font-bold text-gray-800 flex items-center">
                  <svg class="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Data Ibu
                </h1>
                <p class="text-sm text-gray-600 mt-1">Perbarui informasi data ibu di bawah ini</p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 md:mt-0">
                <button 
                  @click="router.push('/ibu')"
                  class="px-4 py-2.5 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center text-sm font-medium border border-gray-200 shadow-xs hover:shadow-sm"
                >
                  <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Kembali ke Daftar
                </button>
                <button 
                  @click="router.push(`/ibu/${route.params.id}/show`)"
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
                  :disabled="isSubmitting"
                  class="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md disabled:opacity-70"
                >
                  <svg v-if="isSubmitting" class="animate-spin mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </div>

          <!-- Status Messages -->
          <transition name="fade">
            <div v-if="errorMessage" class="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-start border border-red-100">
              <svg class="flex-shrink-0 h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>{{ errorMessage }}</div>
              <button @click="errorMessage = ''" class="ml-auto text-red-400 hover:text-red-600">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </transition>

          <!-- Loading Progress Bar -->
          <div v-if="isSubmitting" class="mb-6">
            <div class="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div class="h-full bg-blue-500 rounded-full animate-pulse" style="width: 80%"></div>
            </div>
          </div>

          <!-- Loading Skeleton -->
          <div v-if="isLoading" class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 p-6 animate-pulse">
            <div class="space-y-6">
              <div v-for="i in 5" :key="i" class="space-y-2">
                <div class="h-4 bg-gray-200 rounded w-1/4"></div>
                <div class="h-10 bg-gray-100 rounded-lg"></div>
              </div>
            </div>
          </div>

          <!-- Form Edit -->
          <div v-else class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
            <form @submit.prevent="submitForm" class="p-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Nama -->
                <div class="relative">
                  <label for="nama" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Nama Lengkap <span class="text-red-500">*</span>
                    <span class="text-xs font-normal text-gray-400 ml-1">({{ formData.nama?.length }}/100)</span>
                  </label>
                  <div class="relative">
                    <input
                      type="text"
                      id="nama"
                      v-model="formData.nama"
                      maxlength="100"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300"
                      placeholder="Contoh: Siti Nurhaliza"
                      required
                      @focus="activeField = 'nama'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'nama'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">Nama lengkap sesuai identitas</p>
                </div>

                <!-- NIK -->
                <div class="relative">
                  <label for="nik" class="block text-sm font-medium text-gray-700 mb-1.5">
                    NIK <span class="text-red-500">*</span>
                    <span class="text-xs font-normal text-gray-400 ml-1">({{ formData.nik?.length }}/16)</span>
                  </label>
                  <div class="relative">
                    <input
                      type="text"
                      id="nik"
                      v-model="formData.nik"
                      @input="validateNIK"
                      maxlength="16"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300"
                      placeholder="16 digit angka"
                      required
                      @focus="activeField = 'nik'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'nik'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">Nomor Induk Kependudukan</p>
                </div>

                <!-- Tanggal Lahir -->
                <div class="relative">
                  <label for="tanggal_lahir" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Tanggal Lahir <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <input
                      type="date"
                      id="tanggal_lahir"
                      v-model="formData.tanggal_lahir"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300 appearance-none"
                      required
                      @focus="activeField = 'tanggal_lahir'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'tanggal_lahir'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                  <p v-if="formData.tanggal_lahir" class="mt-1 text-xs text-gray-500">
                    Usia: {{ calculateAge(formData.tanggal_lahir) }} tahun
                  </p>
                </div>

                <!-- No HP -->
                <div class="relative">
                  <label for="no_hp" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Nomor HP/WhatsApp <span class="text-red-500">*</span>
                    <span class="text-xs font-normal text-gray-400 ml-1">({{ formData.no_hp?.length }}/15)</span>
                  </label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span class="text-gray-500 sm:text-sm">+62</span>
                    </div>
                    <input
                      type="tel"
                      id="no_hp"
                      v-model="formData.no_hp"
                      @input="formatPhoneNumber"
                      maxlength="15"
                      class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300"
                      placeholder="81234567890"
                      required
                      @focus="activeField = 'no_hp'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'no_hp'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">Contoh: 81234567890 (tanpa +62)</p>
                </div>

                <!-- Alamat -->
                <div class="relative md:col-span-2">
                  <label for="alamat" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Alamat Lengkap <span class="text-red-500">*</span>
                    <span class="text-xs font-normal text-gray-400 ml-1">({{ formData.alamat?.length }}/255)</span>
                  </label>
                  <div class="relative">
                    <textarea
                      id="alamat"
                      v-model="formData.alamat"
                      maxlength="255"
                      rows="3"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300"
                      placeholder="Jl. Contoh No. 123, RT/RW, Kelurahan, Kecamatan, Kota"
                      required
                      @focus="activeField = 'alamat'"
                      @blur="activeField = ''"
                    ></textarea>
                    <div v-if="activeField === 'alamat'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">Alamat sesuai domisili saat ini</p>
                </div>

                <!-- Metadata -->
                <div class="md:col-span-2 pt-4 border-t border-gray-100">
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Dibuat Pada</p>
                        <p>{{ formatDateTime(formData.created_at) }}</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Diperbarui Pada</p>
                        <p>{{ formatDateTime(formData.updated_at) }}</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">ID Data</p>
                        <p>{{ formData.id }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <!-- Form Completion Progress -->
          <div class="mt-6 bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 p-4">
            <h3 class="text-sm font-medium text-gray-700 mb-2">Kelengkapan Formulir</h3>
            <div class="w-full bg-gray-100 rounded-full h-2.5">
              <div class="bg-blue-500 h-2.5 rounded-full" :style="{ width: `${formCompletion}%` }"></div>
            </div>
            <p class="mt-2 text-xs text-gray-500">
              {{ formCompletion }}% lengkap ({{ completedFields }} dari {{ totalFields }} field terisi)
              <span v-if="formCompletion < 100" class="text-red-500">* Semua field wajib diisi</span>
            </p>
          </div>
        </div>
      </div>

      <!-- Loading Overlay -->
      <div v-if="isSubmitting" class="fixed inset-0 z-50 bg-black bg-opacity-20 flex items-center justify-center">
        <div class="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
          <div class="flex items-center space-x-3">
            <svg class="animate-spin h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <div>
              <h3 class="text-lg font-medium text-gray-900">Menyimpan perubahan...</h3>
              <p class="text-sm text-gray-500">Harap tunggu sebentar</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Delete Confirmation Modal -->
      <transition name="modal">
        <div v-if="showDeleteConfirmation" class="fixed inset-0 z-50 overflow-y-auto">
          <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div class="fixed inset-0 transition-opacity" aria-hidden="true">
              <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div class="sm:flex sm:items-start">
                  <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                    <svg class="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                    <h3 class="text-lg leading-6 font-medium text-gray-900">Konfirmasi Penghapusan</h3>
                    <div class="mt-2">
                      <p class="text-sm text-gray-500">Apakah Anda yakin ingin menghapus data ibu ini? Semua data yang terkait akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  @click="deleteData"
                  type="button"
                  class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  <svg v-if="isDeleting" class="animate-spin mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Ya, Hapus
                </button>
                <button
                  @click="showDeleteConfirmation = false"
                  type="button"
                  class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Batalkan
                </button>
              </div>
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

interface Ibu {
  id: string | null
  nama: string | null
  nik: string | null
  tanggal_lahir: string | null
  alamat: string | null
  no_hp: string | null
  created_at: string | null
  updated_at: string | null
}

const router = useRouter()
const route = useRoute()
const isSubmitting = ref(false)
const isLoading = ref(true)
const isDeleting = ref(false)
const errorMessage = ref('')
const activeField = ref('')
const showDeleteConfirmation = ref(false)

const formData = ref<Ibu>({
  id: null,
  nama: null,
  nik: null,
  tanggal_lahir: null,
  alamat: null,
  no_hp: null,
  created_at: null,
  updated_at: null
})

// Calculate form completion
const formCompletion = computed(() => {
  const relevantFields = [
    formData.value.nama,
    formData.value.nik,
    formData.value.tanggal_lahir,
    formData.value.alamat,
    formData.value.no_hp
  ]
  
  const totalFields = relevantFields.length
  const completedFields = relevantFields.filter(field => field !== null && field !== '').length
  
  return Math.round((completedFields / totalFields) * 100)
})

const completedFields = computed(() => {
  const relevantFields = [
    formData.value.nama,
    formData.value.nik,
    formData.value.tanggal_lahir,
    formData.value.alamat,
    formData.value.no_hp
  ]
  
  return relevantFields.filter(field => field !== null && field !== '').length
})

const totalFields = 5

// Format date time for display
const formatDateTime = (dateString: string | null): string => {
  if (!dateString) return '-'
  try {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return new Date(dateString).toLocaleDateString('id-ID', options)
  } catch (e) {
    console.error('Error formatting date:', e)
    return '-'
  }
}

// Format phone number input
const formatPhoneNumber = () => {
  if (!formData.value.no_hp) return
  formData.value.no_hp = formData.value.no_hp.replace(/\D/g, '')
  if (formData.value.no_hp.length > 15) {
    formData.value.no_hp = formData.value.no_hp.substring(0, 15)
  }
}

// Validate NIK input
const validateNIK = () => {
  if (!formData.value.nik) return
  formData.value.nik = formData.value.nik.replace(/\D/g, '')
  if (formData.value.nik.length > 16) {
    formData.value.nik = formData.value.nik.substring(0, 16)
  }
}

// Calculate age from birth date
const calculateAge = (birthDate: string | null): number => {
  if (!birthDate) return 0
  
  try {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    
    return age
  } catch (e) {
    console.error('Error calculating age:', e)
    return 0
  }
}

// Fetch data on mount
onMounted(async () => {
  try {
    const { $api } = useNuxtApp()
    const response = await $api.get<Ibu>(`/ibu/${route.params.id}`)
    
    // Handle null values from API
    formData.value = {
      id: response.data.id ?? null,
      nama: response.data.nama ?? null,
      nik: response.data.nik ?? null,
      tanggal_lahir: response.data.tanggal_lahir ?? null,
      alamat: response.data.alamat ?? null,
      no_hp: response.data.no_hp ?? null,
      created_at: response.data.created_at ?? null,
      updated_at: response.data.updated_at ?? null
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal memuat data ibu'
    console.error('Error fetching ibu:', error)
  } finally {
    isLoading.value = false
  }
})

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = ''
  
  try {
    // Validate all required fields
    if (!formData.value.nama) throw new Error('Nama lengkap wajib diisi')
    if (!formData.value.nik) throw new Error('NIK wajib diisi')
    if (!formData.value.tanggal_lahir) throw new Error('Tanggal lahir wajib diisi')
    if (!formData.value.alamat) throw new Error('Alamat wajib diisi')
    if (!formData.value.no_hp) throw new Error('Nomor HP wajib diisi')

    const { $api } = useNuxtApp()
    
    // Prepare payload with null checks
    const payload = {
      nama: formData.value.nama || '',
      nik: formData.value.nik || '',
      tanggal_lahir: formData.value.tanggal_lahir || '',
      alamat: formData.value.alamat || '',
      no_hp: formData.value.no_hp || ''
    }

    await $api.put(`/ibu/${route.params.id}`, payload)
    
    // Redirect to show page after successful edit
    router.push(`/ibu/${route.params.id}/show`)
    
  } catch (error: any) {
    errorMessage.value = error.message || error.response?.data?.message || 'Terjadi kesalahan saat menyimpan perubahan. Silakan coba lagi.'
    console.error('Error updating ibu:', error)
    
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

const deleteData = async () => {
  isDeleting.value = true
  try {
    const { $api } = useNuxtApp()
    await $api.delete(`/ibu/${route.params.id}`)
    router.push('/ibu')
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal menghapus data ibu'
    console.error('Error deleting ibu:', error)
  } finally {
    isDeleting.value = false
    showDeleteConfirmation.value = false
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

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: translateY(20px);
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
</style>