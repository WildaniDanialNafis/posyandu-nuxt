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
                  Edit Identitas Ibu
                </h1>
                <p class="text-sm text-gray-600 mt-1">Perbarui data identitas tambahan untuk ibu {{ ibuData?.nama || '' }}</p>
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

                <!-- Tombol Simpan -->
                <button
                    @click="submitForm"
                    :disabled="isSubmitting || formCompletion < 100"
                    class="px-4 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md disabled:opacity-70"
                >
                    <!-- Loading Spinner -->
                    <svg v-if="isSubmitting" class="animate-spin mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    
                    <!-- Icon Simpan -->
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

          <transition name="fade">
            <div v-if="successMessage" class="mb-6 p-4 bg-green-50 text-green-600 rounded-lg flex items-start border border-green-100">
              <svg class="flex-shrink-0 h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>{{ successMessage }}</div>
              <button @click="successMessage = ''" class="ml-auto text-green-400 hover:text-green-600">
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
              <div v-for="i in 6" :key="i" class="space-y-2">
                <div class="h-4 bg-gray-200 rounded w-1/4"></div>
                <div class="h-10 bg-gray-100 rounded-lg"></div>
              </div>
            </div>
          </div>

          <!-- Form Section -->
          <div v-else class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
            <form @submit.prevent="submitForm" class="p-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Pendidikan -->
                <div class="relative">
                  <label for="pendidikan" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Pendidikan Terakhir <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <select
                      id="pendidikan"
                      v-model="formData.pendidikan"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300 appearance-none"
                      required
                      @focus="activeField = 'pendidikan'"
                      @blur="activeField = ''"
                    >
                      <option value="" disabled selected>Pilih pendidikan</option>
                      <option value="Tidak Sekolah">Tidak Sekolah</option>
                      <option value="SD">SD</option>
                      <option value="SMP">SMP</option>
                      <option value="SMA/SMK">SMA/SMK</option>
                      <option value="D1-D3">D1-D3</option>
                      <option value="S1">S1</option>
                      <option value="S2">S2</option>
                      <option value="S3">S3</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'pendidikan'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                </div>

                <!-- Pekerjaan -->
                <div class="relative">
                  <label for="pekerjaan" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Pekerjaan <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <select
                      id="pekerjaan"
                      v-model="formData.pekerjaan"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300 appearance-none"
                      required
                      @focus="activeField = 'pekerjaan'"
                      @blur="activeField = ''"
                    >
                      <option value="" disabled selected>Pilih pekerjaan</option>
                      <option value="Tidak Bekerja">Tidak Bekerja</option>
                      <option value="Ibu Rumah Tangga">Ibu Rumah Tangga</option>
                      <option value="PNS">PNS</option>
                      <option value="TNI/Polri">TNI/Polri</option>
                      <option value="Karyawan Swasta">Karyawan Swasta</option>
                      <option value="Wiraswasta">Wiraswasta</option>
                      <option value="Petani">Petani</option>
                      <option value="Nelayan">Nelayan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'pekerjaan'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                </div>

                <!-- Agama -->
                <div class="relative">
                  <label for="agama" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Agama <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <select
                      id="agama"
                      v-model="formData.agama"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300 appearance-none"
                      required
                      @focus="activeField = 'agama'"
                      @blur="activeField = ''"
                    >
                      <option value="" disabled selected>Pilih agama</option>
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                      <option value="Konghucu">Konghucu</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'agama'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                </div>

                <!-- Golongan Darah -->
                <div class="relative">
                  <label for="golongan_darah" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Golongan Darah
                  </label>
                  <div class="relative">
                    <select
                      id="golongan_darah"
                      v-model="formData.golongan_darah"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300 appearance-none"
                      @focus="activeField = 'golongan_darah'"
                      @blur="activeField = ''"
                    >
                      <option value="" selected>Tidak Tahu</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="AB">AB</option>
                      <option value="O">O</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'golongan_darah'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                </div>

                <!-- Status Perkawinan -->
                <div class="relative">
                  <label for="status_perkawinan" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Status Perkawinan <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <select
                      id="status_perkawinan"
                      v-model="formData.status_perkawinan"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300 appearance-none"
                      required
                      @focus="activeField = 'status_perkawinan'"
                      @blur="activeField = ''"
                    >
                      <option value="" disabled selected>Pilih status</option>
                      <option value="Belum Kawin">Belum Kawin</option>
                      <option value="Kawin">Kawin</option>
                      <option value="Cerai Hidup">Cerai Hidup</option>
                      <option value="Cerai Mati">Cerai Mati</option>
                    </select>
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                    <div v-if="activeField === 'status_perkawinan'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                </div>

                <!-- Jumlah Anak -->
                <div class="relative">
                  <label for="jumlah_anak" class="block text-sm font-medium text-gray-700 mb-1.5">
                    Jumlah Anak <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <input
                      type="number"
                      id="jumlah_anak"
                      v-model.number="formData.jumlah_anak"
                      min="0"
                      max="20"
                      class="w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all hover:border-gray-300"
                      required
                      @focus="activeField = 'jumlah_anak'"
                      @blur="activeField = ''"
                    />
                    <div v-if="activeField === 'jumlah_anak'" class="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 animate-input-focus"></div>
                  </div>
                  <p class="mt-1 text-xs text-gray-500">Termasuk anak yang sedang dikandung</p>
                </div>
              </div>

              <!-- Metadata -->
              <div class="mt-6 pt-4 border-t border-gray-100">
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
                      <p>{{ ibuData?.id }}</p>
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
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface IbuIdentitas {
  pendidikan: string
  pekerjaan: string
  agama: string
  golongan_darah: string
  status_perkawinan: string
  jumlah_anak: number
  created_at?: string
  updated_at?: string
}

