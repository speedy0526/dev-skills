import { create } from 'zustand'
import type { StatsOverview, DailyStats } from '@/types'
import { adminStatsApi } from '@/utils'

interface AppState {
  overview: StatsOverview | null
  dailyStats: DailyStats[]
  isLoadingStats: boolean

  fetchOverview: () => Promise<void>
  fetchDailyStats: (days?: number) => Promise<void>
}

export const useAppStore = create<AppState>((set) => ({
  overview: null,
  dailyStats: [],
  isLoadingStats: false,

  fetchOverview: async () => {
    set({ isLoadingStats: true })
    try {
      const response = await adminStatsApi.getOverview()
      set({ overview: response.data })
    } catch (error) {
      console.error('Failed to fetch overview:', error)
    } finally {
      set({ isLoadingStats: false })
    }
  },

  fetchDailyStats: async (days = 7) => {
    console.log('[DEBUG] fetchDailyStats called, days:', days)
    try {
      const response = await adminStatsApi.getDailyStats(days)
      console.log('[DEBUG] getDailyStats response:', response)
      console.log('[DEBUG] response.data:', response.data)
      console.log('[DEBUG] response.data type:', typeof response.data, Array.isArray(response.data))
      // 确保 data 是数组
      const data = Array.isArray(response.data) ? response.data : []
      console.log('[DEBUG] setting dailyStats:', data)
      set({ dailyStats: data })
    } catch (error: any) {
      console.error('[DEBUG] Failed to fetch daily stats:', error)
      console.error('[DEBUG] error.response:', error.response)
      console.error('[DEBUG] error.response.status:', error.response?.status)
      console.error('[DEBUG] error.response.data:', error.response?.data)
      set({ dailyStats: [] })
    }
  },
}))