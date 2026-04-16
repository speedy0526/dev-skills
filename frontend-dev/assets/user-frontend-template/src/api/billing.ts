import client from '@/utils/auth'

// 交易记录类型
export interface Transaction {
  id: number
  type: 'recharge' | 'consume' | 'refund' | 'subscription'
  amount: number
  balance_before: number
  balance_after: number
  detail?: string
  order_id?: string
  status: string
  created_at: string
}

// 账户余额
export interface Balance {
  balance: number
  total_recharge: number
  total_consume: number
  total_refund: number
}

// 统计数据
export interface DailyStat {
  date: string
  recharge: number
  consume: number
  refund: number
}

export interface Statistics {
  daily_stats: DailyStat[]
}

// 充值记录
export interface RechargeRecord {
  id: number
  order_id: string
  amount: number
  payment_method: 'wechat' | 'alipay'
  status: string
  paid_at?: string
  created_at: string
}

export interface RechargeListResponse {
  total: number
  items: RechargeRecord[]
}

export interface TransactionListResponse {
  total: number
  items: Transaction[]
}

// 账单API
export const billingApi = {
  // 获取账户余额
  getBalance: () => client.get<Balance>('/balance'),

  // 获取余额统计报表
  getStatistics: (days: number = 30) =>
    client.get<Statistics>('/balance/statistics', { params: { days } }),

  // 获取交易记录列表
  getTransactions: (params?: {
    page?: number
    page_size?: number
    type?: string
    status?: string
    start_date?: string
    end_date?: string
  }) => client.get<TransactionListResponse>('/transactions', { params }),

  // 获取单条交易记录
  getTransaction: (id: number) =>
    client.get<Transaction>(`/transactions/${id}`),
}

// 充值API
export const rechargeApi = {
  // 创建充值订单
  createRecharge: (data: { amount: number; payment_method: string }) =>
    client.post('/recharge', data),

  // 查询充值订单状态
  getRechargeStatus: (order_id: string) =>
    client.get(`/recharge/${order_id}/status`),

  // 获取充值记录列表
  getRechargeRecords: (params?: { page?: number; page_size?: number }) =>
    client.get<RechargeListResponse>('/recharge/records', { params }),
}