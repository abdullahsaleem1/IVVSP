// src/pages/super-admin/Dashboard.jsx
import { Row, Col, Card, Table, Typography } from 'antd';
import { VideoCameraOutlined, AlertOutlined, FileOutlined, UnorderedListOutlined } from '@ant-design/icons';

const { Title } = Typography;

const statCards = [
  { title: 'Cameras Online', value: 12, icon: <VideoCameraOutlined />, color: '#52c41a' },
  { title: 'Active Alerts', value: 5, icon: <AlertOutlined />, color: '#ff4d4f' },
  { title: 'Open Cases', value: 3, icon: <FileOutlined />, color: '#faad14' },
  { title: 'Watchlist Entries', value: 28, icon: <UnorderedListOutlined />, color: '#1677ff' },
];

const plateColumn = {
  title: 'Plate',
  dataIndex: 'plate',
  render: (text) => (
    <span style={{ fontFamily: 'ui-monospace, Consolas, monospace', fontWeight: 600, letterSpacing: 0.5 }}>
      {text}
    </span>
  ),
};

const recentReadsColumns = [
  plateColumn,
  { title: 'Zone', dataIndex: 'zone' },
  { title: 'Time', dataIndex: 'time', render: (t) => <span style={{ color: '#8c8c8c' }}>{t}</span> },
];

const alertsColumns = [
  {
    title: '',
    dataIndex: 'severity',
    width: 4,
    render: (sev) => (
      <div style={{
        width: 4, height: 28, borderRadius: 2,
        background: sev === 'high' ? '#ff4d4f' : '#faad14',
      }} />
    ),
  },
  plateColumn,
  { title: 'Zone', dataIndex: 'zone' },
  {
    title: 'Reason',
    dataIndex: 'reason',
    render: (reason, row) => (
      <span style={{ fontWeight: row.severity === 'high' ? 600 : 400, color: row.severity === 'high' ? '#cf1322' : '#000000d9' }}>
        {reason}
      </span>
    ),
  },
  { title: 'Time', dataIndex: 'time', render: (t) => <span style={{ color: '#8c8c8c' }}>{t}</span> },
];

const SuperAdminDashboard = () => (
  <div>
    <Title level={4} style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>System Overview</Title>
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      {statCards.map((stat) => (
        <Col span={6} key={stat.title}>
          <Card
            style={{ borderRadius: 12, borderLeft: `3px solid ${stat.color}`, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}
            bodyStyle={{ padding: 20 }}
            hoverable
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: `${stat.color}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, color: stat.color,
              }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: 13, color: '#8c8c8c', marginBottom: 2 }}>{stat.title}</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#000000d9' }}>{stat.value}</div>
              </div>
            </div>
          </Card>
        </Col>
      ))}
    </Row>

    <Row gutter={[16, 16]}>
      <Col span={10}>
        <Card
          title={<span style={{ fontSize: 16, fontWeight: 600 }}>Active Alerts</span>}
          style={{ borderRadius: 12, height: '100%' }}
        >
          <Table
            dataSource={[
              { key: 1, plate: 'ISB-5678', zone: 'Zone B', reason: 'Watchlist hit', severity: 'high', time: '10:28 AM' },
              { key: 2, plate: 'RWP-9012', zone: 'Zone C', reason: 'Reported stolen', severity: 'high', time: '09:54 AM' },
              { key: 3, plate: 'GUJ-3344', zone: 'Zone A', reason: 'Unregistered plate', severity: 'medium', time: '09:10 AM' },
            ]}
            columns={alertsColumns}
            pagination={false}
            size="small"
          />
        </Card>
      </Col>
      <Col span={14}>
        <Card
          title={<span style={{ fontSize: 16, fontWeight: 600 }}>Recent Plate Reads</span>}
          style={{ borderRadius: 12, height: '100%' }}
        >
          <Table
            dataSource={[
              { key: 1, plate: 'LHR-1234', zone: 'Zone A', time: '10:32 AM' },
              { key: 2, plate: 'LHR-7890', zone: 'Zone A', time: '10:31 AM' },
              { key: 3, plate: 'ISB-4455', zone: 'Zone B', time: '10:29 AM' },
              { key: 4, plate: 'RWP-6677', zone: 'Zone C', time: '10:25 AM' },
            ]}
            columns={recentReadsColumns}
            pagination={false}
            size="small"
          />
        </Card>
      </Col>
    </Row>
  </div>
);

export default SuperAdminDashboard;
