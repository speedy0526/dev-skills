// 用户端类型定义

export interface User {
  id: number
  username: string
  email: string
  phone?: string
  avatar_url?: string
  balance: number
  created_at: string
}

export interface App {
  id: number
  user_id: number
  name: string
  app_id: string
  app_secret: string
  status: 'active' | 'disabled'
  ip_whitelist?: string
  created_at: string
}

export interface APIGroup {
  id: number
  name: string
  description?: string
  status: 'active' | 'inactive'
  api_count: number
  created_at: string
}

export interface APIDefinition {
  id: number
  group_id: number
  group_name?: string
  name: string
  description?: string
  version: string
  status: 'draft' | 'testing' | 'active' | 'deprecated' | 'offline'
  auth_type: 'none' | 'api_key' | 'oauth'
  base_url?: string
  endpoint_path?: string
  request_method?: string
  view_count: number
  call_count: number
  created_at: string
}

export interface SubscriptionPlan {
  id: number
  group_id: number
  name: string
  description?: string
  pricing_type: 'free' | 'quota' | 'subscription'
  price: number
  billing_cycle?: 'monthly' | 'yearly'
  quota_daily?: number
  quota_monthly?: number
  trial_days?: number
  is_active: boolean
  created_at: string
}

export interface Subscription {
  id: number
  user_id: number
  app_id: number
  app_name?: string
  plan_id: number
  plan_name?: string
  api_group_id: number
  api_group_name?: string
  status: 'active' | 'expired' | 'cancelled' | 'suspended'
  started_at: string
  expires_at?: string
  created_at: string
  quota_info?: {
    daily_used: number
    daily_limit: number
    monthly_used: number
    monthly_limit: number
  }
}

export interface QuotaInfo {
  daily_used: number
  daily_limit: number
  daily_remaining: number
  monthly_used: number
  monthly_limit: number
  monthly_remaining: number
}

export interface APICallLog {
  id: number
  app_id: number
  api_id: number
  api_name?: string
  response_time: number
  status_code: number
  error_msg?: string
  created_at: string
}

export interface Transaction {
  id: number
  user_id: number
  type: 'recharge' | 'consume' | 'refund'
  amount: number
  balance_before: number
  balance_after: number
  detail: string
  created_at: string
}

// API响应类型
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
}

export interface ApiResponse<T> {
  data: T
}
