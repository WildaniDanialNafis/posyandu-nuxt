<template>
  <div>
    <NuxtLayout name="admin">
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20 mb-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 class="text-xl font-bold text-gray-900">Data Persalinan</h1>
                <p class="text-sm text-gray-500 mt-1">
                  <template v-if="!initialLoad">Memuat data...</template>
                  <template v-else>Total: {{ filteredData.length }} data</template>
                </p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 md:mt-0">
                <button 
                  @click="fetchPersalinanData"
                  class="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors flex items-center justify-center text-sm font-medium"
                  :disabled="loading"
                >
                  <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ loading ? 'Memuat...' : 'Refresh' }}
                </button>
                <button
                  @click="router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/create`)"
                  class="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:shadow-md transition-all flex items-center justify-center text-sm font-medium"
                >
                  <svg class="-ml-1 mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Tambah Persalinan
                </button>
              </div>
            </div>
          </div>

          <div class="mb-6 bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div v-if="!initialLoad" class="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
              <div v-else class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Cari nama ibu/NIK..."
                  class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-teal-500 focus:border-teal-500"
                  @input="handleSearch"
                  :disabled="loading"
                >
              </div>
              
              <div v-if="!initialLoad" class="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
              <select
                v-else
                v-model="sortField"
                @change="handleSort"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                :disabled="loading"
              >
                <option value="kehamilan.ibu.nama">Urutkan berdasarkan Nama Ibu</option>
                <option value="tanggal_bersalin">Urutkan berdasarkan Tanggal Bersalin</option>
                <option value="anak_ke">Urutkan berdasarkan Anak Ke-</option>
                <option value="cara_persalinan">Urutkan berdasarkan Cara Persalinan</option>
              </select>
              
              <div v-if="!initialLoad" class="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
              <select
                v-else
                v-model="itemsPerPage"
                @change="currentPage = 1"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                :disabled="loading"
              >
                <option value="10">10 item per halaman</option>
                <option value="25">25 item per halaman</option>
                <option value="50">50 item per halaman</option>
                <option value="100">100 item per halaman</option>
              </select>
            </div>
          </div>

          <div v-if="errorMessage" class="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-start">
            <svg class="h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>{{ errorMessage }}</div>
          </div>

          <div v-if="!initialLoad" class="bg-white rounded-2xl shadow-soft border-8 border-white border-opacity-20 overflow-hidden">
            <div class="p-6 space-y-4">
              <div class="grid grid-cols-9 gap-4">
                <div v-for="i in 9" :key="i" class="h-6 bg-gray-100 rounded animate-pulse"></div>
              </div>
              
              <div v-for="i in 5" :key="'row-'+i" class="grid grid-cols-9 gap-4 pt-4">
                <div class="flex items-center space-x-3">
                  <div class="h-10 w-10 bg-gray-100 rounded-full animate-pulse"></div>
                  <div class="space-y-2">
                    <div class="h-4 w-32 bg-gray-100 rounded animate-pulse"></div>
                    <div class="h-3 w-20 bg-gray-100 rounded animate-pulse"></div>
                  </div>
                </div>
                <div v-for="j in 8" :key="'cell-'+i+'-'+j" class="h-6 bg-gray-100 rounded animate-pulse"></div>
              </div>
              
              <div class="flex justify-between items-center pt-4">
                <div class="h-4 w-32 bg-gray-100 rounded animate-pulse"></div>
                <div class="flex space-x-1">
                  <div v-for="i in 5" :key="'page-'+i" class="h-8 w-8 bg-gray-100 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="filteredData.length === 0" class="bg-white rounded-2xl shadow-soft border-8 border-white border-opacity-20 overflow-hidden text-center py-12">
            <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 class="mt-2 text-lg font-medium text-gray-900">Tidak ada data persalinan ditemukan</h3>
            <p class="mt-1 text-sm text-gray-500">Coba ubah kriteria pencarian atau tambahkan data persalinan baru.</p>
            <div class="mt-6">
              <button
                @click="resetFilters"
                class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 mr-3"
              >
                Reset Filter
              </button>
              <button
                @click="router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/create`)"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-teal-500 to-blue-500 hover:shadow-md transition-all"
              >
                <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Tambah Persalinan Baru
              </button>
            </div>
          </div>

          <div v-else class="bg-white rounded-2xl shadow-soft border-8 border-white border-opacity-20 overflow-hidden">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ibu</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anak Ke-</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal Bersalin</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tempat Bersalin</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cara Persalinan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Berat/Tinggi Bayi</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jenis Kelamin</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kondisi</th>
                    <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="persalinan in paginatedData" :key="persalinan.id" class="hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="flex items-center">
                        <div class="flex-shrink-0 h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-medium">
                          {{ getInitial(persalinan.kehamilan?.ibu?.nama) }}
                        </div>
                        <div class="ml-4">
                          <div class="text-sm font-medium text-gray-900">{{ persalinan.kehamilan?.ibu?.nama || '-' }}</div>
                          <div class="text-xs text-gray-500">NIK: {{ formatNik(persalinan.kehamilan?.ibu?.nik) }}</div>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ persalinan.anak_ke || '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ formatDate(persalinan.tanggal_bersalin) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ persalinan.tempat_bersalin || '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ persalinan.cara_persalinan || '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span v-if="persalinan.berat_badan">{{ persalinan.berat_badan }} kg</span>
                      <span v-else>-</span>
                      <span class="mx-1">/</span>
                      <span v-if="persalinan.tinggi_badan">{{ persalinan.tinggi_badan }} cm</span>
                      <span v-else>-</span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span v-if="persalinan.jenis_kelamin_bayi === 'L'">Laki-laki</span>
                      <span v-else-if="persalinan.jenis_kelamin_bayi === 'P'">Perempuan</span>
                      <span v-else>-</span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getKondisiClass(persalinan.kondisi_bayi)" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ persalinan.kondisi_bayi || 'Normal' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                      <div class="flex justify-end space-x-2">
                        <NuxtLink
                          :to="`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${persalinan.id}/balita`"
                          class="px-3 py-1 text-xs font-medium rounded-lg flex items-center transition-colors bg-green-100 text-green-700 hover:bg-green-200"
                          title="Pergi ke Balita"
                        >
                          Pergi ke Balita
                        </NuxtLink>
                        <button 
                          @click="viewDetail(persalinan.id)"
                          class="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-50"
                          title="Detail"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button 
                          @click="editPersalinan(persalinan.id)"
                          class="text-teal-600 hover:text-teal-900 p-1 rounded-full hover:bg-teal-50"
                          title="Edit"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          @click="openDeleteModal(persalinan)"
                          class="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-50"
                          title="Hapus"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div v-if="filteredData.length > 0" class="bg-white px-6 py-4 flex items-center justify-between border-t border-gray-200">
              <div class="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div class="mb-2 sm:mb-0">
                  <p class="text-sm text-gray-700">
                    Menampilkan <span class="font-medium">{{ startItem }}</span> - <span class="font-medium">{{ endItem }}</span> dari <span class="font-medium">{{ filteredData.length }}</span> data
                  </p>
                </div>
                <div>
                  <nav class="relative z-0 inline-flex rounded-lg shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                      @click="prevPage"
                      :disabled="currentPage === 1"
                      class="relative inline-flex items-center px-2 py-2 rounded-l-lg border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span class="sr-only">Previous</span>
                      <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                    <button
                      v-for="page in visiblePages"
                      :key="page"
                      @click="goToPage(page)"
                      :class="{ 'bg-teal-50 border-teal-500 text-teal-600 z-10': currentPage === page }"
                      class="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium"
                    >
                      {{ page }}
                    </button>
                    <button
                      @click="nextPage"
                      :disabled="currentPage * itemsPerPage >= filteredData.length"
                      class="relative inline-flex items-center px-2 py-2 rounded-r-lg border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span class="sr-only">Next</span>
                      <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TransitionRoot appear :show="isDeleteModalOpen" as="template">
        <Dialog as="div" class="relative z-50" @close="closeDeleteModal">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0"
            enter-to="opacity-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100"
            leave-to="opacity-0"
          >
            <div class="fixed inset-0 bg-black bg-opacity-50" />
          </TransitionChild>

          <div class="fixed inset-0 overflow-y-auto">
            <div class="flex min-h-full items-center justify-center p-4 text-center">
              <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0 scale-95"
                enter-to="opacity-100 scale-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100 scale-100"
                leave-to="opacity-0 scale-95"
              >
                <DialogPanel
                  class="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
                >
                  <DialogTitle
                    as="h3"
                    class="text-lg font-medium leading-6 text-gray-900 flex items-center"
                  >
                    <svg class="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    Konfirmasi Hapus Data
                  </DialogTitle>
                  <div class="mt-4">
                    <p class="text-sm text-gray-500">
                      Apakah Anda yakin ingin menghapus data persalinan untuk ibu <span class="font-semibold">{{ persalinanToDelete?.kehamilan?.ibu?.nama }}</span>?
                      <span v-if="persalinanToDelete?.anak_ke" class="block mt-1">Anak ke: {{ persalinanToDelete.anak_ke }}</span>
                      <span v-if="persalinanToDelete?.tanggal_bersalin" class="block mt-1">Tanggal: {{ formatDate(persalinanToDelete.tanggal_bersalin) }}</span>
                    </p>
                  </div>

                  <div class="mt-6 flex justify-end space-x-3">
                    <button
                      type="button"
                      class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-500"
                      @click="closeDeleteModal"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      class="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500"
                      @click="deletePersalinan"
                      :disabled="isDeleting"
                    >
                      <span v-if="isDeleting" class="flex items-center">
                        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Menghapus...
                      </span>
                      <span v-else>
                        Ya, Hapus
                      </span>
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </TransitionRoot>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/vue'

