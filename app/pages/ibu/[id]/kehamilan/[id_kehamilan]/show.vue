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
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Data Kehamilan
                </h1>
                <p class="text-sm text-gray-600 mt-1">Informasi lengkap kehamilan ibu</p>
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
                <div class="flex gap-3">
                  <button
                    @click="router.push(`/ibu/${ibuId}/kehamilan/${route.params.id_kehamilan}/edit`)"
                    class="px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:from-indigo-600 hover:to-purple-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md"
                  >
                    <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Data
                  </button>
                  <button
                    v-if="!kehamilan"
                    @click="router.push(`/ibu/${ibuId}/kehamilan/create`)"
                    class="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md"
                  >
                    <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Tambah Data
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Loading Skeleton -->
          <div v-if="isLoading" class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 p-6 animate-pulse">
            <div class="space-y-6">
              <div v-for="i in 8" :key="i" class="space-y-2">
                <div class="h-4 bg-gray-200 rounded w-1/4"></div>
                <div class="h-6 bg-gray-100 rounded-lg w-3/4"></div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="!isLoading && !kehamilan" class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 p-12 text-center">
            <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">Data kehamilan belum tersedia</h3>
            <p class="mt-2 text-sm text-gray-500">Anda dapat menambahkan data kehamilan untuk ibu ini.</p>
            <div class="mt-6">
              <button
                @click="router.push(`/ibu/${ibuId}/kehamilan/create`)"
                class="px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all inline-flex items-center text-sm font-medium shadow-xs hover:shadow-md"
              >
                <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                Tambah Data Kehamilan
              </button>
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
          <div v-if="!isLoading && kehamilan" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Pregnancy Info Card -->
            <div class="lg:col-span-2 bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
              <div class="p-6">
                <h3 class="text-lg font-medium text-gray-800 mb-6 flex items-center">
                  <svg class="w-5 h-5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  Informasi Kehamilan
                </h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Left Column -->
                  <div class="space-y-4">
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Hamil Anak Ke</p>
                        <p class="text-sm text-gray-800">{{ kehamilan.hamil_anak_ke || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Jarak Kehamilan</p>
                        <p class="text-sm text-gray-800">
                          {{ kehamilan.jarak_kehamilan_bulan ? `${kehamilan.jarak_kehamilan_bulan} bulan` : '-' }}
                        </p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Status Gizi</p>
                        <p class="text-sm text-gray-800">{{ kehamilan.status_gizi || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Resiko Tinggi</p>
                        <p class="text-sm text-gray-800">
                          <span :class="`px-2 py-1 rounded-full text-xs font-medium ${kehamilan.resiko_tinggi ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`">
                            {{ kehamilan.resiko_tinggi ? 'Ya' : 'Tidak' }}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <!-- Right Column -->
                  <div class="space-y-4">
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Berat Badan (kg)</p>
                        <p class="text-sm text-gray-800">{{ kehamilan.berat_badan || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Tinggi Badan (cm)</p>
                        <p class="text-sm text-gray-800">{{ kehamilan.tinggi_badan || '-' }}</p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Usia Kehamilan Saat Pertama Periksa</p>
                        <p class="text-sm text-gray-800">
                          {{ kehamilan.usia_kehamilan_saat_pertama_periksa ? `${kehamilan.usia_kehamilan_saat_pertama_periksa} minggu` : '-' }}
                        </p>
                      </div>
                    </div>

                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p class="text-sm font-medium text-gray-500">Tanggal Periksa Pertama</p>
                        <p class="text-sm text-gray-800">
                          {{ kehamilan.tanggal_periksa_pertama ? formatDate(kehamilan.tanggal_periksa_pertama) : '-' }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Additional Info -->
                <div class="mt-6 pt-6 border-t border-gray-100 space-y-4">
                  <div class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">Tempat Periksa Pertama</p>
                      <p class="text-sm text-gray-800">{{ kehamilan.tempat_periksa_pertama || '-' }}</p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">Dirujuk Awal</p>
                      <p class="text-sm text-gray-800">
                        <span :class="`px-2 py-1 rounded-full text-xs font-medium ${kehamilan.dirujuk_awal ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`">
                          {{ kehamilan.dirujuk_awal ? 'Ya' : 'Tidak' }}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div class="flex items-start">
                    <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <div>
                      <p class="text-sm font-medium text-gray-500">Riwayat Penyakit</p>
                      <p class="text-sm text-gray-800 whitespace-pre-line">{{ kehamilan.riwayat_penyakit || 'Tidak ada riwayat penyakit' }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Metadata and Timeline -->
            <div class="space-y-6">
              <!-- Metadata Card -->
              <div class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
                <div class="p-6">
                  <h3 class="text-lg font-medium text-gray-800 mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Informasi Sistem
                  </h3>
                  <div class="grid grid-cols-1 gap-4 text-sm">
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Dibuat Pada</p>
                        <p>{{ formatDateTime(kehamilan.created_at) }}</p>
                      </div>
                    </div>
                    <div class="flex items-start">
                      <svg class="flex-shrink-0 h-5 w-5 mr-3 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <p class="font-medium text-gray-500">Diperbarui Pada</p>
                        <p>{{ formatDateTime(kehamilan.updated_at) }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100">
                <div class="p-6">
                  <h3 class="text-lg font-medium text-gray-800 mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Aksi
                  </h3>
                  <div class="space-y-3">
                    <button
                      @click="router.push(`/ibu/${ibuId}/kehamilan/${route.params.id_kehamilan}/edit`)"
                      class="w-full px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:from-indigo-600 hover:to-purple-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md"
                    >
                      <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit Data Kehamilan
                    </button>
                    <button
                      @click="confirmDelete"
                      class="w-full px-4 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:from-red-600 hover:to-pink-600 transition-all flex items-center justify-center text-sm font-medium shadow-xs hover:shadow-md"
                    >
                      <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Hapus Data Kehamilan
                    </button>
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

interface Kehamilan {
  id: string
  hamil_anak_ke: number | null
  jarak_kehamilan_bulan: number | null
  berat_badan: number | null
  tinggi_badan: number | null
  status_gizi: string | null
  resiko_tinggi: boolean | null
  usia_kehamilan_saat_pertama_periksa: number | null
  tanggal_periksa_pertama: string | null
  tempat_periksa_pertama: string | null
  dirujuk_awal: boolean | null
  riwayat_penyakit: string | null
  created_at: string
  updated_at: string
}

const router = useRouter()
const route = useRoute()
const ibuId = route.params.id as string
const isLoading = ref(true)
const errorMessage = ref('')
const kehamilan = ref<Kehamilan | null>(null)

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

// Confirm before deleting
const confirmDelete = () => {
  if (confirm('Apakah Anda yakin ingin menghapus data kehamilan ini?')) {
    deleteKehamilan()
  }
}

// Delete kehamilan data
const deleteKehamilan = async () => {
  try {
    const { $api } = useNuxtApp()
    await $api.delete(`/ibu/${ibuId}/kehamilan`)
    router.push(`/ibu/${ibuId}`)
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Gagal menghapus data kehamilan'
    console.error('Error deleting kehamilan:', error)
  }
}

// Fetch data on mount
onMounted(async () => {
  try {
    const { $api } = useNuxtApp()
    const response = await $api.get(`/ibu/${ibuId}/kehamilan/${route.params.id_kehamilan}`)
    kehamilan.value = response.data
  } catch (error: any) {
    if (error.response?.status !== 404) {
      errorMessage.value = error.response?.data?.message || 'Gagal memuat data kehamilan'
      console.error('Error fetching kehamilan:', error)
    }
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