import React, { useState } from 'react'
import { Form, Input, Button, Card, App } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

const Register: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { register } = useAuthStore()
  const { message: antMessage } = App.useApp()

  const onFinish = async (values: { username: string; email: string; password: string; full_name?: string }) => {
    setLoading(true)
    try {
      await register(values)
      antMessage.success('注册成功')
      navigate('/admin/dashboard')
    } catch (error: any) {
      antMessage.error(error.response?.data?.detail || '注册失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-cyan-100 opacity-50 blur-3xl" />
      </div>

      <Card
        className="w-full max-w-md shadow-xl border-0"
        style={{
          borderRadius: 16,
          boxShadow: '0 20px 60px rgba(24, 144, 255, 0.15)',
        }}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 mb-4 shadow-lg">
            <span className="text-white text-2xl font-bold">A</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">注册账号</h1>
          <p className="text-gray-500 mt-1">创建您的API市场账号</p>
        </div>

        <Form
          name="register"
          onFinish={onFinish} 
          autoComplete="off"
        >
          <Form.Item
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 3, message: '用户名至少3个字符' },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="用户名"
              className="!rounded-lg !h-12"
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' },
            ]}
          >
            <Input
              prefix={<MailOutlined className="text-gray-400" />}
              placeholder="邮箱"
              className="!rounded-lg !h-12"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码至少6个字符' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="密码"
              className="!rounded-lg !h-12"
            />
          </Form.Item>

          <Form.Item
            name="full_name"
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="姓名（可选）"
              className="!rounded-lg !h-12"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="!w-full !h-12 !rounded-lg"
              style={{
                background: 'linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)',
                border: 'none',
              }}
            >
              注册
            </Button>
          </Form.Item>

          <div className="text-center text-gray-500 text-sm">
            已有账号？<Link to="/login" className="text-blue-500 hover:text-blue-600">立即登录</Link>
          </div>
        </Form>
      </Card>
    </div>
  )
}

export default Register