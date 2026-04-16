import React, { useEffect, useMemo, useState } from 'react';
import {
    AliwangwangOutlined,
    ApiOutlined,
    AppstoreOutlined,
    BankOutlined,
    BellOutlined,
    BugOutlined,
    ExceptionOutlined,
    HomeOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    ScheduleOutlined,
    SearchOutlined,
    SettingOutlined,
    TeamOutlined,
} from '@ant-design/icons';
import {
    Avatar,
    Badge,
    Breadcrumb,
    Button,
    ConfigProvider,
    Drawer,
    Dropdown,
    Input,
    Layout,
    Menu,
    Tag,
    Typography,
    message,
} from 'antd';
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { callLogout } from 'config/api';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { isMobile } from 'react-device-detect';
import type { MenuProps } from 'antd';
import { setLogoutAction } from '@/redux/slice/accountSlide';
import { ALL_PERMISSIONS } from '@/config/permissions';
import styles from 'styles/admin-layout.module.scss';

const { Content, Sider } = Layout;
const { Text, Title } = Typography;

const routeTitleMap: Record<string, string> = {
    '/admin': 'Dashboard',
    '/admin/company': 'Cong ty',
    '/admin/user': 'Nguoi dung',
    '/admin/job': 'Viec lam',
    '/admin/job/upsert': 'Bien tap viec lam',
    '/admin/resume': 'Ho so ung tuyen',
    '/admin/permission': 'Phan quyen',
    '/admin/role': 'Vai tro',
};

const getActiveMenuKey = (pathname: string) => pathname.startsWith('/admin/job') ? '/admin/job' : pathname;

const getRouteTitle = (pathname: string) => {
    if (pathname.startsWith('/admin/job/upsert')) return routeTitleMap['/admin/job/upsert'];
    return routeTitleMap[getActiveMenuKey(pathname)] || 'Admin';
};

