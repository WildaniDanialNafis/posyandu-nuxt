<template>
  <div>
    <NuxtLayout name="admin">
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20 mb-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 class="text-xl font-bold text-gray-900">Data Pemeriksaan Balita</h1>
                <p class="text-sm text-gray-500 mt-1">
                  <template v-if="!initialLoad">Memuat data...</template>
                  <template v-else>Total: {{ filteredData.length }} data</template>
                </p>
                <p class="text-xs text-teal-600 mt-1" v-if="balitaData">
                  Balita: <span class="font-semibold">{{ balitaData.nama_balita }}</span>
                  | Tanggal Lahir: <span class="font-semibold">{{ formatDate(balitaData.tanggal_lahir) }}</span>
                </p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 md:mt-0">
                <button 
                  @click="fetchPemeriksaanData"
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
                  @click="router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}/pemeriksaanbalita/create`)"
                  class="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:shadow-md transition-all flex items-center justify-center text-sm font-medium"
                >
                  <svg class="-ml-1 mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Tambah Pemeriksaan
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
                  placeholder="Cari tanggal kunjungan/edukasi..."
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
                <option value="tanggal_kunjungan">Urutkan berdasarkan Tanggal Kunjungan</option>
                <option value="usia_bulan">Urutkan berdasarkan Usia Bulan</option>
                <option value="bb">Urutkan berdasarkan Berat Badan</option>
                <option value="tb">Urutkan berdasarkan Tinggi Badan</option>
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
              <div class="grid grid-cols-12 gap-4">
                <div v-for="i in 12" :key="i" class="h-6 bg-gray-100 rounded animate-pulse"></div>
              </div>
              
              <div v-for="i in 5" :key="'row-'+i" class="grid grid-cols-12 gap-4 pt-4">
                <div v-for="j in 12" :key="'cell-'+i+'-'+j" class="h-6 bg-gray-100 rounded animate-pulse"></div>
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
            <h3 class="mt-2 text-lg font-medium text-gray-900">Tidak ada data pemeriksaan ditemukan</h3>
            <p class="mt-1 text-sm text-gray-500">Coba ubah kriteria pencarian atau tambahkan data pemeriksaan baru.</p>
            <div class="mt-6">
              <button
                @click="resetFilters"
                class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 mr-3"
              >
                Reset Filter
              </button>
              <button
                @click="router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}/pemeriksaanbalita/create`)"
                class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-teal-500 to-blue-500 hover:shadow-md transition-all"
              >
                <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Tambah Pemeriksaan Baru
              </button>
            </div>
          </div>

          <div v-else class="bg-white rounded-2xl shadow-soft border-8 border-white border-opacity-20 overflow-hidden">
            <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal Kunjungan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usia (Bulan)</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Berat Badan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tinggi Badan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lingkar Kepala</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imunisasi</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vitamin A</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Obat Cacing</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Edukasi</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rujukan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status Gizi</th>
                    <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="pemeriksaan in paginatedData" :key="pemeriksaan.id" class="hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {{ formatDate(pemeriksaan.tanggal_kunjungan) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ pemeriksaan.usia_bulan || '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ pemeriksaan.bb ? `${pemeriksaan.bb} kg` : '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ pemeriksaan.tb ? `${pemeriksaan.tb} cm` : '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ pemeriksaan.lk ? `${pemeriksaan.lk} cm` : '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span v-if="pemeriksaan.imunisasi_jenis">
                        {{ pemeriksaan.imunisasi_jenis }}
                        <span v-if="pemeriksaan.imunisasi_dosis">(Dosis {{ pemeriksaan.imunisasi_dosis }})</span>
                      </span>
                      <span v-else>-</span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="pemeriksaan.vitamin_a ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ pemeriksaan.vitamin_a ? 'Ya' : 'Tidak' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="pemeriksaan.obat_cacing ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ pemeriksaan.obat_cacing ? 'Ya' : 'Tidak' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ pemeriksaan.edukasi || '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="pemeriksaan.rujukan ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ pemeriksaan.rujukan ? 'Ya' : 'Tidak' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getStatusGiziClass(pemeriksaan.bb, pemeriksaan.usia_bulan)" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ getStatusGizi(pemeriksaan.bb, pemeriksaan.usia_bulan) }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                      <div class="flex justify-end space-x-2">
                        <button 
                          @click="viewDetail(pemeriksaan.id)"
                          class="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-50"
                          title="Detail"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button 
                          @click="editPemeriksaan(pemeriksaan.id)"
                          class="text-teal-600 hover:text-teal-900 p-1 rounded-full hover:bg-teal-50"
                          title="Edit"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          @click="openDeleteModal(pemeriksaan)"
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
                      Apakah Anda yakin ingin menghapus data pemeriksaan balita?
                      <span v-if="pemeriksaanToDelete?.tanggal_kunjungan" class="block mt-1">Tanggal: {{ formatDate(pemeriksaanToDelete.tanggal_kunjungan) }}</span>
                      <span v-if="pemeriksaanToDelete?.usia_bulan" class="block mt-1">Usia: {{ pemeriksaanToDelete.usia_bulan }} bulan</span>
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
                      @click="deletePemeriksaan"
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

interface Balita {
  id: number
  nama_balita: string | null
  tanggal_lahir: string | null
}

interface PemeriksaanBalita {
  id: number
  balita_id: number
  balita?: Balita
  tanggal_kunjungan: string | null
  usia_bulan: number | null
  bb: number | null
  tb: number | null
  lk: number | null
  imunisasi_jenis: string | null
  imunisasi_dosis: string | null
  vitamin_a: boolean | null
  obat_cacing: boolean | null
  edukasi: string | null
  rujukan: boolean | null
  created_at: string
  updated_at: string
}

const router = useRouter()
const route = useRoute()
const pemeriksaanData = ref<PemeriksaanBalita[]>([])
const balitaData = ref<Balita | null>(null)
const loading = ref(false)
const errorMessage = ref('')
const initialLoad = ref(false)
const minLoadTime = ref(500)
const searchQuery = ref('')
const sortField = ref('tanggal_kunjungan')
const sortDirection = ref<'asc' | 'desc'>('desc')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const isDeleteModalOpen = ref(false)
const isDeleting = ref(false)
const pemeriksaanToDelete = ref<PemeriksaanBalita | null>(null)

const fetchPemeriksaanData = async () => {
  const startTime = Date.now()
  loading.value = true
  errorMessage.value = ''
  
  try {
    const { $api } = useNuxtApp()
    const params: any = {
      with: 'balita'
    }
    
    // Fetch data balita terlebih dahulu
    const balitaResponse = await $api.get<Balita>(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}`)
    balitaData.value = balitaResponse.data
    
    // Fetch data pemeriksaan
    const response = await $api.get<PemeriksaanBalita[]>(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}/pemeriksaanbalita`, { params })
    pemeriksaanData.value = response.data || []
    
    const elapsed = Date.now() - startTime
    const remainingTime = minLoadTime.value - elapsed
    
    if (remainingTime > 0) {
      await new Promise(resolve => setTimeout(resolve, remainingTime))
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal memuat data pemeriksaan'
    console.error('Error fetching pemeriksaan data:', error)
  } finally {
    loading.value = false
    initialLoad.value = true
  }
}

