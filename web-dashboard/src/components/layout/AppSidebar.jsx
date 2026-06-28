import sidebarLogo from '../../assets/sidebar-logo.png';
import { Menu, Layout } from 'antd';
import {
  DashboardOutlined, VideoCameraOutlined, AlertOutlined,
  FileSearchOutlined, UnorderedListOutlined, SettingOutlined, AuditOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { useState } from 'react';

const { Sider } = Layout;

const MENU_BY_ROLE = {
  super_admin: [
    { key: '/super-admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/super-admin/live-monitor', icon: <VideoCameraOutlined />, label: 'Live Monitor' },
    { key: '/super-admin/alerts', icon: <AlertOutlined />, label: 'Alerts' },
    { key: '/super-admin/cases', icon: <FileSearchOutlined />, label: 'Cases' },
    { key: '/super-admin/watchlist', icon: <UnorderedListOutlined />, label: 'Watchlist' },
    { key: '/super-admin/zones', icon: <SettingOutlined />, label: 'Zones & Devices' },
    { key: '/super-admin/audit-logs', icon: <AuditOutlined />, label: 'Audit Logs' },
  ],
  zone_admin: [
    { key: '/zone-admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/zone-admin/live-monitor', icon: <VideoCameraOutlined />, label: 'Live Monitor' },
    { key: '/zone-admin/alerts', icon: <AlertOutlined />, label: 'Alerts' },
    { key: '/zone-admin/cases', icon: <FileSearchOutlined />, label: 'Cases' },
    { key: '/zone-admin/watchlist', icon: <UnorderedListOutlined />, label: 'Watchlist' },
  ],
  officer: [
    { key: '/officer/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/officer/cases', icon: <FileSearchOutlined />, label: 'My Cases' },
  ],
};

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const menuItems = MENU_BY_ROLE[user?.role] || [];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
      style={{ background: 'linear-gradient(180deg, #001529 0%, #000d1f 100%)', minHeight: '100vh' }}
    >
      <div style={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: collapsed ? 0 : 10,
        borderBottom: '1px solid #ffffff15',
      }}>
        <img src={sidebarLogo} alt="IVVSP logo" style={{ height: 32, width: 50 }} />
        {!collapsed && (
          <span style={{
            color: '#ffffff',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 0.5,
          }}>
            IVVSP
          </span>
        )}
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ background: '#001529' }}
      />
    </Sider>
  );
};

export default AppSidebar;