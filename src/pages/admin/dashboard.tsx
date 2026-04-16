import { useMemo } from "react";
import {
    ArrowUpOutlined,
    BankOutlined,
    CheckCircleFilled,
    ClockCircleOutlined,
    FileTextOutlined,
    PlusOutlined,
    SafetyCertificateOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import { Button, Card, Col, List, Progress, Row, Space, Statistic, Tag, Timeline, Typography } from "antd";
import CountUp from 'react-countup';
import { Link } from "react-router-dom";
import { useAppSelector } from "@/redux/hooks";
import { mockAdminSummary } from '@/data/mock/admin';
import styles from 'styles/admin-layout.module.scss';

const { Paragraph, Text, Title } = Typography;

const DashboardPage = () => {
    const user = useAppSelector(state => state.account.user);
    const permissions = useAppSelector(state => state.account.user.permissions || []);

    const formatter = (value: number | string) => (
        <CountUp end={Number(value)} separator="," />
    );

    const stats = useMemo(() => {
        return mockAdminSummary.stats.map((item) => {
            if (item.title === 'Quyen kha dung') {
                return { ...item, value: permissions.length || item.value, prefix: <SafetyCertificateOutlined /> };
            }
            if (item.title === 'Module quan tri') {
                return { ...item, prefix: <BankOutlined /> };
            }
            if (item.title === 'Tien do cau hinh') {
                return { ...item, prefix: <CheckCircleFilled /> };
            }
            return { ...item, prefix: <TeamOutlined /> };
        });
    }, [permissions.length]);

    const quickLinkIcons = [<BankOutlined />, <TeamOutlined />, <PlusOutlined />];

    return (
        <Space direction="vertical" size={24} className={styles.dashboardStack}>
            <Card bordered={false} className={styles.dashboardHero}>
                <Row gutter={[24, 24]} align="middle">
                    <Col xs={24} lg={15}>
                        <Tag color="cyan" bordered={false}>Admin workspace</Tag>
                        <Title level={2} className={styles.dashboardHeroTitle}>
                            Trung tam quan tri danh cho {user?.name || mockAdminSummary.welcomeName}
                        </Title>
                        <Paragraph className={styles.dashboardHeroText}>
                            Giao dien moi uu tien kha nang quan sat nhanh, thao tac gon va ro trang thai de team quan tri xu ly cong viec hang ngay de hon.
                        </Paragraph>
                        <Space wrap>
                            <Button type="primary" size="large">
                                <Link to="/admin/job/upsert">Tao job moi</Link>
                            </Button>
                            <Button size="large">
                                <Link to="/admin/user">Mo quan ly nguoi dung</Link>
                            </Button>
                        </Space>
                    </Col>
                    <Col xs={24} lg={9}>
                        <div className={styles.heroMetricPanel}>
                            <div className={styles.heroMetricTop}>
                                <Text className={styles.heroMetricLabel}>Hieu suat van hanh</Text>
                                <Tag color="green" icon={<ArrowUpOutlined />}>+12.4%</Tag>
                            </div>
                            <Title level={1} className={styles.heroMetricValue}>98.2%</Title>
                            <Text className={styles.heroMetricHint}>
                                Muc san sang he thong dang on dinh trong ngay hom nay.
                            </Text>
                            <Progress percent={82} showInfo={false} strokeColor="#38bdf8" trailColor="rgba(255,255,255,0.12)" />
                        </div>
                    </Col>
                </Row>
            </Card>

            <Row gutter={[20, 20]}>
                {stats.map((item) => (
                    <Col xs={24} sm={12} xl={6} key={item.title}>
                        <Card bordered={false} className={styles.metricCard}>
                            <Statistic
                                title={item.title}
                                value={item.value}
                                prefix={item.prefix}
                                suffix={item.suffix}
                                formatter={formatter}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row gutter={[20, 20]}>
                <Col xs={24} xl={15}>
                    <Card
                        bordered={false}
                        title="Loi tat tac vu"
                        extra={<Text type="secondary">Toi uu cho thao tac nhanh</Text>}
                        className={styles.sectionCard}
                    >
                        <Row gutter={[16, 16]}>
                            {mockAdminSummary.quickLinks.map((item, index) => (
                                <Col xs={24} md={8} key={item.title}>
                                    <Link to={item.href} className={styles.quickActionLink}>
                                        <div className={styles.quickActionCard}>
                                            <div className={styles.quickActionIcon}>{quickLinkIcons[index]}</div>
                                            <Title level={5}>{item.title}</Title>
                                            <Paragraph>{item.description}</Paragraph>
                                        </div>
                                    </Link>
                                </Col>
                            ))}
                        </Row>
                    </Card>
                </Col>

                <Col xs={24} xl={9}>
                    <Card
                        bordered={false}
                        title="Suc khoe he thong"
                        extra={<ClockCircleOutlined />}
                        className={styles.sectionCard}
                    >
                        <Space direction="vertical" size={18} className={styles.healthList}>
                            {mockAdminSummary.systemHealth.map((item) => (
                                <div key={item.label}>
                                    <div className={styles.healthRow}>
                                        <Text>{item.label}</Text>
                                        <Text strong>{item.percent}%</Text>
                                    </div>
                                    <Progress
                                        percent={item.percent}
                                        showInfo={false}
                                        strokeColor={item.color}
                                    />
                                </div>
                            ))}
                        </Space>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[20, 20]}>
                <Col xs={24} xl={11}>
                    <Card bordered={false} title="Viec can uu tien hom nay" className={styles.sectionCard}>
                        <List
                            dataSource={mockAdminSummary.activities}
                            renderItem={(item, index) => (
                                <List.Item>
                                    <Space align="start">
                                        <div className={styles.activityIndex}>{index + 1}</div>
                                        <Text>{item}</Text>
                                    </Space>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>

                <Col xs={24} xl={13}>
                    <Card bordered={false} title="Nhip van hanh" className={styles.sectionCard}>
                        <Timeline items={mockAdminSummary.timeline} />
                        <div className={styles.insightBanner}>
                            <FileTextOutlined />
                            <div>
                                <Text strong>Bao cao nhanh</Text>
                                <Paragraph>
                                    Giao dien nay da san sang de mo rong them chart API that khi minh noi du lieu dashboard sau.
                                </Paragraph>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Space>
    );
};

export default DashboardPage;
