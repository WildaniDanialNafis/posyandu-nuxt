<template>
  <div>
    <NuxtLayout name="admin">
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <!-- Header Card -->
          <div class="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-6 shadow-soft border border-gray-100 mb-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 class="text-2xl font-bold text-gray-800 flex items-center">
                  <svg class="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Detail Data Ibu
                </h1>
                <p class="text-sm text-gray-600 mt-1">Informasi lengkap data ibu</p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 md:mt-0">
                <button 
                  @click="router.push('/ibu')"
                  class="px-4 py-2.5 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center text-sm font-medium border border-gray-200 shadow-xs hover:shadow-sm"
                >
                  <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Kembali
                </button>
                <div class="flex gap-3">
       <button
  @click="router.push(ibu?.identitas ? `/ibu/${ibu.id}/identitas/edit` : `/ibu/${ibu?.id}/identitas/create`)"
  class="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md"
>
  <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
  {{ ibu?.identitas ? 'Edit Identitas' : 'Buat Identitas' }}
</button>
                  <button
                    @click="router.push(`/ibu/${ibu?.id}/edit`)"
                    class="px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:from-indigo-600 hover:to-purple-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md"
                  >
                    <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Data
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Loading Skeleton -->
          <div v-if="isLoading" class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 p-6 animate-pulse">
            <div class="space-y-6">
              <div v-for="i in 5" :key="i" class="space-y-2">
                <div class="h-4 bg-gray-200 rounded w-1/4"></div>
                <div class="h-6 bg-gray-100 rounded-lg w-3/4"></div>
              </div>
            </div>
          </div>

          <!-- Error Message -->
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

          <!-- Main Content -->
          <div v-if="!isLoading && ibu" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Profile Card -->
            <div class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
              <div class="p-6">
                <div class="flex flex-col items-center text-center mb-6">
                  <div class="relative mb-4">
                    <div class="w-24 h-24 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 flex items-center justify-center">
                      <svg class="w-12 h-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div v-if="ibu.tanggal_lahir" class="absolute -bottom-2 left-0 right-0 mx-auto w-16 bg-white px-2 py-1 rounded-full shadow-xs border border-gray-200 text-xs font-medium">
                      {{ calculateAge(ibu.tanggal_lahir) }} Tahun
                    </div>
                  </div>
                  <h2 class="text-xl font-bold text-gray-800">{{ ibu.nama }}</h2>
                  <p class="text-sm text-gray-500 mt-1">ID: {{ ibu.id }}</p>
                </div>

                <div class="space-y-4">
                  <div v-if="ibu.nik" class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">NIK</p>
                      <p class="text-sm text-gray-800 font-mono">{{ formatNIK(ibu.nik) }}</p>
                    </div>
                  </div>

                  <div v-if="ibu.tanggal_lahir" class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">Tanggal Lahir</p>
                      <p class="text-sm text-gray-800">{{ formatDate(ibu.tanggal_lahir) }}</p>
                    </div>
                  </div>

                  <div v-if="ibu.no_hp" class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">Nomor HP</p>
                      <p class="text-sm text-gray-800">
                        <a :href="`tel:+62${ibu.no_hp}`" class="hover:text-indigo-600 hover:underline">+62{{ ibu.no_hp }}</a>
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">Alamat</p>
                      <p class="text-sm text-gray-800 whitespace-pre-line">{{ ibu.alamat || '-' }}</p>
                    </div>
                  </div>

                  <!-- Identitas Section -->
                  <div v-if="ibu.identitas" class="pt-4 mt-4 border-t border-gray-100 space-y-4">
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Pendidikan Terakhir</p>
                        <p class="text-sm text-gray-800">{{ ibu.identitas.pendidikan || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Pekerjaan</p>
                        <p class="text-sm text-gray-800">{{ ibu.identitas.pekerjaan || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Agama</p>
                        <p class="text-sm text-gray-800">{{ ibu.identitas.agama || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Golongan Darah</p>
                        <p class="text-sm text-gray-800">{{ ibu.identitas.golongan_darah || 'Tidak diketahui' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Status Perkawinan</p>
                        <p class="text-sm text-gray-800">{{ ibu.identitas.status_perkawinan || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Jumlah Anak</p>
                        <p class="text-sm text-gray-800">{{ ibu.identitas.jumlah_anak || '0' }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Metadata and Activity -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Metadata Card -->
              <div class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
                <div class="p-6">
                  <h3 class="text-lg font-medium text-gray-800 mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Informasi Sistem
                  </h3>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Dibuat Pada</p>
                        <p>{{ formatDateTime(ibu.created_at) }}</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Diperbarui Pada</p>
                        <p>{{ formatDateTime(ibu.updated_at) }}</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">ID Data</p>
                        <p class="font-mono">{{ ibu.id }}</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Status Data</p>
                        <p class="text-green-600 font-medium">Aktif</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Recent Activity -->
              <div class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
                <div class="p-6">
                  <h3 class="text-lg font-medium text-gray-800 mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Aktivitas Terkini
                  </h3>
                  <div class="space-y-4">
                    <div v-for="(activity, index) in activities" :key="index" class="flex items-start">
                      <div class="flex-shrink-0 mr-3 mt-0.5">
                        <div :class="`h-8 w-8 rounded-full flex items-center justify-center ${activity.type === 'update' ? 'bg-indigo-100 text-indigo-600' : 'bg-green-100 text-green-600'}`">
                          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path v-if="activity.type === 'update'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4" />
                          </svg>
                        </div>
                      </div>
                      <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-gray-800">
                          {{ activity.message }}
                        </p>
                        <p class="text-xs text-gray-500 mt-1">
                          {{ formatDateTime(activity.timestamp) }} oleh {{ activity.user }}
                        </p>
                      </div>
                    </div>

                    <div v-if="activities.length === 0" class="text-center py-4">
                      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p class="mt-2 text-sm text-gray-500">Belum ada aktivitas yang tercatat</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

interface IbuIdentitas {
  pendidikan: string
  pekerjaan: string
  agama: string
  golongan_darah: string
  status_perkawinan: string
  jumlah_anak: number
  updated_at?: string
}

interface Ibu {
  id: string
  nama: string
  nik: string
  tanggal_lahir: string
  alamat: string
  no_hp: string
  created_at: string
  updated_at: string
  identitas?: IbuIdentitas
}

interface Activity {
  type: 'create' | 'update'
  message: string
  timestamp: string
  user: string
}

const router = useRouter()
const route = useRoute()
const isLoading = ref(true)
const errorMessage = ref('')
const ibu = ref<Ibu | null>(null)
const activities = ref<Activity[]>([])

// Format date for display
const formatDate = (dateString: string) => {
  if (!dateString) return '-'
  const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('id-ID', options)
}

// Format date time for display
const formatDateTime = (dateString: string) => {
  if (!dateString) return '-'
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }
  return new Date(dateString).toLocaleDateString('id-ID', options)
}

// Format NIK with spaces for better readability
const formatNIK = (nik: string) => {
  if (!nik) return '-'
  return nik.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4')
}

// Calculate age from birth date
const calculateAge = (birthDate: string) => {
  if (!birthDate) return 0
  
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

// Fetch data on mount
onMounted(async () => {
  try {
    const { $api } = useNuxtApp()
    const response = await $api.get(`/ibu/${route.params.id}`)
    ibu.value = response.data
    
    // Check if ibu.value exists before accessing its properties
    if (!ibu.value) {
      throw new Error('Data ibu tidak ditemukan')
    }

    // Simulate fetching activities (replace with actual API call)
    activities.value = [
      {
        type: 'create',
        message: 'Data ibu dibuat',
        timestamp: ibu.value.created_at,
        user: 'Admin Sistem'
      },
      {
        type: 'update',
        message: 'Memperbarui nomor telepon',
        timestamp: ibu.value.updated_at,
        user: 'Petugas Kesehatan'
      }
    ]

    // Add identitas update activity if exists
    if (ibu.value.identitas?.updated_at) {
      activities.value.push({
        type: 'update',
        message: 'Memperbarui data identitas',
        timestamp: ibu.value.identitas.updated_at,
        user: 'Petugas Kesehatan'
      })
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal memuat data ibu'
    console.error('Error fetching ibu:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<style scoped>
.shadow-soft {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.shadow-xs {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>