import logo from '../../assets/logo.png';
import { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';

const ROLE_REDIRECT = {
  super_admin: '/super-admin/dashboard',
  zone_admin: '/zone-admin/dashboard',
  officer: '/officer/dashboard',
};

const Login = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (values) => {
    setLoading(true);
    try {
      const res = await authAPI.login(values);
      const { user, accessToken, refreshToken } = res.data.data;
      setAuth(user, accessToken, refreshToken);
      message.success(`Welcome back, ${user.name}!`);
      navigate(ROLE_REDIRECT[user.role] || '/');
    } catch (err) {
      message.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #001529 0%, #002a52 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 64px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <img src={logo} alt="IVVSP logo" style={{ width: 90, marginBottom: 32 }} />
          <h1 style={{ color: '#fff', fontSize: 36, fontWeight: 700, margin: 0, lineHeight: 1.3 }}>
            Intelligent Vehicle<br />Verification & Surveillance
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, marginTop: 16, maxWidth: 420 }}>
            Real-time monitoring, alerts, and case management for zone and field operations.
          </p>
        </div>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 360 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: '#000000d9', marginBottom: 4 }}>Sign in</h2>
          <p style={{ color: '#8c8c8c', marginBottom: 32 }}>Enter your credentials to access the dashboard.</p>

          <Form form={form} onFinish={handleLogin} layout="vertical">
            <Form.Item name="email" label="Email address" rules={[{ required: true, message: 'Email is required' }, { type: 'email', message: 'Enter a valid email' }]}>
              <Input placeholder="you@ivvsp.gov" size="large" />
            </Form.Item>
            <Form.Item name="password" label="Password" rules={[{ required: true, message: 'Password is required' }]}>
              <Input.Password placeholder="••••••••" size="large" />
            </Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={loading} style={{ height: 44, fontWeight: 600 }}>
              Sign in
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
