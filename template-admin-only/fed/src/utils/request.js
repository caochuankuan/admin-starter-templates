import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '../router'

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 请求拦截器 - 自动携带 token
request.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器 - 处理错误和 token 刷新
request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const msg = error.response?.data?.message || '请求失败'
    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem('admin_refresh_token')
      if (refreshToken) {
        return refreshAndRetry(error.config, refreshToken)
      }
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_refresh_token')
      router.push('/login')
    }
    ElMessage.error(msg)
    return Promise.reject(error)
  }
)

async function refreshAndRetry(config, refreshToken) {
  try {
    const res = await axios.post('/api/admin/refresh', { refreshToken })
    const newToken = res.data.data.accessToken
    localStorage.setItem('admin_token', newToken)
    config.headers.Authorization = `Bearer ${newToken}`
    return request(config)
  } catch {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_refresh_token')
    router.push('/login')
    return Promise.reject(new Error('Token refresh failed'))
  }
}

export default request
