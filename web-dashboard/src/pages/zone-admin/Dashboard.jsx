import { Row, Col, Card, Statistic, Table, Tag, Typography } from 'antd';
import { VideoCameraOutlined, AlertOutlined, FileOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const SAMPLE_DETECTIONS = [
  { key: 1, plate: 'LHR-4421', zone: 'Zone B', status: 'Clear', time: '11:10 AM' },
  { key: 2, plate: 'ISB-2233', zone: 'Zone B', status: 'Watchlist Hit', time: '10:55 AM' },
];

const COLUMNS = [
  { title: 'License Plate', dataIndex: 'plate', render: (p) => <Text strong>{p}</Text> },
  { title: 'Zone', dataIndex: 'zone' },
  {
    title: 'Status', dataIndex: 'status',
    render: (s) => <Tag color={s === 'Clear' ? 'success' : 'warning'}>{s}</Tag>,
  },
  { title: 'Time', dataIndex: 'time' },
];

const ZoneAdminDashboard = () => (
  <div>
    <Title level={4} style={{ marginBottom: 24 }}>Zone Overview</Title>
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={8}>
        <Card hoverable>
          <Statistic title="Zone Cameras" value={4}
            prefix={<VideoCameraOutlined style={{ color: '#52c41a' }} />}
            valueStyle={{ color: '#52c41a' }} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card hoverable>
          <Statistic title="Zone Alerts" value={2}
            prefix={<AlertOutlined style={{ color: '#ff4d4f' }} />}
            valueStyle={{ color: '#ff4d4f' }} />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card hoverable>
          <Statistic title="Open Cases" value={1}
            prefix={<FileOutlined style={{ color: '#faad14' }} />}
            valueStyle={{ color: '#faad14' }} />
        </Card>
      </Col>
    </Row>
    <Card title="Zone Detections">
      <Table dataSource={SAMPLE_DETECTIONS} columns={COLUMNS} pagination={false} size="middle" />
    </Card>
  </div>
);

export default ZoneAdminDashboard;
