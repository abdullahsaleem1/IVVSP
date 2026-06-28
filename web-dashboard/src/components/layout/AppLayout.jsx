import { Layout } from 'antd';
import AppSidebar from './AppSidebar';
import AppHeader from './AppHeader';

const { Content } = Layout;

const AppLayout = ({ children }) => (
  <Layout style={{ minHeight: '100vh' }}>
    <AppSidebar />
    <Layout>
      <AppHeader />
      <Content style={{ margin: 24, padding: 24, background: '#f0f2f5' }}>
        {children}
      </Content>
    </Layout>
  </Layout>
);

export default AppLayout;