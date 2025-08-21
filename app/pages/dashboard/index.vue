<template>
  <div>
    <NuxtLayout name="admin">
      <!-- Main Content -->
      <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
          <!-- Welcome Card -->
          <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20 mb-6">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 class="text-xl font-bold text-gray-800">Selamat datang, Bunda!</h2>
                <p class="text-gray-600 mt-1">Pantau perkembangan si kecil dengan mudah</p>
              </div>
              <div class="mt-4 md:mt-0">
                <button class="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all">
                  Tambah Catatan
                </button>
              </div>
            </div>
            
            <div class="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div class="bg-teal-50 rounded-xl p-4 text-center">
                <p class="text-2xl font-bold text-teal-600">12</p>
                <p class="text-xs text-teal-800 mt-1">Catatan</p>
              </div>
              <div class="bg-blue-50 rounded-xl p-4 text-center">
                <p class="text-2xl font-bold text-blue-600">5</p>
                <p class="text-xs text-blue-800 mt-1">Foto</p>
              </div>
              <div class="bg-teal-50 rounded-xl p-4 text-center">
                <p class="text-2xl font-bold text-teal-600">3</p>
                <p class="text-xs text-teal-800 mt-1">Video</p>
              </div>
              <div class="bg-blue-50 rounded-xl p-4 text-center">
                <p class="text-2xl font-bold text-blue-600">8</p>
                <p class="text-xs text-blue-800 mt-1">Pencapaian</p>
              </div>
            </div>
          </div>

          <!-- Two Column Layout -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Left Column (2/3 width on large screens) -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Growth Chart -->
              <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20">
                <div class="flex justify-between items-center">
                  <h2 class="text-lg font-bold text-gray-800">Perkembangan Berat Badan</h2>
                  <select class="bg-teal-50 border border-teal-100 text-teal-700 text-sm rounded-lg px-3 py-1 focus:ring-teal-300 focus:border-teal-300">
                    <option>3 Bulan Terakhir</option>
                    <option>6 Bulan Terakhir</option>
                    <option>1 Tahun Terakhir</option>
                  </select>
                </div>
                
                <div class="mt-6 h-64">
                  <!-- Chart placeholder -->
                  <div class="w-full h-full bg-gradient-to-b from-teal-50 to-blue-50 rounded-xl flex items-end">
                    <div class="flex justify-around w-full px-4 pb-2">
                      <div class="flex flex-col items-center">
                        <div class="w-6 bg-teal-400 rounded-t-sm" style="height: 40%"></div>
                        <span class="text-xs mt-1 text-gray-500">Jan</span>
                      </div>
                      <div class="flex flex-col items-center">
                        <div class="w-6 bg-teal-400 rounded-t-sm" style="height: 60%"></div>
                        <span class="text-xs mt-1 text-gray-500">Feb</span>
                      </div>
                      <div class="flex flex-col items-center">
                        <div class="w-6 bg-teal-400 rounded-t-sm" style="height: 80%"></div>
                        <span class="text-xs mt-1 text-gray-500">Mar</span>
                      </div>
                      <div class="flex flex-col items-center">
                        <div class="w-6 bg-blue-400 rounded-t-sm" style="height: 75%"></div>
                        <span class="text-xs mt-1 text-gray-500">Apr</span>
                      </div>
                      <div class="flex flex-col items-center">
                        <div class="w-6 bg-blue-400 rounded-t-sm" style="height: 90%"></div>
                        <span class="text-xs mt-1 text-gray-500">Mei</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column (1/3 width on large screens) -->
            <div class="space-y-6">
              <!-- Baby Profile -->
              <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20">
                <div class="flex items-center space-x-4">
                  <div class="relative">
                    <div class="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <div class="absolute -bottom-1 -right-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded-full">3B</div>
                  </div>
                  <div>
                    <h3 class="font-bold text-gray-800">Ananda Putri</h3>
                    <p class="text-sm text-gray-600">Perempuan • Lahir 15 Jan 2023</p>
                  </div>
                </div>
                
                <div class="mt-4 grid grid-cols-2 gap-3">
                  <div class="bg-teal-50 rounded-lg p-3">
                    <p class="text-xs text-teal-800">Berat</p>
                    <p class="font-bold text-teal-600">14.2 kg</p>
                  </div>
                  <div class="bg-blue-50 rounded-lg p-3">
                    <p class="text-xs text-blue-800">Tinggi</p>
                    <p class="font-bold text-blue-600">92 cm</p>
                  </div>
                </div>
              </div>

              <!-- Milestones -->
              <div class="bg-white rounded-2xl p-6 shadow-soft border-8 border-white border-opacity-20">
                <h2 class="text-lg font-bold text-gray-800 mb-4">Pencapaian Terbaru</h2>
                
                <div class="space-y-4">
                  <div class="flex items-start space-x-3">
                    <div class="mt-1 flex-shrink-0">
                      <div class="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p class="font-medium text-gray-800">Bisa berjalan sendiri</p>
                      <p class="text-xs text-gray-500 mt-1">2 hari yang lalu</p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="mt-1 flex-shrink-0">
                      <div class="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p class="font-medium text-gray-800">Mengucapkan 5 kata baru</p>
                      <p class="text-xs text-gray-500 mt-1">1 minggu yang lalu</p>
                    </div>
                  </div>
                  
                  <div class="flex items-start space-x-3">
                    <div class="mt-1 flex-shrink-0">
                      <div class="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p class="font-medium text-gray-800">Makan sendiri dengan sendok</p>
                      <p class="text-xs text-gray-500 mt-1">2 minggu yang lalu</p>
                    </div>
                  </div>
                </div>
                
                <button class="mt-4 w-full text-center text-sm text-teal-600 font-medium hover:underline">
                  Lihat semua pencapaian
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'admin'
})
</script>

<style>
.shadow-soft {
  box-shadow: 0 10px 25px -5px rgba(6, 182, 212, 0.1);
}

/* Animasi */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.animate-float {
  animation: float 3s ease-in-out infinite;
}
</style>