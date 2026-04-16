import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, App as AntApp, Spin } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import UserLayout from '@/components/UserLayout'
import Login from '@/pages/Auth/Login'
import Register from '@/pages/Auth/Register'
import Market from '@/pages/Market'
import APIDetail from '@/pages/Detail'
import Subscriptions from '@/pages/Subscriptions'
import Console from '@/pages/Console'
import Apps from '@/pages/Apps'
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

const checkAuth = () => {
  const token = localStorage.getItem('user_token')
  const user = localStorage.getItem('user')
  return { isAuthenticated: !!(token && user) }
}

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isReady, setIsReady] = useState(false)
  const [isAuthed, setIsAuthed] = useState(false)
  const { isAuthenticated, token } = useAuthStore()

  useEffect(() => {
    const { isAuthenticated: localAuth } = checkAuth()
    setIsAuthed(localAuth)
    setIsReady(true)
  }, [])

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
            colorPrimary: '#3b82f6',
            colorSuccess: '#10b981',
            colorWarning: '#f59e0b',
            colorError: '#ef4444',
            borderRadius: 8,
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
                    <UserLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/portal/market" replace />} />
                <Route path="portal/market" element={<Market />} />
                <Route path="portal/detail/:id" element={<APIDetail />} />
                <Route path="portal/subscriptions" element={<Subscriptions />} />
                <Route path="portal/console" element={<Console />} />
                <Route path="portal/apps" element={<Apps />} />
                <Route path="portal/billing" element={<Billing />} />
                <Route path="portal/payments" element={<Payments />} />
              </Route>

              <Route path="*" element={<Navigate to="/portal/market" replace />} />
            </Routes>
          </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </QueryClientProvider>
  )
}

export default App
