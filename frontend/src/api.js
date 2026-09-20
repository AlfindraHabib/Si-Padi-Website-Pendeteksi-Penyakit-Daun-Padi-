import axios from 'axios'

// Bisa di-override lewat file .env -> VITE_API_URL=http://localhost:5000
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
})

/**
 * Kirim file gambar ke backend Flask untuk dideteksi.
 * @param {File} imageFile
 * @returns {Promise<object>} hasil deteksi (class_key, class_label, confidence, info, dst.)
 */
export async function predictImage(imageFile) {
  const formData = new FormData()
  formData.append('image', imageFile)

  const response = await api.post('/api/predict', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function checkHealth() {
  const response = await api.get('/api/health')
  return response.data
}

export default api
