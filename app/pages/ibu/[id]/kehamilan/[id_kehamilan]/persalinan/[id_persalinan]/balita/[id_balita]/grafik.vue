<template>
  <NuxtLayout name="admin">
    <div class="flex-1 overflow-auto md:ml-64 mt-0 mb-16">
        <div class="p-4 sm:p-6">
      <h1 class="text-2xl font-bold mb-4">Grafik Pertumbuhan WHO (Girls)</h1>

      <!-- Tabs -->
      <div class="flex mb-4 border-b">
        <button
          :class="tabClass('0-24')"
          @click="switchTab('0-24')"
        >
          0-24 Bulan
        </button>
        <button
          :class="tabClass('0-60')"
          @click="switchTab('0-60')"
        >
          0-60 Bulan
        </button>
      </div>

      <!-- Chart -->
      <canvas ref="chartCanvas" width="800" height="400"></canvas>
    </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as XLSX from 'xlsx'
import Chart from 'chart.js/auto'

const chartCanvas = ref(null)
let chartInstance = null
const excelFile = 'wfa_girls_0-to-5-years_zscores.xlsx'
const dataExcel = ref([])

const activeTab = ref('0-24')
const sdColumns = ['SD3neg','SD2neg','SD1neg','SD0','SD1','SD2','SD3']
const colors = ['#ff4d4f','#ff7a45','#ffa940','#1890ff','#73d13d','#36cfc9','#9254de']

// Fungsi baca Excel
async function readExcel(filename) {
  try {
    const response = await fetch(`/excel/${filename}`)
    const arrayBuffer = await response.arrayBuffer()
    const workbook = XLSX.read(arrayBuffer, { type: 'array' })
    const worksheet = workbook.Sheets[workbook.SheetNames[0]]
    return XLSX.utils.sheet_to_json(worksheet, { defval: null })
  } catch (err) {
    console.error('Gagal membaca file Excel:', err)
    return []
  }
}

// Fungsi untuk menentukan kelas tab
function tabClass(tab) {
  return [
    'px-4 py-2 mr-2',
    activeTab.value === tab ? 'border-b-2 border-blue-500 font-semibold' : ''
  ]
}

// Fungsi switch tab
function switchTab(tab) {
  activeTab.value = tab
  renderChart(tab)
}

// Render chart sesuai tab
function renderChart(tab) {
  if (!dataExcel.value.length) return

  const chartDataFiltered =
    tab === '0-24'
      ? dataExcel.value.filter(row => row.Month <= 24)
      : dataExcel.value

  const labels = chartDataFiltered.map(row => row.Month)
  const datasets = sdColumns.map((col, i) => ({
    label: col,
    data: chartDataFiltered.map(row => row[col]),
    borderColor: colors[i],
    backgroundColor: colors[i],
    fill: false,
    tension: 0.2
  }))

  if (chartInstance) chartInstance.destroy()
  chartInstance = new Chart(chartCanvas.value.getContext('2d'), {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: {
          display: true,
          text:
            tab === '0-24'
              ? 'Grafik WHO - Berat Badan (0-24 Bulan)'
              : 'Grafik WHO - Berat Badan (0-60 Bulan)'
        }
      },
      scales: {
        x: { title: { display: true, text: 'Bulan' } },
        y: { title: { display: true, text: 'Berat Badan (kg)' } }
      }
    }
  })
}

// Load data dan render chart default
onMounted(async () => {
  dataExcel.value = await readExcel(excelFile)
  renderChart(activeTab.value)
})
</script>
