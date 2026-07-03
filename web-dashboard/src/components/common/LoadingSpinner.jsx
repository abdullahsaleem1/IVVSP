import { Spin } from 'antd';

const LoadingSpinner = ({ tip = 'Loading...' }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '200px',
    }}
  >
    <Spin size="large" tip={tip} />
  </div>
);

export default LoadingSpinner;
