import React, { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Space, Button, Drawer } from 'antd'
import {
  ShopOutlined,
  UserOutlined,
  AppstoreOutlined,
  ConsoleSqlOutlined,
  LogoutOutlined,
  MenuOutlined,
  CloseOutlined,
  WalletOutlined,
  CreditCardOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '@/stores/authStore'

const { Header, Content } = Layout

const UserLayout: React.FC = () => {
  const [drawerVisible, setDrawerVisible] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const menuItems = [
    {
      key: '/portal/market',
      icon: <ShopOutlined />,
      label: 'API市场',
    },
    {
      key: '/portal/subscriptions',
      icon: <AppstoreOutlined />,
      label: '我的订阅',
    },
    {
      key: '/portal/apps',
      icon: <UserOutlined />,
      label: '开发者控制台',
    },
    {
      key: '/console',
      icon: <ConsoleSqlOutlined />,
      label: '在线测试',
    },
    {
      key: '/portal/billing',
      icon: <WalletOutlined />,
      label: '账单管理',
    },
    {
      key: '/portal/payments',
      icon: <CreditCardOutlined />,
      label: '支付管理',
    },
  ]

  const userMenuItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ]

  const handleMenuClick = (key: string) => {
    if (key === 'logout') {
      logout()
      navigate('/login')
    }
    setDrawerVisible(false)
  }

  const selectedKey = menuItems.find(item =>
    location.pathname.startsWith(item.key)
  )?.key || '/market'

  return (
    <Layout className="min-h-screen flex flex-col">
      {/* 顶部导航栏 - 全宽 */}
      <Header
        className="!bg-white !px-0"
        style={{
          height: 64,
          lineHeight: '64px',
          borderBottom: '1px solid #f0f0f0',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
        }}
      >
        <div
          className="h-full flex items-center"
          style={{ padding: '0 24px', width: '100%' }}
        >
          {/* Logo */}
          <Link to="/portal/market" className="flex items-center gap-4 shrink-0 no-underline">
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #1677ff, #0958d9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 4px rgba(22, 119, 255, 0.3)',
              }}
            >
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>API</span>
            </div>
            <span
              className="text-base font-semibold hide-mobile"
              style={{ color: '#1f1f1f', letterSpacing: '-0.01em' }}
            >
              API市场
            </span>
          </Link>

          {/* PC端导航菜单 */}
          <Menu
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={menuItems.map(item => ({
              ...item,
              label: (
                <Link to={item.key} className="no-underline">
                  {item.label}
                </Link>
              ),
            }))}
            className="!border-0 !bg-transparent hide-mobile"
            style={{ flex: 1, justifyContent: 'center' }}
          />

          {/* 用户信息 */}
          <Space className="hide-mobile ml-auto">
            <Dropdown
              menu={{
                items: userMenuItems,
                onClick: ({ key }) => handleMenuClick(key),
              }}
              placement="bottomRight"
              trigger={['click']}
            >
              <Space
                className="cursor-pointer"
                style={{
                  padding: '6px 12px',
                  borderRadius: 8,
                }}
              >
                <Avatar style={{ backgroundColor: '#1677ff' }} size="small">
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </Avatar>
                <span className="font-medium" style={{ color: '#1f1f1f' }}>
                  {user?.username}
                </span>
              </Space>
            </Dropdown>
          </Space>

          {/* 移动端菜单按钮 */}
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerVisible(true)}
            className="!flex !items-center hide-desktop"
          />
        </div>
      </Header>

      {/* 移动端抽屉菜单 */}
      <Drawer
        title={
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 6,
                background: 'linear-gradient(135deg, #1677ff, #0958d9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 11 }}>API</span>
            </div>
            <span style={{ fontSize: 16, fontWeight: 600, color: '#1f1f1f' }}>API市场</span>
          </div>
        }
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        closeIcon={<CloseOutlined />}
        width={280}
        className="mobile-drawer"
        styles={{
          header: { padding: '16px 20px', borderBottom: '1px solid #f0f0f0' },
          body: { padding: '12px 0' },
        }}
      >
        {/* 用户信息 */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f5f5f5' }}>
          <div className="flex items-center gap-3">
            <Avatar style={{ backgroundColor: '#1677ff' }} size="large">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </Avatar>
            <div>
              <div className="font-medium" style={{ color: '#1f1f1f' }}>{user?.username}</div>
              <div className="text-sm" style={{ color: 'rgba(0,0,0,0.45)' }}>用户</div>
            </div>
          </div>
        </div>

        {/* 导航菜单 */}
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems.map(item => ({
            key: item.key,
            icon: item.icon,
            label: item.label,
            onClick: () => navigate(item.key),
          }))}
          className="!border-0"
        />

        {/* 退出登录 */}
        <div style={{ padding: '16px 20px', marginTop: 'auto', borderTop: '1px solid #f5f5f5' }}>
          <Button
            danger
            block
            icon={<LogoutOutlined />}
            onClick={() => handleMenuClick('logout')}
          >
            退出登录
          </Button>
        </div>
      </Drawer>

      {/* 主内容区 */}
      <Content className="flex-1" style={{ marginTop: 64 }}>
        <div
          style={{
            maxWidth: 1168,
            margin: '0 auto',
            padding: '24px 24px',
          }}
        >
          <Outlet />
        </div>
      </Content>

      {/* 页脚 - 固定在底部 */}
      <footer
        className="shrink-0"
        style={{
          background: '#fff',
          borderTop: '1px solid #f0f0f0',
          padding: '24px 0',
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
        }}
      >
        <div
          className="text-center"
          style={{ color: 'rgba(0,0,0,0.45)', fontSize: 13 }}
        >
          API市场 © 2024
        </div>
      </footer>

      <style>{`
        .mobile-drawer .ant-drawer-body {
          display: flex;
          flex-direction: column;
          height: calc(100% - 65px);
        }
        .no-underline {
          text-decoration: none !important;
        }
        .ant-menu-item-selected {
          color: #1677ff !important;
        }
        .ant-menu-item-selected::after {
          border-bottom-color: #1677ff !important;
        }
        .ant-menu-horizontal .ant-menu-item::after {
          border-bottom: 2px solid transparent;
        }
        .ant-menu-horizontal .ant-menu-item:hover::after {
          border-bottom-color: #1677ff;
        }
      `}</style>
    </Layout>
  )
}

export default UserLayout