const filteredData = computed(() => {
  let result = [...pemeriksaanData.value]
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(pemeriksaan => 
      (pemeriksaan.tanggal_kunjungan?.toLowerCase().includes(query) || 
      (pemeriksaan.edukasi?.toLowerCase().includes(query)) ||
      (pemeriksaan.imunisasi_jenis?.toLowerCase().includes(query))))
  }
  
  result.sort((a, b) => {
    let fieldA: any = a[sortField.value as keyof PemeriksaanBalita]
    let fieldB: any = b[sortField.value as keyof PemeriksaanBalita]
    
    // Handle nested sorting if needed
    if (sortField.value.includes('.')) {
      const fieldParts = sortField.value.split('.')
      fieldA = a
      fieldB = b
      
      for (const part of fieldParts) {
        fieldA = fieldA[part]
        fieldB = fieldB[part]
      }
    }
    
    const valueA = fieldA?.toString().toLowerCase() || ''
    const valueB = fieldB?.toString().toLowerCase() || ''
    
    if (sortField.value === 'tanggal_kunjungan') {
      // Special handling for date sorting
      const dateA = fieldA ? new Date(fieldA).getTime() : 0
      const dateB = fieldB ? new Date(fieldB).getTime() : 0
      return sortDirection.value === 'asc' ? dateA - dateB : dateB - dateA
    }
    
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
  sortField.value = 'tanggal_kunjungan'
  sortDirection.value = 'desc'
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

const getStatusGizi = (bb: number | null, usiaBulan: number | null) => {
  if (!bb || !usiaBulan) return '-'
  
  // Contoh sederhana penentuan status gizi (harus disesuaikan dengan standar WHO)
  const zScore = bb / (usiaBulan * 0.5 + 4) // Rumus sederhana contoh
  
  if (zScore < 0.75) return 'Gizi Buruk'
  if (zScore < 0.85) return 'Gizi Kurang'
  if (zScore <= 1.25) return 'Gizi Baik'
  if (zScore <= 1.5) return 'Beresiko Gizi Lebih'
  return 'Gizi Lebih'
}

const getStatusGiziClass = (bb: number | null, usiaBulan: number | null) => {
  if (!bb || !usiaBulan) return 'bg-gray-100 text-gray-800'
  
  const zScore = bb / (usiaBulan * 0.5 + 4) // Rumus sederhana contoh
  
  if (zScore < 0.75) return 'bg-red-100 text-red-800'
  if (zScore < 0.85) return 'bg-yellow-100 text-yellow-800'
  if (zScore <= 1.25) return 'bg-green-100 text-green-800'
  if (zScore <= 1.5) return 'bg-blue-100 text-blue-800'
  return 'bg-purple-100 text-purple-800'
}

const viewDetail = (id: number) => {
  router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}/pemeriksaanbalita/${id}/show`)
}

const editPemeriksaan = (id: number) => {
  router.push(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}/pemeriksaanbalita/${id}/edit`)
}

const openDeleteModal = (pemeriksaan: PemeriksaanBalita) => {
  pemeriksaanToDelete.value = pemeriksaan
  isDeleteModalOpen.value = true
}

const closeDeleteModal = () => {
  if (!isDeleting.value) {
    isDeleteModalOpen.value = false
    pemeriksaanToDelete.value = null
  }
}

const deletePemeriksaan = async () => {
  if (!pemeriksaanToDelete.value) return
  
  isDeleting.value = true
  try {
    const { $api } = useNuxtApp()
    await $api.delete(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/persalinan/${route.params.id_persalinan}/balita/${route.params.id_balita}/pemeriksaanbalita/${pemeriksaanToDelete.value.id}`)
    
    await fetchPemeriksaanData()
    
    isDeleteModalOpen.value = false
    pemeriksaanToDelete.value = null
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal menghapus data pemeriksaan'
    console.error('Error deleting pemeriksaan data:', error)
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
  fetchPemeriksaanData()
})

// Expose functions to template
defineExpose({
  fetchPemeriksaanData,
  resetFilters,
  handleSearch,
  handleSort,
  nextPage,
  prevPage,
  goToPage,
  formatDate,
  viewDetail,
  editPemeriksaan,
  openDeleteModal,
  closeDeleteModal,
  deletePemeriksaan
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
  
  .grid-cols-12 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  
  .hidden-mobile {
    display: none;
  }
}
</style>