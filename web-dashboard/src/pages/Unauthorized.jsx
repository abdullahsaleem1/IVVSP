import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const ROLE_HOME = {
  super_admin: '/super-admin/dashboard',
  zone_admin: '/zone-admin/dashboard',
  officer: '/officer/dashboard',
};

const Unauthorized = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f0f2f5',
    }}>
      <Result
        status="403"
        title="403 — Access Denied"
        subTitle={
          user
            ? `Your role (${user.role}) does not have permission to access this page. Citizens must use the mobile app.`
            : 'You are not authorized to access this page.'
        }
        extra={[
          user ? (
            <Button
              key="home"
              type="primary"
              onClick={() => navigate(ROLE_HOME[user.role] || '/login')}
            >
              Go to My Dashboard
            </Button>
          ) : (
            <Button key="login" type="primary" onClick={() => navigate('/login')}>
              Back to Login
            </Button>
          ),
        ]}
      />
    </div>
  );
};

export default Unauthorized;
