// src/pages/Unauthorized.jsx
import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();
  return (
    <Result
      status="403"
      title="403"
      subTitle="Sorry, you are not authorized to view this page."
      extra={<Button type="primary" onClick={() => navigate('/login')}>Back to Login</Button>}
    />
  );
};

export default Unauthorized;