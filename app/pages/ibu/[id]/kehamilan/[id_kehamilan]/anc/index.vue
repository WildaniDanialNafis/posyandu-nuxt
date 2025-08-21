<template>
  <div>
    <NuxtLayout name="admin">
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20 mb-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 class="text-xl font-bold text-gray-900">Pemeriksaan ANC</h1>
                <p class="text-sm text-gray-500 mt-1">
                  <template v-if="!initialLoad">Memuat data...</template>
                  <template v-else>Total: {{ ancData.length }} pemeriksaan</template>
                </p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 md:mt-0">
                <button 
                  @click="fetchAncData"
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
                  @click="openNewAncModal"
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

          <div class="mb-6 bg-white rounded-2xl p-1 shadow-soft border-8 border-white border-opacity-20">
            <nav class="flex space-x-4" aria-label="Tabs">
              <button
                @click="activeTab = 'iframe'"
                :class="activeTab === 'iframe' ? 'bg-teal-50 text-teal-600 border-teal-500' : 'text-gray-500 hover:text-gray-700 border-transparent'"
                class="px-3 py-2 text-sm font-medium border-b-2 rounded-t-lg transition-colors"
              >
                Form Pemeriksaan
              </button>
              <button
                @click="activeTab = 'datatable'"
                :class="activeTab === 'datatable' ? 'bg-teal-50 text-teal-600 border-teal-500' : 'text-gray-500 hover:text-gray-700 border-transparent'"
                class="px-3 py-2 text-sm font-medium border-b-2 rounded-t-lg transition-colors"
              >
                Riwayat Pemeriksaan
              </button>
            </nav>
          </div>

          <div v-if="activeTab === 'iframe'" class="mb-6 bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20">
            <div class="h-[600px]">
              <iframe 
                v-if="iframeUrl"
                :src="iframeUrl"
                class="w-full h-full border rounded-lg"
                frameborder="0"
                @load="iframeLoaded = true"
              ></iframe>
              <div v-else class="flex items-center justify-center h-full bg-gray-50 rounded-lg">
                <p class="text-gray-500">Form pemeriksaan tidak tersedia</p>
              </div>
            </div>
          </div>

          <div v-if="activeTab === 'datatable'" class="mb-6 bg-white rounded-2xl shadow-soft border-8 border-white border-opacity-20 overflow-hidden">
            <div class="p-6 border-b border-gray-200">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="relative">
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
                
                <select
                  v-model="sortField"
                  @change="handleSort"
                  class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                  :disabled="loading"
                >
                  <option value="tanggal">Urutkan berdasarkan Tanggal</option>
                  <option value="kehamilan.ibu.nama">Urutkan berdasarkan Nama Ibu</option>
                  <option value="kehamilan.hamil_anak_ke">Urutkan berdasarkan Anak Ke-</option>
                </select>
                
                <select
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

            <div v-if="!initialLoad" class="p-6 space-y-4">
              <div class="grid grid-cols-7 gap-4">
                <div v-for="i in 7" :key="i" class="h-6 bg-gray-100 rounded animate-pulse"></div>
              </div>
              
              <div v-for="i in 5" :key="'row-'+i" class="grid grid-cols-7 gap-4 pt-4">
                <div class="flex items-center space-x-3">
                  <div class="h-10 w-10 bg-gray-100 rounded-full animate-pulse"></div>
                  <div class="space-y-2">
                    <div class="h-4 w-32 bg-gray-100 rounded animate-pulse"></div>
                    <div class="h-3 w-20 bg-gray-100 rounded animate-pulse"></div>
                  </div>
                </div>
                <div v-for="j in 6" :key="'cell-'+i+'-'+j" class="h-6 bg-gray-100 rounded animate-pulse"></div>
              </div>
            </div>

            <div v-else-if="filteredData.length === 0" class="p-6 text-center py-12">
              <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h3 class="mt-2 text-lg font-medium text-gray-900">Tidak ada data pemeriksaan ditemukan</h3>
              <p class="mt-1 text-sm text-gray-500">Coba ubah kriteria pencarian atau tambahkan pemeriksaan baru.</p>
            </div>

            <div v-else class="overflow-x-auto">
              <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ibu</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anak Ke-</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usia Kehamilan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Berat Badan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status Risiko</th>
                    <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr v-for="anc in paginatedData" :key="anc.id" class="hover:bg-gray-50">
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="flex items-center">
                        <div class="flex-shrink-0 h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-medium">
                          {{ getInitial(anc.kehamilan?.ibu?.nama) }}
                        </div>
                        <div class="ml-4">
                          <div class="text-sm font-medium text-gray-900">{{ anc.kehamilan?.ibu?.nama || '-' }}</div>
                          <div class="text-xs text-gray-500">NIK: {{ formatNik(anc.kehamilan?.ibu?.nik) }}</div>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ anc.kehamilan?.hamil_anak_ke || '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ formatDate(anc.tanggal) }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {{ anc.usia_kehamilan_minggu ? `${anc.usia_kehamilan_minggu} minggu` : '-' }}
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span v-if="anc.bb">{{ anc.bb }} kg</span>
                      <span v-else>-</span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <span :class="getStatusClass(anc.is_high_risk)" class="px-2 py-1 text-xs font-medium rounded-full">
                        {{ anc.is_high_risk ? 'Risiko Tinggi' : 'Normal' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                      <div class="flex justify-end space-x-2">
                        <button 
                          @click="viewDetail(anc.id)"
                          class="text-blue-600 hover:text-blue-900 p-1 rounded-full hover:bg-blue-50"
                          title="Detail"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button 
                          @click="editAnc(anc.id)"
                          class="text-teal-600 hover:text-teal-900 p-1 rounded-full hover:bg-teal-50"
                          title="Edit"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          @click="openDeleteModal(anc)"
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

      <TransitionRoot appear :show="isNewAncModalOpen" as="template">
        <Dialog as="div" class="relative z-50" @close="closeNewAncModal">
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
                  class="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all"
                >
                  <DialogTitle
                    as="h3"
                    class="text-lg font-medium leading-6 text-gray-900 flex items-center"
                  >
                    <svg class="w-5 h-5 mr-2 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Pemeriksaan ANC Baru
                  </DialogTitle>
                  <div class="mt-4">
                    <div class="h-[500px]">
                      <iframe 
                        v-if="newAncIframeUrl"
                        :src="newAncIframeUrl"
                        class="w-full h-full border rounded-lg"
                        frameborder="0"
                      ></iframe>
                      <div v-else class="flex items-center justify-center h-full bg-gray-50 rounded-lg">
                        <p class="text-gray-500">Form pemeriksaan tidak tersedia</p>
                      </div>
                    </div>
                  </div>

                  <div class="mt-6 flex justify-end space-x-3">
                    <button
                      type="button"
                      class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-500"
                      @click="closeNewAncModal"
                    >
                      Tutup
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </TransitionRoot>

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
                      Apakah Anda yakin ingin menghapus data pemeriksaan ANC untuk ibu <span class="font-semibold">{{ ancToDelete?.kehamilan?.ibu?.nama }}</span>?
                      <span class="block mt-1">Tanggal: {{ formatDate(ancToDelete?.tanggal) }}</span>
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
                      @click="deleteAnc"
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
import { ref, computed, onMounted, watch } from 'vue'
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

interface PemeriksaanAnc {
  id: number
  kehamilan_id: number
  kehamilan?: Kehamilan
  tanggal: string
  usia_kehamilan_minggu: number
  usia_kehamilan_hari: number
  bb: number
  bb_status: string
  lila: number
  lila_status: string
  tekanan_darah_sistolik: number
  tekanan_darah_diastolik: number
  td_status: string
  is_high_risk: boolean
  batuk_terus: boolean
  demam_2minggu: boolean
  bb_naik_turun: boolean
  kontak_tbc: boolean
  nakes_beri_ttd: boolean
  jumlah_ttd: number
  konsumsi_ttd: boolean
  nakes_beri_kek: boolean
  komposisi_kek: string
  konsumsi_kek: boolean
  ikut_kelas_ibu: boolean
  edukasi: string
  rujukan: string
  kunjungan_ke: number
  tinggi_fundus: number
  denyut_jantung_janin: number
  kadar_hb: number
  protein_urine: string
  keluhan: string
  created_at: string
  updated_at: string
}

const router = useRouter()
const route = useRoute()
const activeTab = ref<'iframe' | 'datatable'>('iframe')
const ancData = ref<PemeriksaanAnc[]>([])
const loading = ref(false)
const initialLoad = ref(false)
const errorMessage = ref('')
const searchQuery = ref('')
const sortField = ref('tanggal')
const sortDirection = ref<'asc' | 'desc'>('desc')
const currentPage = ref(1)
const itemsPerPage = ref(10)
const iframeUrl = ref('')
const iframeLoaded = ref(false)
const isNewAncModalOpen = ref(false)
const newAncIframeUrl = ref('')
const isDeleteModalOpen = ref(false)
const isDeleting = ref(false)
const ancToDelete = ref<PemeriksaanAnc | null>(null)

const fetchAncData = async () => {
  loading.value = true
  errorMessage.value = ''
  
  try {
    const { $api } = useNuxtApp()
    const params: any = {
      with: 'kehamilan.ibu',
      sort: sortField.value,
      direction: sortDirection.value
    }
    
    const response = await $api.get<PemeriksaanAnc[]>(`/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/pemeriksaananc`, { params })
    ancData.value = response.data || []
    
    if (ancData.value.length > 0) {
      iframeUrl.value = `/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/anc/report`
    } else {
      iframeUrl.value = `/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/anc/report`
    }
    
    initialLoad.value = true
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal memuat data pemeriksaan ANC'
    console.error('Error fetching ANC data:', error)
  } finally {
    loading.value = false
  }
}

const openNewAncModal = () => {
  newAncIframeUrl.value = `/pemeriksaananc/create?kehamilan_id=${route.params.id}`
  isNewAncModalOpen.value = true
}

const closeNewAncModal = () => {
  isNewAncModalOpen.value = false
  newAncIframeUrl.value = ''
  fetchAncData()
}

const filteredData = computed(() => {
  let result = [...ancData.value]
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(anc => 
      (anc.kehamilan?.ibu?.nama?.toLowerCase().includes(query) || 
      (anc.kehamilan?.ibu?.nik?.toLowerCase().includes(query))))
  }
  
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

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const formatNik = (nik: string | null | undefined) => {
  if (!nik) return '-'
  return nik.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4')
}

const getInitial = (name: string | null | undefined) => {
  if (!name) return '?'
  return name.charAt(0).toUpperCase()
}

const getStatusClass = (isHighRisk: boolean | null | undefined) => {
  if (isHighRisk === null || isHighRisk === undefined) return 'bg-gray-100 text-gray-800'
  
  return isHighRisk ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
}

const viewDetail = (id: number) => {
  iframeUrl.value = `/pemeriksaananc/${id}/form`
  activeTab.value = 'iframe'
}

const editAnc = (id: number) => {
  iframeUrl.value = `/pemeriksaananc/${id}/edit`
  activeTab.value = 'iframe'
}

const openDeleteModal = (anc: PemeriksaanAnc) => {
  ancToDelete.value = anc
  isDeleteModalOpen.value = true
}

const closeDeleteModal = () => {
  if (!isDeleting.value) {
    isDeleteModalOpen.value = false
    ancToDelete.value = null
  }
}

const deleteAnc = async () => {
  if (!ancToDelete.value) return
  
  isDeleting.value = true
  try {
    const { $api } = useNuxtApp()
    await $api.delete(`/pemeriksaananc/${ancToDelete.value.id}`)
    
    await fetchAncData()
    
    isDeleteModalOpen.value = false
    ancToDelete.value = null
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal menghapus data pemeriksaan ANC'
    console.error('Error deleting ANC data:', error)
  } finally {
    isDeleting.value = false
  }
}

watch(activeTab, (newTab) => {
  if (newTab === 'iframe' && ancData.value.length > 0) {
    iframeUrl.value = `/ibu/${route.params.id}/kehamilan/${route.params.id_kehamilan}/anc/report`
  }
})

onMounted(() => {
  fetchAncData()
})
</script>