// plugins/axios.ts
import axios from 'axios'
import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin((nuxtApp) => {
  const api = axios.create({
    baseURL: process.env.NUXT_API_BASE_URL || 'http://localhost:8002/api',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
  })

  api.interceptors.request.use((config) => {
    const token = useCookie('token').value
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) console.log('Unauthorized')
      return Promise.reject(error)
    }
  )

  nuxtApp.provide('api', api)
})
