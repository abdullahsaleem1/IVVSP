import { Row, Col, Card, Statistic, Table, Tag, Typography, Space } from 'antd';
import {
  VideoCameraOutlined,
  AlertOutlined,
  FileOutlined,
  EyeOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

const SAMPLE_DETECTIONS = [
  { key: 1, plate: 'LHR-1234', zone: 'Zone A', status: 'Clear', confidence: '98%', time: '10:32 AM' },
  { key: 2, plate: 'ISB-5678', zone: 'Zone B', status: 'Watchlist Hit', confidence: '94%', time: '10:28 AM' },
  { key: 3, plate: 'KHI-9012', zone: 'Zone C', status: 'Clear', confidence: '97%', time: '10:21 AM' },
  { key: 4, plate: 'RWP-3456', zone: 'Zone A', status: 'Stolen', confidence: '99%', time: '10:15 AM' },
];

const STATUS_COLORS = {
  Clear: 'success',
  'Watchlist Hit': 'warning',
  Stolen: 'error',
};

const COLUMNS = [
  { title: 'License Plate', dataIndex: 'plate', key: 'plate', render: (p) => <Text strong>{p}</Text> },
  { title: 'Zone', dataIndex: 'zone', key: 'zone' },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (s) => <Tag color={STATUS_COLORS[s] || 'default'}>{s}</Tag>,
  },
  { title: 'Confidence', dataIndex: 'confidence', key: 'confidence' },
  { title: 'Time', dataIndex: 'time', key: 'time' },
  {
    title: 'Action',
    key: 'action',
    render: () => (
      <a><EyeOutlined /> View</a>
    ),
  },
];

const SuperAdminDashboard = () => (
  <div>
    <Title level={4} style={{ marginBottom: 24 }}>System Overview</Title>

    {/* Stat Cards */}
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={6}>
        <Card hoverable>
          <Statistic
            title="Cameras Online"
            value={12}
            prefix={<VideoCameraOutlined style={{ color: '#52c41a' }} />}
            valueStyle={{ color: '#52c41a' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card hoverable>
          <Statistic
            title="Active Alerts"
            value={5}
            prefix={<AlertOutlined style={{ color: '#ff4d4f' }} />}
            valueStyle={{ color: '#ff4d4f' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card hoverable>
          <Statistic
            title="Open Cases"
            value={3}
            prefix={<FileOutlined style={{ color: '#faad14' }} />}
            valueStyle={{ color: '#faad14' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={6}>
        <Card hoverable>
          <Statistic
            title="Watchlist Entries"
            value={28}
            valueStyle={{ color: '#1677ff' }}
          />
        </Card>
      </Col>
    </Row>

    {/* Recent Detections Table */}
    <Card
      title={
        <Space>
          <span>Recent Detections</span>
          <Tag color="processing">Live</Tag>
        </Space>
      }
    >
      <Table
        dataSource={SAMPLE_DETECTIONS}
        columns={COLUMNS}
        pagination={false}
        size="middle"
      />
    </Card>
  </div>
);

export default SuperAdminDashboard;
