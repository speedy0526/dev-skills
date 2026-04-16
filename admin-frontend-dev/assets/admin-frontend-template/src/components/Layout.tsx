import React, { useState } from 'react'
import { Layout as AntLayout, Menu, Avatar, Dropdown, Button, theme } from 'antd'
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom'
import {
  DashboardOutlined,
  ApiOutlined,
  ShopOutlined,
  BarChartOutlined,
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  WalletOutlined,
  CreditCardOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '@/stores/authStore'

const { Header, Sider, Content } = AntLayout

const Layout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuthStore()
  const { token } = theme.useToken()

  const menuItems = [
    {
      key: '/admin/dashboard',
      icon: <DashboardOutlined />,
      label: <Link to="/admin/dashboard">仪表盘</Link>,
    },
    {
      key: '/admin/apis',
      icon: <ApiOutlined />,
      label: <Link to="/admin/apis">API管理</Link>,
    },
    {
      key: '/admin/subscriptions',
      icon: <ShopOutlined />,
      label: <Link to="/admin/subscriptions">订阅管理</Link>,
    },
    {
      key: '/admin/users',
      icon: <UserOutlined />,
      label: <Link to="/admin/users">用户管理</Link>,
    },
    {
      key: '/admin/billing',
      icon: <WalletOutlined />,
      label: <Link to="/admin/billing">账单管理</Link>,
    },
    {
      key: '/admin/payments',
      icon: <CreditCardOutlined />,
      label: <Link to="/admin/payments">支付管理</Link>,
    },
    {
      key: '/admin/settings',
      icon: <SettingOutlined />,
      label: <Link to="/admin/settings">系统设置</Link>,
    },
  ]

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人信息',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ]

  const handleMenuClick = (e: { key: string }) => {
    if (e.key === 'logout') {
      logout()
      navigate('/login')
    } else if (e.key === 'profile') {
      navigate('/settings')
    }
  }

  return (
    <AntLayout className="min-h-screen">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="!bg-white"
        style={{
          boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
        }}
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-100">
          {collapsed ? (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-semibold text-gray-700 text-lg">API市场</span>
            </div>
          )}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          className="!border-none mt-2"
        />
      </Sider>

      <AntLayout>
        <Header className="!bg-white !px-4 flex items-center justify-between !h-16" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="!text-gray-600"
          />

          <Dropdown
            menu={{ items: userMenuItems, onClick: handleMenuClick }}
            placement="bottomRight"
          >
            <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
              <Avatar style={{ backgroundColor: '#1890ff' }}>
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </Avatar>
              <div className="hidden md:block">
                <div className="text-sm font-medium text-gray-700">{user?.full_name || user?.username}</div>
                <div className="text-xs text-gray-500">{user?.role === 'admin' ? '管理员' : user?.role === 'developer' ? '开发者' : '用户'}</div>
              </div>
            </div>
          </Dropdown>
        </Header>

        <Content className="p-6 bg-bg">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout