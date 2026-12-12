import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

// The free variant: no plan flag in this bundle.
import Header from '../../../../bpl-tools/Admin/Header/Free';

const navigation = () => [
    { name: __('Welcome', 'business-review'), href: '/welcome' },
    { name: __('Demos', 'business-review'), href: '/demos' },
    { name: __('Pricing', 'business-review'), href: '/pricing' },
    { name: __('Feature Comparison', 'business-review'), href: '/feature-comparison' },
    { name: __('Settings', 'business-review'), href: '/settings' }
];

const Layout = (props) => {
    const location = useLocation();

    return <div className='bPlDashboard'>
        <Header {...props}>
            <nav className='bPlDashboardNav'>
                {navigation()
                    .map((item, index) => <Link
                        key={index}
                        to={item.href}
                        className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
                    >
                        {item.name}
                    </Link>)}
            </nav>
        </Header>

        <main className='bPlDashboardMain'>
            <Outlet />
        </main>
    </div>
}
export default Layout;