interface Ibu {
  id: number
  nama: string
  nik: string
  tanggal_lahir: string
  alamat: string
  no_hp: string
}

interface Kehamilan {
  id: number
  ibu_id: number
  ibu?: Ibu
  hamil_anak_ke: number | null
}

interface Persalinan {
  id: number
  kehamilan_id: number
  kehamilan?: Kehamilan
  tanggal_bersalin: string | null
  tempat_bersalin: string | null
  anak_ke: number | null
  cara_persalinan: string | null
  berat_badan: number | null
  tinggi_badan: number | null
  usia_kehamilan: number | null
  kondisi_ibu: string | null
  kondisi_bayi: string | null
  jenis_kelamin_bayi: string | null
  asfiksia: boolean | null
  penolong_persalinan: string | null
  komplikasi: string | null
  created_at: string
  updated_at: string
}

const router = useRouter()
const route = useRoute()
const persalinanData = ref<Persalinan[]>([])
const loading = ref(false)
const errorMessage = ref('')
const initialLoad = ref(false)
const minLoadTime = ref(500)
const searchQuery = ref('')
const sortField = ref('kehamilan.ibu.nama')
const sortDirection = ref<'asc' | 'desc'>('asc')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const isDeleteModalOpen = ref(false)
const isDeleting = ref(false)
const persalinanToDelete = ref<Persalinan | null>(null)

