import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, App as AntApp, Spin } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import Layout from '@/components/Layout'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Dashboard from '@/pages/Dashboard'
import APIs from '@/pages/Apis'
import APIDetail from '@/pages/Apis/Detail'
import APICreate from '@/pages/Apis/Create'
import Subscriptions from '@/pages/Subscriptions'
import Settings from '@/pages/Settings'
import Users from '@/pages/Users'
import UserDetail from '@/pages/Users/Detail'
import Billing from '@/pages/Billing'
import Payments from '@/pages/Payments'
import { useAuthStore } from '@/stores/authStore'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

// 直接从 localStorage 检查认证状态
const checkAuth = (): { isAuthenticated: boolean; hasToken: boolean } => {
  const token = localStorage.getItem('admin_token')
  const user = localStorage.getItem('admin_user')
  return {
    isAuthenticated: !!token && !!user,
    hasToken: !!token
  }
}

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isReady, setIsReady] = useState(false)
  const [isAuthed, setIsAuthed] = useState(false)
  const { isAuthenticated, token } = useAuthStore()

  useEffect(() => {
    // 立即检查 localStorage
    const { isAuthenticated: localAuth } = checkAuth()
    setIsAuthed(localAuth)
    setIsReady(true)
  }, [])

  // 同步 Zustand 状态
  useEffect(() => {
    if (token && isAuthenticated) {
      setIsAuthed(true)
    }
  }, [isAuthenticated, token])

  if (!isReady) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    )
  }

  return isAuthed ? <>{children}</> : <Navigate to="/login" replace />
}

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: '#1890ff',
            colorSuccess: '#52c41a',
            colorWarning: '#faad14',
            colorError: '#f5222d',
            borderRadius: 6,
          },
        }}
      >
        <AntApp>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="admin/dashboard" element={<Dashboard />} />
                <Route path="admin/apis" element={<APIs />} />
                <Route path="admin/apis/create" element={<APICreate />} />
                <Route path="admin/apis/:id" element={<APIDetail />} />
                <Route path="admin/subscriptions" element={<Subscriptions />} />
                <Route path="admin/settings" element={<Settings />} />
                <Route path="admin/users" element={<Users />} />
                <Route path="admin/users/:id" element={<UserDetail />} />
                <Route path="admin/billing" element={<Billing />} />
                <Route path="admin/payments" element={<Payments />} />
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </QueryClientProvider>
  )
}

export default App