import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios'

const ADMIN_API_BASE_URL = import.meta.env.VITE_ADMIN_API_BASE_URL || '/api/admin'

const adminApi: AxiosInstance = axios.create({
  baseURL: ADMIN_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器 - 添加Token
adminApi.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('admin_token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器 - 处理错误
adminApi.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname
      if (currentPath !== '/login' && currentPath !== '/register') {
        localStorage.removeItem('admin_token')
        localStorage.removeItem('admin_user')
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default adminApi

// ===== Admin Auth API =====
export const adminAuthApi = {
  login: (username: string, password: string) =>
    adminApi.post('/auth/login', { username, password }, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }),
  register: (data: { username: string; email: string; password: string; full_name?: string }) =>
    adminApi.post('/auth/register', data),
  getMe: () => adminApi.get('/auth/me'),
}

// ===== Admin Groups API =====
export const adminGroupsApi = {
  list: () => adminApi.get('/groups'),
  get: (id: number) => adminApi.get(`/groups/${id}`),
  create: (data: { name: string; description?: string; icon?: string }) =>
    adminApi.post('/groups', data),
  update: (id: number, data: { name?: string; description?: string; icon?: string; status?: string }) =>
    adminApi.put(`/groups/${id}`, data),
  delete: (id: number) => adminApi.delete(`/groups/${id}`),
}

// ===== Admin APIs API =====
export const adminApisApi = {
  list: (params?: { group_id?: number; keyword?: string; status?: string; page?: number; page_size?: number }) =>
    adminApi.get('/apis', { params }),
  get: (id: number) => adminApi.get(`/apis/${id}`),
  create: (data: {
    name: string
    group_id?: number
    description?: string
    version?: string
    category?: string
    tags?: string[]
    auth_type?: string
    base_url?: string
    endpoint_path?: string
    request_method?: string
  }) => adminApi.post('/apis', data),
  update: (id: number, data: Partial<{
    name: string
    group_id: number
    description: string
    version: string
    category: string
    tags: string[]
    auth_type: string
    base_url: string
    endpoint_path: string
    request_method: string
  }>) => adminApi.put(`/apis/${id}`, data),
  delete: (id: number) => adminApi.delete(`/apis/${id}`),
  publish: (id: number) => adminApi.post(`/apis/${id}/publish`),
  deprecate: (id: number) => adminApi.post(`/apis/${id}/deprecate`),
  offline: (id: number) => adminApi.post(`/apis/${id}/offline`),
}

// ===== Admin Plans API =====
export const adminPlansApi = {
  list: (params?: { group_id?: number }) => adminApi.get('/plans', { params }),
  get: (id: number) => adminApi.get(`/plans/${id}`),
  create: (data: {
    group_id: number
    name: string
    description?: string
    pricing_type?: string
    price?: number
    billing_cycle?: string
    quota_daily?: number
    quota_monthly?: number
    qps_limit?: number
    trial_days?: number
  }) => adminApi.post('/plans', data),
  update: (id: number, data: Partial<{
    name: string
    description: string
    pricing_type: string
    price: number
    billing_cycle: string
    quota_daily: number
    quota_monthly: number
    qps_limit: number
    trial_days: number
    is_active: boolean
  }>) => adminApi.put(`/plans/${id}`, data),
  delete: (id: number) => adminApi.delete(`/plans/${id}`),
}

// ===== Admin Users API =====
export const adminUsersApi = {
  list: (params?: { keyword?: string; is_active?: boolean; page?: number; page_size?: number }) =>
    adminApi.get('/users', { params }),
  get: (id: number) => adminApi.get(`/users/${id}`),
  enable: (id: number) => adminApi.post(`/users/${id}/enable`),
  disable: (id: number) => adminApi.post(`/users/${id}/disable`),
  getSubscriptions: (userId: number) => adminApi.get(`/users/${userId}/subscriptions`),
}

// ===== Admin Stats API =====
export const adminStatsApi = {
  getOverview: () => {
    console.log('[DEBUG API] getOverview called')
    return adminApi.get('/stats/overview')
  },
  getDailyStats: (days?: number) => {
    console.log('[DEBUG API] getDailyStats called, days:', days)
    return adminApi.get('/stats/daily', { params: { days } })
  },
  getTopApis: (limit?: number) => adminApi.get('/stats/top-apis', { params: { limit } }),
  getCallLogs: (params?: { page?: number; page_size?: number }) => adminApi.get('/stats/call-logs', { params }),
}

// ===== API Definition API (别名) =====
export const apiDefApi = adminApisApi

// ===== Stats API =====
export const statsApi = adminStatsApi

// ===== User API =====
export const userApi = {
  updateMe: (data: { email?: string; full_name?: string }) => adminApi.put('/users/me', data),
  updatePassword: (data: { old_password: string; new_password: string }) => adminApi.put('/users/me/password', data),
}

// ===== Admin Transactions API =====
export const adminTransactionsApi = {
  list: (params?: {
    page?: number
    page_size?: number
    user_id?: number
    type?: string
    status?: string
    start_date?: string
    end_date?: string
  }) => adminApi.get('/transactions', { params }),
  get: (id: number) => adminApi.get(`/transactions/${id}`),
  getSummary: (days?: number) => adminApi.get('/transactions/statistics/summary', { params: { days } }),
}

// ===== Admin Payments API =====
export const adminPaymentsApi = {
  list: (params?: {
    page?: number
    page_size?: number
    user_id?: number
    status?: string
    payment_method?: string
    start_date?: string
    end_date?: string
  }) => adminApi.get('/payments', { params }),
  get: (order_id: string) => adminApi.get(`/payments/${order_id}`),
  getSummary: (days?: number) => adminApi.get('/payments/statistics/summary', { params: { days } }),
}

// ===== Admin Balance API =====
export const adminBalanceApi = {
  getStats: () => adminApi.get('/balance-stats'),
  getTopUpUsers: (limit?: number) => adminApi.get('/balance-stats/top-up', { params: { limit } }),
  getTopConsumeUsers: (limit?: number) => adminApi.get('/balance-stats/top-consume', { params: { limit } }),
}