const fetchPersalinanData = async () => {
  const startTime = Date.now()
  loading.value = true
  errorMessage.value = ''
  
  try {
    const { $api } = useNuxtApp()
    const params: any = {
      with: 'kehamilan.ibu'
    }
    
    const response = await $api.get<Persalinan[]>(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan`, { params })
    persalinanData.value = response.data || []
    
    const elapsed = Date.now() - startTime
    const remainingTime = minLoadTime.value - elapsed
    
    if (remainingTime > 0) {
      await new Promise(resolve => setTimeout(resolve, remainingTime))
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal memuat data persalinan'
    console.error('Error fetching persalinan data:', error)
  } finally {
    loading.value = false
    initialLoad.value = true
  }
}

const filteredData = computed(() => {
  let result = [...persalinanData.value]
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(persalinan => 
      (persalinan.kehamilan?.ibu?.nama?.toLowerCase().includes(query) || 
      (persalinan.kehamilan?.ibu?.nik?.toLowerCase().includes(query))))
  }
  
  result.sort((a, b) => {
    // Handle nested sorting (e.g., kehamilan.ibu.nama)
    const fieldParts = sortField.value.split('.')
    let fieldA: any = a
    let fieldB: any = b
    
    for (const part of fieldParts) {
      fieldA = fieldA[part]
      fieldB = fieldB[part]
    }
    
    const valueA = fieldA?.toString().toLowerCase() || ''
    const valueB = fieldB?.toString().toLowerCase() || ''
    
    if (valueA < valueB) return sortDirection.value === 'asc' ? -1 : 1
    if (valueA > valueB) return sortDirection.value === 'asc' ? 1 : -1
    return 0
  })
  
  return result
})

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredData.value.slice(start, end)
})

const startItem = computed(() => (currentPage.value - 1) * itemsPerPage.value + 1)
const endItem = computed(() => Math.min(currentPage.value * itemsPerPage.value, filteredData.value.length))
const totalPages = computed(() => Math.ceil(filteredData.value.length / itemsPerPage.value))

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2))
  let end = Math.min(totalPages.value, start + maxVisible - 1)
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const resetFilters = () => {
  searchQuery.value = ''
  sortField.value = 'kehamilan.ibu.nama'
  sortDirection.value = 'asc'
  currentPage.value = 1
  itemsPerPage.value = 10
}

const handleSearch = () => {
  currentPage.value = 1
}

const handleSort = () => {
  currentPage.value = 1
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const goToPage = (page: number) => {
  currentPage.value = page
}

const formatDate = (dateString: string | null) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const formatNik = (nik: string | null) => {
  if (!nik) return '-'
  return nik.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4')
}

const getInitial = (name: string | null) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}

const getKondisiClass = (kondisi: string | null) => {
  if (!kondisi) return 'bg-green-100 text-green-800'
  
  const kondisiLower = kondisi.toLowerCase()
  if (kondisiLower.includes('baik') || kondisiLower.includes('normal') || kondisiLower.includes('sehat')) {
    return 'bg-green-100 text-green-800'
  } else if (kondisiLower.includes('sedang') || kondisiLower.includes('cukup')) {
    return 'bg-yellow-100 text-yellow-800'
  } else if (kondisiLower.includes('buruk') || kondisiLower.includes('kritis') || kondisiLower.includes('komplikasi')) {
    return 'bg-red-100 text-red-800'
  }
  
  return 'bg-gray-100 text-gray-800'
}

const viewDetail = (id: number) => {
  router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${id}/show`)
}

const editPersalinan = (id: number) => {
  router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${id}/edit`)
}

const openDeleteModal = (persalinan: Persalinan) => {
  persalinanToDelete.value = persalinan
  isDeleteModalOpen.value = true
}

const closeDeleteModal = () => {
  if (!isDeleting.value) {
    isDeleteModalOpen.value = false
    persalinanToDelete.value = null
  }
}

const deletePersalinan = async () => {
  if (!persalinanToDelete.value) return
  
  isDeleting.value = true
  try {
    const { $api } = useNuxtApp()
    await $api.delete(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${persalinanToDelete.value.id}`)
    
    await fetchPersalinanData()
    
    isDeleteModalOpen.value = false
    persalinanToDelete.value = null
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal menghapus data persalinan'
    console.error('Error deleting persalinan data:', error)
  } finally {
    isDeleting.value = false
  }
}

