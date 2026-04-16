export interface User {
  id: number
  username: string
  email: string
  full_name?: string
  role: string
  is_active: boolean
}

// 终端用户（注册用户/消费方）
export interface EndUser {
  id: number
  username: string
  email: string
  phone?: string
  full_name?: string
  balance: number
  is_active: boolean
  created_at: string
}

// 用户订阅
export interface UserSubscription {
  id: number
  app: {
    id: number
    name: string
    status: string
    description?: string
  }
  plan: {
    id: number
    name: string
    price: number
    quota_daily?: number
    quota_monthly: number
    billing_cycle: string
  }
  status: string
  started_at: string
  expires_at?: string
  created_at: string
}

export interface UserSubscriptionsResponse {
  items: UserSubscription[]
  total: number
}

export interface StatsOverview {
  total_apis: number
  active_apis: number
  total_users: number
  total_subscriptions: number
  total_calls: number
  total_errors: number
  today_calls: number
}

export interface DailyStats {
  date: string
  calls: number
  call_count: number
  error_count: number
  avg_response_time: number
  new_subscriptions: number
}

export interface APIStats {
  api_id: number
  api_name: string
  call_count: number
  total_calls: number
  error_rate: number
}

export interface CallLog {
  id: number
  api_id: number
  api_name: string
  app_id: number
  app_name: string
  status_code: number
  response_time: number
  created_at: string
}

export interface SubscriptionPlan {
  id: number
  name: string
  price: number
  quota_daily: number
  quota_monthly: number
  qps_limit: number
  trial_days: number
}

export interface APIGroup {
  id: number
  name: string
  description?: string
}

export interface APIDefinition {
  id: number
  name: string
  description?: string
  version?: string
  status: string
  category?: string
  auth_type?: string
  base_url?: string
  endpoint_path?: string
  group_id: number
  group_name?: string
  view_count: number
  call_count: number
  error_count?: number
  tags?: string[]
  created_at?: string
  updated_at?: string
  published_at?: string
}