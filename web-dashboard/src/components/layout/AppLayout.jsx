import { Layout } from 'antd';
import AppSidebar from './AppSidebar';
import AppHeader from './AppHeader';

const { Content } = Layout;

/**
 * Main authenticated layout — sidebar + header + content area.
 * Wraps all protected dashboard pages.
 */
const AppLayout = ({ children }) => (
  <Layout style={{ minHeight: '100vh' }}>
    <AppSidebar />
    <Layout>
      <AppHeader />
      <Content
        style={{
          margin: '24px',
          padding: '24px',
          background: '#fff',
          borderRadius: 8,
          minHeight: 'calc(100vh - 64px - 48px)',
        }}
      >
        {children}
      </Content>
    </Layout>
  </Layout>
);

export default AppLayout;
