import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/user'

const client = axios.create({
  baseURL,
  timeout: 30000,
})

// 请求拦截器 - 添加Token
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('user_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('user_token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const userAuthApi = {
  login: (username: string, password: string) =>
    client.post('/auth/login', { username, password }),

  register: (data: { username: string; email: string; password: string; phone?: string }) =>
    client.post('/auth/register', data),

  getMe: () => client.get('/auth/me'),
}

export const marketApi = {
  // API分组
  getGroups: () => client.get('/market/groups'),
  getGroup: (id: number) => client.get(`/market/groups/${id}`),

  // API列表
  getAPIs: (params?: { group_id?: number; keyword?: string; page?: number; page_size?: number }) =>
    client.get('/market/apis', { params }),

  getAPI: (id: number) => client.get(`/market/apis/${id}`),

  // 订阅计划
  getPlans: (group_id: number) => client.get(`/market/groups/${group_id}/plans`),
}

export const subscriptionApi = {
  // 我的订阅
  getMySubscriptions: () => client.get('/subscriptions'),

  getSubscription: (id: number) => client.get(`/subscriptions/${id}`),

  subscribe: (data: { plan_id: number; app_id: number }) =>
    client.post('/subscriptions', data),

  cancel: (id: number) => client.delete(`/subscriptions/${id}`),

  // 配额
  getQuota: (subscription_id: number) =>
    client.get(`/subscriptions/${subscription_id}/quota`),

  // 支付
  createPayment: (data: { plan_id: number; app_id: number; payment_method: string }) =>
    client.post('/subscriptions/payment', data),
    
  getPaymentStatus: (order_id: string) =>
    client.get(`/subscriptions/payment/${order_id}/status`),
}

export const appApi = {
  // 我的应用
  getMyApps: () => client.get('/apps'),

  createApp: (data: { name: string; ip_whitelist?: string }) =>
    client.post('/apps', data),

  getApp: (id: number) => client.get(`/apps/${id}`),

  updateApp: (id: number, data: { name?: string; ip_whitelist?: string }) =>
    client.patch(`/apps/${id}`, data),

  deleteApp: (id: number) => client.delete(`/apps/${id}`),

  // 密钥管理
  createKey: (app_id: number) => client.post(`/apps/${app_id}/keys`),

  rotateKey: (app_id: number, key_id: number) =>
    client.post(`/apps/${app_id}/keys/${key_id}/rotate`),

  revokeKey: (app_id: number, key_id: number) =>
    client.delete(`/apps/${app_id}/keys/${key_id}`),
}

export const callApi = {
  // API调用
  call: (api_id: number, data: { app_id: number; params?: Record<string, any> }) =>
    client.post(`/call/${api_id}`, data),

  // 调用历史
  getCallLogs: (params?: { app_id?: number; api_id?: number; page?: number; page_size?: number }) =>
    client.get('/call/logs', { params }),
}

export const statsApi = {
  // 我的统计
  getOverview: () => client.get('/stats/overview'),

  getDailyStats: (days: number = 7) =>
    client.get('/stats/daily', { params: { days } }),
}

export default client
