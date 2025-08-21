<template>
  <div class="flex flex-col min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
    <!-- Fixed Header -->
    <Header/>

    <!-- Main Content Area -->
    <div class="flex flex-1 pt-16 overflow-hidden">
      <!-- Fixed Sidebar -->
      <Sidebar/>

      <!-- Main Content with scroll -->
      <div class="flex-1 overflow-y-auto scroll-container">
        <slot />
      </div>
    </div>

    <!-- Fixed Footer -->
    <Footer/>
  </div>
</template>

<script setup>
import Header from '../components/Header.vue'
import Sidebar from '../components/Sidebar.vue'
import Footer from '../components/Footer.vue'
</script>

<style>
/* Scrollbar Styling */
.scroll-container {
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: #06b6d4 #e0f2fe;
}

.scroll-container::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.scroll-container::-webkit-scrollbar-track {
  background: #e0f2fe;
  border-radius: 5px;
}

.scroll-container::-webkit-scrollbar-thumb {
  background-color: #06b6d4;
  border-radius: 5px;
  border: 2px solid #e0f2fe;
}

.scroll-container::-webkit-scrollbar-thumb:hover {
  background-color: #0891b2;
}

.shadow-soft {
  box-shadow: 0 10px 25px -5px rgba(6, 182, 212, 0.1);
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.animate-float {
  animation: float 3s ease-in-out infinite;
}
</style>