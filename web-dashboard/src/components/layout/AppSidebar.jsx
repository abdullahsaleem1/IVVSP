import { Menu, Layout } from 'antd';
import {
  DashboardOutlined,
  VideoCameraOutlined,
  AlertOutlined,
  FileSearchOutlined,
  UnorderedListOutlined,
  SettingOutlined,
  AuditOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

const { Sider } = Layout;

/** Navigation menu items per role */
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
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = MENU_BY_ROLE[user?.role] || [];

  return (
    <Sider
      collapsible
      breakpoint="lg"
      style={{ background: '#001529', minHeight: '100vh' }}
    >
      {/* Brand Logo */}
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 1,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          flexShrink: 0,
        }}
      >
        🛡️ IVVSP
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ background: '#001529', border: 'none', marginTop: 8 }}
      />
    </Sider>
  );
};

export default AppSidebar;
