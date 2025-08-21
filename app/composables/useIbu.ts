import { ref } from 'vue'
import type { Ibu } from '~/types/ibu'

export const useIbu = () => {
  const ibuData = ref<Ibu[]>([])
  const loading = ref(false)
  const errorMessage = ref('')

  const fetchIbuData = async () => {
    loading.value = true
    errorMessage.value = ''
    try {
      const { $api } = useNuxtApp()
      const response = await $api.get<Ibu[]>('/ibu')
      ibuData.value = response.data || []
    } catch (error: any) {
      errorMessage.value = error.response?.data?.message || 'Gagal memuat data ibu'
    } finally {
      loading.value = false
    }
  }

  const deleteIbu = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return
    try {
      const { $api } = useNuxtApp()
      await $api.delete(`/ibu/${id}`)
      await fetchIbuData()
    } catch (error: any) {
      errorMessage.value = error.response?.data?.message || 'Gagal menghapus data ibu'
    }
  }

  return { ibuData, loading, errorMessage, fetchIbuData, deleteIbu }
}
