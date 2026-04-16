import { create } from 'zustand'
import type { User } from '@/types'
import { userAuthApi } from '@/utils/auth'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  login: (username: string, password: string) => Promise<void>
  register: (data: { username: string; email: string; password: string; phone?: string }) => Promise<void>
  logout: () => void
  fetchUser: () => Promise<void>
  clearError: () => void
}

const getStoredAuth = () => {
  try {
    const token = localStorage.getItem('user_token')
    const userStr = localStorage.getItem('user')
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
      const response = await userAuthApi.login(username, password)
      const { access_token } = response.data

      if (!access_token) {
        throw new Error('No access token received')
      }

      localStorage.setItem('user_token', access_token)

      let user = null
      try {
        const userResponse = await userAuthApi.getMe()
        user = userResponse.data
        localStorage.setItem('user', JSON.stringify(user))
      } catch {
        user = {
          id: 0,
          username: username,
          email: '',
          balance: 0,
          created_at: new Date().toISOString()
        }
        localStorage.setItem('user', JSON.stringify(user))
      }

      set({ token: access_token, user, isAuthenticated: true, error: null })
    } catch (error: any) {
      localStorage.removeItem('user_token')
      localStorage.removeItem('user')
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: error.response?.data?.detail || error.message || '登录失败'
      })
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  register: async (data: { username: string; email: string; password: string; phone?: string }) => {
    set({ isLoading: true, error: null })
    try {
      await userAuthApi.register(data)
      await get().login(data.username, data.password)
    } catch (error: any) {
      const message = error.response?.data?.detail || '注册失败'
      set({ error: message })
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  logout: () => {
    localStorage.removeItem('user_token')
    localStorage.removeItem('user')
    set({ user: null, token: null, isAuthenticated: false })
  },

  fetchUser: async () => {
    try {
      const response = await userAuthApi.getMe()
      const user = response.data
      localStorage.setItem('user', JSON.stringify(user))
      set({ user, isAuthenticated: true })
    } catch {
      set({ user: null, isAuthenticated: false })
      throw new Error('Failed to fetch user')
    }
  },

  clearError: () => set({ error: null }),
}))