// Fungsi untuk menangani scroll ke atas saat berpindah halaman
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// Watch untuk currentPage dan itemsPerPage
watch([currentPage, itemsPerPage], () => {
  scrollToTop()
})

// Lifecycle hook
onMounted(() => {
  fetchPersalinanData()
})

// Expose functions to template
defineExpose({
  fetchPersalinanData,
  resetFilters,
  handleSearch,
  handleSort,
  nextPage,
  prevPage,
  goToPage,
  formatDate,
  formatNik,
  getInitial,
  viewDetail,
  editPersalinan,
  openDeleteModal,
  closeDeleteModal,
  deletePersalinan
})
</script>

<style scoped>
/* Animasi untuk tabel */
.table-enter-active,
.table-leave-active {
  transition: opacity 0.3s ease;
}

.table-enter-from,
.table-leave-to {
  opacity: 0;
}

/* Style untuk disabled buttons */
button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

/* Style untuk hover pada tabel row */
tr:hover {
  transition: background-color 0.2s ease;
}

/* Style untuk cell yang di-truncate */
.truncate {
  max-width: 200px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .flex-col.md\:flex-row {
    flex-direction: column;
  }
  
  .w-full.sm\:w-auto {
    width: 100%;
  }
  
  .grid-cols-9 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  
  .hidden-mobile {
    display: none;
  }
}
</style>