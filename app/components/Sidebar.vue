<template>
  <div class="hidden md:flex md:flex-shrink-0 fixed top-16 bottom-0">
    <div class="flex flex-col w-64 bg-white border-r border-gray-200 h-[calc(100vh-4rem)]">
      <div class="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div class="flex items-center flex-shrink-0 px-4">
          <h2 class="text-lg font-medium text-gray-900">Menu Utama</h2>
        </div>
        <nav class="mt-5 flex-1 px-2 space-y-1">
          <NuxtLink
            v-for="item in menuItems" 
            :key="item.name"
            :to="item.to"
            @click="setActive(item.name)"
            :class="[
              'group flex items-center px-2 py-2 text-sm font-medium rounded-md',
              isActive(item.to) 
                ? 'bg-teal-50 text-teal-600' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            ]"
          >
            <svg 
              :class="[
                'mr-3 h-6 w-6',
                isActive(item.to)
                  ? 'text-teal-500' 
                  : 'text-gray-400 group-hover:text-gray-500'
              ]" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
            </svg>
            {{ item.name }}
          </NuxtLink>
        </nav>
      </div>
      <div class="flex-shrink-0 flex border-t border-gray-200 p-4">
        <div class="flex items-center">
          <div>
            <div class="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-medium">B</div>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-gray-700">Bunda Hebat</p>
            <NuxtLink to="/profile" class="text-xs font-medium text-teal-600 hover:text-teal-500">Lihat profil</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();

const menuItems = [
  { 
    name: 'Dashboard', 
    to: '/dashboard', 
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' 
  },
  { 
    name: 'Catatan Perkembangan', 
    to: '/ibu', 
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' 
  },
  { 
    name: 'Jadwal Imunisasi', 
    to: '/immunization-schedule', 
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' 
  },
  { 
    name: 'Album Foto', 
    to: '/photo-album', 
    icon: 'M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z' 
  },
  { 
    name: 'Tips Parenting', 
    to: '/parenting-tips', 
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' 
  }
];

const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/');
};

const setActive = (itemName) => {
  // Tidak perlu menyimpan state aktif karena kita menggunakan route.path
  // Anda bisa menambahkan logika tambahan di sini jika diperlukan
};
</script>