import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Form, Input, Button, Card, App } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons'
import { useAuthStore } from '@/stores/authStore'

const Register: React.FC = () => {
  const navigate = useNavigate()
  const { register, isLoading } = useAuthStore()
  const { message: antMessage } = App.useApp()

  const onFinish = async (values: {
    username: string
    email: string
    password: string
    phone?: string
  }) => {
    try {
      await register(values)
      antMessage.success('注册成功')
      navigate('/portal/market')
    } catch (err: any) {
      antMessage.error(err.response?.data?.detail || '注册失败')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/portal/market" className="inline-flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">API</span>
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mt-4 mb-2">创建账号</h1>
          <p className="text-gray-500">加入 API 市场，开始使用优质API</p>
        </div>

        <Card className="shadow-xl rounded-2xl border-0">
          <Form
            name="register"
            onFinish={onFinish}
            layout="vertical"
            requiredMark={false}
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
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: '请确认密码' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve()
                    }
                    return Promise.reject(new Error('两次输入的密码不一致'))
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="确认密码"
                className="!rounded-lg !h-12"
              />
            </Form.Item>

            <Form.Item className="!mb-0">
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={isLoading}
                className="!h-12 !text-base !font-medium !rounded-lg"
              >
                注册
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center mt-6 pt-6 border-t border-gray-100">
            <span className="text-gray-500">已有账号？</span>
            <Link to="/login" className="text-blue-500 hover:text-blue-600 font-medium ml-1">
              立即登录
            </Link>
          </div>
        </Card>

        <p className="text-center text-gray-400 text-sm mt-6">
          注册即表示同意我们的服务条款和隐私政策
        </p>
      </div>
    </div>
  )
}

export default Register
