import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, SafetyOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import useAuthStore from '../../store/authStore';

const { Title, Text } = Typography;

/** Maps user role → post-login redirect path */
const ROLE_REDIRECT = {
  super_admin: '/super-admin/dashboard',
  zone_admin: '/zone-admin/dashboard',
  officer: '/officer/dashboard',
  citizen: '/unauthorized', // Citizens use the mobile app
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
      message.error(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #001529 0%, #003a70 100%)',
      }}
    >
      {/* Decorative background circles */}
      <div style={{
        position: 'absolute', top: '10%', left: '5%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(22, 119, 255, 0.08)',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '5%',
        width: 200, height: 200, borderRadius: '50%',
        background: 'rgba(22, 119, 255, 0.06)',
      }} />

      <Card
        style={{
          width: 420,
          borderRadius: 16,
          boxShadow: '0 24px 48px rgba(0,0,0,0.4)',
          border: 'none',
          zIndex: 1,
        }}
        bodyStyle={{ padding: '40px 40px 32px' }}
      >
        {/* Logo/Brand */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 56, height: 56, borderRadius: 14,
            background: 'linear-gradient(135deg, #1677ff, #0050b3)',
            marginBottom: 16,
          }}>
            <SafetyOutlined style={{ fontSize: 28, color: '#fff' }} />
          </div>
          <Title level={3} style={{ margin: 0, color: '#001529', fontWeight: 700 }}>IVVSP</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>
            Intelligent Vehicle Verification Platform
          </Text>
        </div>

        <Form
          form={form}
          onFinish={handleLogin}
          layout="vertical"
          requiredMark={false}
          size="large"
        >
          <Form.Item
            name="email"
            label={<span style={{ fontWeight: 500 }}>Email Address</span>}
            rules={[
              { required: true, message: 'Email is required' },
              { type: 'email', message: 'Enter a valid email address' },
            ]}
          >
            <Input
              id="login-email"
              prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="admin@ivvsp.gov.pk"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span style={{ fontWeight: 500 }}>Password</span>}
            rules={[{ required: true, message: 'Password is required' }]}
          >
            <Input.Password
              id="login-password"
              prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="Enter your password"
            />
          </Form.Item>

          <Button
            id="login-submit"
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            style={{
              height: 48,
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 15,
              marginTop: 8,
              background: 'linear-gradient(135deg, #1677ff, #0050b3)',
              border: 'none',
            }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>
        </Form>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            This system is restricted to authorized personnel only.
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default Login;
