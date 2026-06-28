import { useState, useEffect } from 'react';
import { Layout, Dropdown, Avatar, Space } from 'antd';
import { UserOutlined, LogoutOutlined, DownOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { authAPI } from '../../services/api';

const { Header } = Layout;

const AppHeader = () => {
  const navigate = useNavigate();
  const { user, refreshToken, clearAuth } = useAuthStore();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = async () => {
    try {
      await authAPI.logout(refreshToken);
    } catch (err) {
      console.error('Logout request failed:', err);
    } finally {
      clearAuth();
      navigate('/login');
    }
  };

  const menuItems = [
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <Header style={{
      background: '#fff',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#52c41a',
            boxShadow: '0 0 0 0 rgba(82,196,26,0.7)',
            animation: 'pulse 2s infinite',
          }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#389e0d' }}>Live</span>
        </span>
        <span style={{ fontSize: 13, color: '#8c8c8c', fontFamily: 'ui-monospace, Consolas, monospace' }}>
          {now.toLocaleTimeString()}
        </span>
      </div>

      <Dropdown menu={{ items: menuItems }}>
        <Space style={{ cursor: 'pointer' }}>
          <Avatar icon={<UserOutlined />} />
          <span>{user?.name || 'Admin'}</span>
          <DownOutlined style={{ fontSize: 10 }} />
        </Space>
      </Dropdown>

      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(82,196,26,0.5); }
          70% { box-shadow: 0 0 0 6px rgba(82,196,26,0); }
          100% { box-shadow: 0 0 0 0 rgba(82,196,26,0); }
        }
      `}</style>
    </Header>
  );
};

export default AppHeader;