interface IbuData {
  id: number
  nama: string
  nik: string
  tanggal_lahir: string
  alamat: string
  no_hp: string
  identitas?: IbuIdentitas
}

const route = useRoute()
const router = useRouter()
const isSubmitting = ref(false)
const isLoading = ref(true)
const errorMessage = ref('')
const successMessage = ref('')
const activeField = ref('')
const ibuData = ref<IbuData | null>(null)

const formData = ref<IbuIdentitas>({
  pendidikan: '',
  pekerjaan: '',
  agama: '',
  golongan_darah: '',
  status_perkawinan: '',
  jumlah_anak: 0
})

// Format date time for display
const formatDateTime = (dateString?: string): string => {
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

// Fetch ibu data and identitas
const fetchData = async () => {
  try {
    const { $api } = useNuxtApp()
    const response = await $api.get(`/ibu/${route.params.id}`)
    ibuData.value = response.data
    
    if (response.data.identitas) {
      formData.value = {
        pendidikan: response.data.identitas.pendidikan || '',
        pekerjaan: response.data.identitas.pekerjaan || '',
        agama: response.data.identitas.agama || '',
        golongan_darah: response.data.identitas.golongan_darah || '',
        status_perkawinan: response.data.identitas.status_perkawinan || '',
        jumlah_anak: response.data.identitas.jumlah_anak || 0,
        created_at: response.data.identitas.created_at || undefined,
        updated_at: response.data.identitas.updated_at || undefined
      }
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal memuat data identitas ibu'
    console.error('Error fetching data:', error)
  } finally {
    isLoading.value = false
  }
}

// Calculate form completion
const formCompletion = computed(() => {
  const relevantFields = [
    formData.value.pendidikan,
    formData.value.pekerjaan,
    formData.value.agama,
    formData.value.golongan_darah,
    formData.value.status_perkawinan,
    formData.value.jumlah_anak,
  ]
  
  const totalFields = relevantFields.length
  const completedFields = relevantFields.filter(field => field !== null && field !== '').length
  
  return Math.round((completedFields / totalFields) * 100)
})

const completedFields = computed(() => {
  const relevantFields = [
    formData.value.pendidikan,
    formData.value.pekerjaan,
    formData.value.agama,
    formData.value.golongan_darah,
    formData.value.status_perkawinan,
    formData.value.jumlah_anak,
  ]
  
  return relevantFields.filter(field => field !== null && field !== '').length
})

const totalFields = 6

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''
  
  try {
    // Validate required fields
    if (!formData.value.pendidikan || !formData.value.pekerjaan || !formData.value.agama || 
        !formData.value.status_perkawinan || formData.value.jumlah_anak === null) {
      throw new Error('Semua field wajib diisi')
    }

    const { $api } = useNuxtApp()
    const response = await $api.put(`/ibu/${route.params.id}/identitas`, formData.value)
    
    successMessage.value = 'Data identitas ibu berhasil diperbarui!'
    formData.value.updated_at = response.data.updated_at
    
    // Scroll to success message
    setTimeout(() => {
      const successElement = document.querySelector('.bg-green-50')
      if (successElement) {
        successElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)

    setTimeout(() => {
      router.push(`/ibu/${route.params.id}/show`)
    }, 2000)
  } catch (error: any) {
    errorMessage.value = error.message || error.response?.data?.message || 'Terjadi kesalahan saat menyimpan perubahan. Silakan coba lagi.'
    console.error('Error updating identitas:', error)
    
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

// Fetch data when component is mounted
onMounted(() => {
  fetchData()
})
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