import { Card, Table, Tag, Typography, Row, Col, Statistic } from 'antd';
import { FileOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const SAMPLE_CASES = [
  { key: 1, caseId: 'CASE-001', plate: 'RWP-3456', type: 'Stolen', status: 'Assigned', date: '2024-06-20' },
  { key: 2, caseId: 'CASE-002', plate: 'ISB-5678', type: 'Watchlist', status: 'In Progress', date: '2024-06-19' },
];

const STATUS_COLORS = { Assigned: 'blue', 'In Progress': 'processing', Resolved: 'success' };

const COLUMNS = [
  { title: 'Case ID', dataIndex: 'caseId', render: (id) => <Text strong>{id}</Text> },
  { title: 'Plate', dataIndex: 'plate' },
  { title: 'Type', dataIndex: 'type' },
  { title: 'Status', dataIndex: 'status', render: (s) => <Tag color={STATUS_COLORS[s]}>{s}</Tag> },
  { title: 'Date', dataIndex: 'date' },
];

const OfficerDashboard = () => (
  <div>
    <Title level={4} style={{ marginBottom: 24 }}>My Cases</Title>
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12}>
        <Card hoverable>
          <Statistic title="Assigned Cases" value={2}
            prefix={<FileOutlined style={{ color: '#faad14' }} />}
            valueStyle={{ color: '#faad14' }} />
        </Card>
      </Col>
      <Col xs={24} sm={12}>
        <Card hoverable>
          <Statistic title="Resolved This Week" value={1}
            prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
            valueStyle={{ color: '#52c41a' }} />
        </Card>
      </Col>
    </Row>
    <Card title="Assigned Cases">
      <Table dataSource={SAMPLE_CASES} columns={COLUMNS} pagination={false} size="middle" />
    </Card>
  </div>
);

export default OfficerDashboard;
