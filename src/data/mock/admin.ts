export interface AdminStatItem {
    title: string;
    value: number;
    suffix: string;
    color?: string;
}

export interface QuickLinkItem {
    title: string;
    description: string;
    href: string;
}

export interface HealthItem {
    label: string;
    percent: number;
    color: string;
}

export interface TimelineItem {
    color: 'green' | 'blue' | 'orange' | 'gray';
    children: string;
}

export const mockAdminSummary = {
    welcomeName: 'Admin Team',
    stats: [
        { title: 'Quyen kha dung', value: 24, suffix: 'permissions' },
        { title: 'Module quan tri', value: 6, suffix: 'modules' },
        { title: 'Tien do cau hinh', value: 84, suffix: '%' },
        { title: 'Phien dang hoat dong', value: 12, suffix: 'online' },
    ] as AdminStatItem[],
    quickLinks: [
        {
            title: 'Quan ly cong ty',
            description: 'Cap nhat ho so doanh nghiep, logo va dia chi lien he.',
            href: '/admin/company',
        },
        {
            title: 'Quan ly nguoi dung',
            description: 'Theo doi tai khoan, vai tro va lich su cap nhat gan day.',
            href: '/admin/user',
        },
        {
            title: 'Dang tuyen dung',
            description: 'Tao moi viec lam hoac chinh sua bai dang dang hoat dong.',
            href: '/admin/job/upsert',
        },
    ] as QuickLinkItem[],
    activities: [
        'Dong bo quyen he thong cho nhom quan tri.',
        'Ra soat ho so doanh nghiep moi tao trong tuan nay.',
        'Kiem tra bai tuyen dung sap het han va cap nhat trang thai.',
        'Xu ly yeu cau phan quyen cho noi dung va van hanh.',
    ],
    systemHealth: [
        { label: 'Cau hinh giao dien', percent: 92, color: '#0f766e' },
        { label: 'Phan quyen truy cap', percent: 78, color: '#2563eb' },
        { label: 'Du lieu tuyen dung', percent: 86, color: '#f59e0b' },
    ] as HealthItem[],
    timeline: [
        { color: 'green', children: '08:30 Kiem tra du lieu dong bo tu backend.' },
        { color: 'blue', children: '10:00 Duyet vai tro moi cho bo phan CSKH.' },
        { color: 'orange', children: '13:45 Cap nhat thong tin doanh nghiep noi bat.' },
        { color: 'gray', children: '16:00 Tong hop trang thai job va resume cuoi ngay.' },
    ] as TimelineItem[],
};
