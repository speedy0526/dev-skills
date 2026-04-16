import { create } from 'zustand'
import type { User } from '@/types'
import { adminAuthApi } from '@/utils'

interface AdminUser {
  id: number
  username: string
  email: string
  full_name?: string
  role: string
  is_active: boolean
}

interface AuthState {
  user: AdminUser | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  login: (username: string, password: string) => Promise<void>
  logout: () => void
  register: (data: { username: string; email: string; password: string; full_name?: string }) => Promise<void>
  fetchUser: () => Promise<void>
  clearError: () => void
}

const getStoredAuth = () => {
  try {
    const token = localStorage.getItem('admin_token')
    const userStr = localStorage.getItem('admin_user')
    const user = userStr ? JSON.parse(userStr) : null
    return { token, user, isAuthenticated: !!(token && user) }
  } catch {
    return { token: null, user: null, isAuthenticated: false }
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  ...getStoredAuth(),
  isLoading: false,
  error: null,

  login: async (username: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      const response = await adminAuthApi.login(username, password)
      console.log('[DEBUG login] response:', response)
      console.log('[DEBUG login] response.data:', response.data)
      const { access_token } = response.data || {}

      if (!access_token) {
        console.error('[DEBUG login] No access_token in response:', response.data)
        throw new Error('No access token received')
      }

      localStorage.setItem('admin_token', access_token)

      let user: AdminUser | null = null
      try {
        const userResponse = await adminAuthApi.getMe()
        user = userResponse.data
        localStorage.setItem('admin_user', JSON.stringify(user))
      } catch {
        user = {
          id: 0,
          username: username,
          email: '',
          full_name: username,
          role: 'admin',
          is_active: true,
        }
        localStorage.setItem('admin_user', JSON.stringify(user))
      }

      set({
        token: access_token,
        user,
        isAuthenticated: true,
        error: null
      })
    } catch (error: any) {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_user')
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: error.response?.data?.detail || error.message || '登录失败，请检查用户名和密码'
      })
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  logout: () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    set({ user: null, token: null, isAuthenticated: false })
  },

  register: async (data: { username: string; email: string; password: string; full_name?: string }) => {
    set({ isLoading: true, error: null })
    try {
      await adminAuthApi.register(data)
      // 注册成功后自动登录
      await useAuthStore.getState().login(data.username, data.password)
    } catch (error: any) {
      set({ error: error.response?.data?.detail || '注册失败' })
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  fetchUser: async () => {
    try {
      const response = await adminAuthApi.getMe()
      const user = response.data
      localStorage.setItem('admin_user', JSON.stringify(user))
      set({ user, isAuthenticated: true })
    } catch {
      set({ user: null, isAuthenticated: false })
      throw new Error('Failed to fetch user')
    }
  },

  clearError: () => set({ error: null }),
}))