const LayoutAdmin = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const user = useAppSelector(state => state.account.user);
    const permissions = useAppSelector(state => state.account.user.permissions);

    const [collapsed, setCollapsed] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(getActiveMenuKey(location.pathname));
    const [menuItems, setMenuItems] = useState<MenuProps['items']>([]);

    useEffect(() => {
        if (permissions?.length) {
            const viewCompany = permissions.find(item =>
                item.apiPath === ALL_PERMISSIONS.COMPANIES.GET_PAGINATE.apiPath
                && item.method === ALL_PERMISSIONS.COMPANIES.GET_PAGINATE.method
            );
            const viewUser = permissions.find(item =>
                item.apiPath === ALL_PERMISSIONS.USERS.GET_PAGINATE.apiPath
                && item.method === ALL_PERMISSIONS.USERS.GET_PAGINATE.method
            );
            const viewJob = permissions.find(item =>
                item.apiPath === ALL_PERMISSIONS.JOBS.GET_PAGINATE.apiPath
                && item.method === ALL_PERMISSIONS.JOBS.GET_PAGINATE.method
            );
            const viewResume = permissions.find(item =>
                item.apiPath === ALL_PERMISSIONS.RESUMES.GET_PAGINATE.apiPath
                && item.method === ALL_PERMISSIONS.RESUMES.GET_PAGINATE.method
            );
            const viewRole = permissions.find(item =>
                item.apiPath === ALL_PERMISSIONS.ROLES.GET_PAGINATE.apiPath
                && item.method === ALL_PERMISSIONS.ROLES.GET_PAGINATE.method
            );
            const viewPermission = permissions.find(item =>
                item.apiPath === ALL_PERMISSIONS.PERMISSIONS.GET_PAGINATE.apiPath
                && item.method === ALL_PERMISSIONS.PERMISSIONS.GET_PAGINATE.method
            );

            setMenuItems([
                { label: <Link to='/admin'>Tong quan</Link>, key: '/admin', icon: <AppstoreOutlined /> },
                ...(viewCompany ? [{ label: <Link to='/admin/company'>Cong ty</Link>, key: '/admin/company', icon: <BankOutlined /> }] : []),
                ...(viewUser ? [{ label: <Link to='/admin/user'>Nguoi dung</Link>, key: '/admin/user', icon: <TeamOutlined /> }] : []),
                ...(viewJob ? [{ label: <Link to='/admin/job'>Viec lam</Link>, key: '/admin/job', icon: <ScheduleOutlined /> }] : []),
                ...(viewResume ? [{ label: <Link to='/admin/resume'>Ho so</Link>, key: '/admin/resume', icon: <AliwangwangOutlined /> }] : []),
                ...(viewPermission ? [{ label: <Link to='/admin/permission'>Phan quyen</Link>, key: '/admin/permission', icon: <ApiOutlined /> }] : []),
                ...(viewRole ? [{ label: <Link to='/admin/role'>Vai tro</Link>, key: '/admin/role', icon: <ExceptionOutlined /> }] : []),
            ]);
        }
    }, [permissions]);

    useEffect(() => {
        setActiveMenu(getActiveMenuKey(location.pathname));
    }, [location.pathname]);

    const currentTitle = useMemo(() => getRouteTitle(location.pathname), [location.pathname]);

    const handleLogout = async () => {
        const res = await callLogout();
        if (res && res.data) {
            dispatch(setLogoutAction({}));
            message.success('Dang xuat thanh cong');
            navigate('/');
        }
    };

    const itemsDropdown: MenuProps['items'] = [
        { label: <Link to='/'>Ve trang chu</Link>, key: 'home', icon: <HomeOutlined /> },
        { label: <span onClick={handleLogout}>Dang xuat</span>, key: 'logout', icon: <LogoutOutlined /> },
    ];

    const sidebarMenu = (
        <Menu
            theme="dark"
            selectedKeys={[activeMenu]}
            mode="inline"
            items={menuItems}
            className={styles.adminMenu}
            onClick={(e) => {
                setActiveMenu(e.key);
                setDrawerOpen(false);
            }}
        />
    );

    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimary: '#0f766e',
                    colorInfo: '#0f766e',
                    borderRadius: 16,
                    colorBgLayout: '#eef4f7',
                    fontFamily: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`,
                },
                components: {
                    Layout: { siderBg: '#0f172a', triggerBg: '#0f172a' },
                    Menu: {
                        darkItemBg: '#0f172a',
                        darkSubMenuItemBg: '#0f172a',
                        darkItemSelectedBg: '#1d4ed8',
                        darkItemHoverBg: '#172554',
                        darkItemColor: 'rgba(255,255,255,0.78)',
                        darkItemSelectedColor: '#ffffff',
                    },
                    Card: { borderRadiusLG: 24 },
                },
            }}
        >
            <Layout className={styles.adminShell}>
                {!isMobile && (
                    <Sider
                        width={280}
                        collapsible
                        collapsed={collapsed}
                        trigger={null}
                        collapsedWidth={92}
                        className={styles.adminSider}
                    >
                        <div className={styles.brandBlock}>
                            <div className={styles.brandMark}><BugOutlined /></div>
                            {!collapsed && (
                                <div>
                                    <Title level={4} className={styles.brandTitle}>Daca Admin</Title>
                                    <Text className={styles.brandSubtitle}>Bang dieu khien noi bo</Text>
                                </div>
                            )}
                        </div>
                        {!collapsed && (
                            <div className={styles.siderSummary}>
                                <Tag color="cyan" bordered={false}>Realtime</Tag>
                                <Title level={5} className={styles.siderSummaryTitle}>Quan tri tap trung</Title>
                                <Text className={styles.siderSummaryText}>
                                    Theo doi nguoi dung, cong ty, tuyen dung va phan quyen trong mot noi.
                                </Text>
                            </div>
                        )}
                        <div className={styles.menuWrap}>{sidebarMenu}</div>
                        <div className={styles.siderFooter}>
                            <Button block icon={<SettingOutlined />} className={styles.siderFooterButton}>
                                {!collapsed ? 'Thiet lap he thong' : ''}
                            </Button>
                        </div>
                    </Sider>
                )}

                <Drawer
                    title="Dieu huong quan tri"
                    placement="left"
                    closable
                    onClose={() => setDrawerOpen(false)}
                    open={drawerOpen}
                    className={styles.mobileDrawer}
                >
                    {sidebarMenu}
                </Drawer>

                <Layout className={styles.adminMain}>
                    <header className={styles.adminHeader}>
                        <div className={styles.headerLeft}>
                            <Button
                                type="text"
                                icon={isMobile ? <MenuUnfoldOutlined /> : collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                                onClick={() => {
                                    if (isMobile) {
                                        setDrawerOpen(true);
                                        return;
                                    }
                                    setCollapsed(!collapsed);
                                }}
                                className={styles.headerIconButton}
                            />
                            <div>
                                <Breadcrumb items={[{ title: 'Admin' }, { title: currentTitle }]} className={styles.breadcrumb} />
                                <Title level={3} className={styles.pageTitle}>{currentTitle}</Title>
                            </div>
                        </div>

                        <div className={styles.headerRight}>
                            {!isMobile && (
                                <Input
                                    prefix={<SearchOutlined />}
                                    placeholder="Tim nhanh module, cong ty, nguoi dung..."
                                    className={styles.headerSearch}
                                />
                            )}
                            <Badge count={5} size="small">
                                <Button shape="circle" icon={<BellOutlined />} className={styles.headerCircleButton} />
                            </Badge>
                            <Dropdown menu={{ items: itemsDropdown }} trigger={['click']}>
                                <div className={styles.profileButton}>
                                    <Avatar className={styles.profileAvatar}>
                                        {user?.name?.substring(0, 2)?.toUpperCase() || 'AD'}
                                    </Avatar>
                                    <div className={styles.profileText}>
                                        <Text className={styles.profileName}>{user?.name || 'Administrator'}</Text>
                                        <Text className={styles.profileRole}>System Manager</Text>
                                    </div>
                                </div>
                            </Dropdown>
                        </div>
                    </header>

                    <Content className={styles.adminContent}>
                        <div className={styles.contentInner}>
                            <Outlet />
                        </div>
                    </Content>
                </Layout>
            </Layout>
        </ConfigProvider>
    );
};

export default LayoutAdmin;
