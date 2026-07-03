import { Layout, Button, Space, Avatar, Dropdown, Badge, Typography } from 'antd';
import {
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { authAPI } from '../../services/api';
import { message } from 'antd';

const { Header } = Layout;
const { Text } = Typography;

/** Human-readable role labels */
const ROLE_LABELS = {
  super_admin: 'Super Admin',
  zone_admin: 'Zone Admin',
  officer: 'Officer',
  citizen: 'Citizen',
};

const AppHeader = () => {
  const { user, refreshToken, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authAPI.logout(refreshToken);
    } catch {
      // Even if the API call fails, clear local auth
    }
    clearAuth();
    message.success('Logged out successfully');
    navigate('/login');
  };

  const menuItems = [
    {
      key: 'role',
      label: (
        <Text type="secondary" style={{ fontSize: 12 }}>
          {ROLE_LABELS[user?.role] || 'Unknown Role'}
        </Text>
      ),
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      onClick: () => {},
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Header
      style={{
        background: '#fff',
        padding: '0 24px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 1px 4px rgba(0,21,41,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Left — breadcrumb placeholder */}
      <div>
        <Text strong style={{ fontSize: 15, color: '#001529' }}>
          IVVSP Control Center
        </Text>
      </div>

      {/* Right — notifications + user dropdown */}
      <Space size={16} align="center">
        <Badge count={3} size="small">
          <Button
            id="header-notifications"
            type="text"
            shape="circle"
            icon={<BellOutlined style={{ fontSize: 18 }} />}
          />
        </Badge>

        <Dropdown
          menu={{ items: menuItems }}
          placement="bottomRight"
          trigger={['click']}
        >
          <Space
            id="header-user-menu"
            style={{ cursor: 'pointer' }}
            align="center"
          >
            <Avatar
              style={{ backgroundColor: '#1677ff', cursor: 'pointer' }}
              icon={<UserOutlined />}
              size={36}
            />
            <div style={{ lineHeight: 1.3 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#001529' }}>
                {user?.name || 'User'}
              </div>
              <div style={{ fontSize: 11, color: '#8c8c8c' }}>
                {ROLE_LABELS[user?.role] || ''}
              </div>
            </div>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default AppHeader;
