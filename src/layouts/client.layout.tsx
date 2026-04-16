import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/components/client/header.client';
import Footer from '@/components/client/footer.client';
import styles from '@/styles/app.module.scss';

const ClientLayout = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const location = useLocation();
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        rootRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [location.pathname]);

    return (
        <div className='layout-app' ref={rootRef}>
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <div className={styles['content-app']}>
                <Outlet context={[searchTerm, setSearchTerm]} />
            </div>
            <Footer />
        </div>
    );
};

export default ClientLayout;
