import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const menu = [
    { path: '/admin',           label: 'Accueil',          icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { path: '/admin/exercises', label: 'Espace Sport',     icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { path: '/admin/foods',     label: 'Espace Nutrition', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { path: '/admin/clients',   label: 'Clients',          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
    { path: '/admin/articles',  label: 'Articles',         icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6m-6 4h6' },
];

const SVGIcon = ({ path }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} />
    </svg>
);

export default function AdminLayout({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        toast.success('Déconnexion réussie');
        navigate('/login');
    };

    return (
        <div style={s.page}>
            <aside style={s.sidebar}>

                {/* Logo */}
                <div style={s.logoWrap}>
                    <div style={s.logoMark}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                            stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div>
                        <p style={s.logoText}>
                            FIT<span style={s.logoBold}>PULSE</span>
                        </p>
                        <p style={s.logoSub}>Administration</p>
                    </div>
                </div>

                {/* User */}
                <div style={s.userBox}>
                    <div style={s.avatar}>
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ overflow: 'hidden', flex: 1 }}>
                        <p style={s.userName}>{user?.name}</p>
                        <p style={s.userRole}>Administrateur</p>
                    </div>
                    <div style={s.onlineDot} />
                </div>

                {/* Nav label */}
                <p style={s.navLabel}>MENU PRINCIPAL</p>

                {/* Navigation */}
                <nav style={s.nav}>
                    {menu.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            style={({ isActive }) => ({
                                ...s.navItem,
                                ...(isActive ? s.navActive : {}),
                            })}
                        >
                            {({ isActive }) => (
                                <>
                                    <span style={{
                                        ...s.navIconWrap,
                                        background: isActive ? '#16a34a' : '#f1f5f9',
                                        color: isActive ? '#fff' : '#64748b',
                                    }}>
                                        <SVGIcon path={item.icon} />
                                    </span>
                                    <span style={{
                                        ...s.navLabel2,
                                        color: isActive ? '#0f172a' : '#64748b',
                                        fontWeight: isActive ? '700' : '500',
                                    }}>
                                        {item.label}
                                    </span>
                                    {isActive && <span style={s.activePill} />}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Spacer */}
                <div style={{ flex: 1 }} />

                {/* Logout */}
                <div style={s.logoutWrap}>
                    <button onClick={handleLogout} style={s.logoutBtn}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Se déconnecter
                    </button>
                </div>
            </aside>

            <main style={s.main}>
                {children}
            </main>
        </div>
    );
}

const s = {
    page: {
        display: 'flex',
        minHeight: '100vh',
        background: '#f8fafc',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
    },

    /* ── Sidebar ── */
    sidebar: {
        width: '240px',
        minHeight: '100vh',
        background: '#ffffff',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
        boxShadow: '2px 0 12px rgba(0,0,0,0.04)',
    },

    /* Logo */
    logoWrap: {
        padding: '24px 20px 20px',
        borderBottom: '1px solid #f1f5f9',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    logoMark: {
        width: '38px',
        height: '38px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, #16a34a, #22c55e)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 4px 12px rgba(22,163,74,0.3)',
    },
    logoText: {
        fontSize: '15px',
        fontWeight: '400',
        color: '#94a3b8',
        margin: 0,
        letterSpacing: '2px',
    },
    logoBold: {
        fontWeight: '900',
        color: '#0f172a',
    },
    logoSub: {
        fontSize: '10px',
        color: '#cbd5e1',
        margin: '2px 0 0 0',
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
    },

    /* User */
    userBox: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '16px 20px',
        borderBottom: '1px solid #f1f5f9',
        background: '#fafafa',
    },
    avatar: {
        width: '38px',
        height: '38px',
        borderRadius: '10px',
        background: 'linear-gradient(135deg, #16a34a, #22c55e)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '15px',
        fontWeight: '800',
        color: '#fff',
        flexShrink: 0,
    },
    userName: {
        color: '#0f172a',
        fontSize: '13px',
        fontWeight: '700',
        margin: 0,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },
    userRole: {
        color: '#16a34a',
        fontSize: '10px',
        margin: '2px 0 0 0',
        letterSpacing: '0.5px',
        fontWeight: '600',
    },
    onlineDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: '#22c55e',
        flexShrink: 0,
        boxShadow: '0 0 0 2px #dcfce7',
    },

    /* Nav */
    navLabel: {
        fontSize: '10px',
        fontWeight: '700',
        color: '#cbd5e1',
        letterSpacing: '1.5px',
        padding: '20px 20px 8px',
        margin: 0,
    },
    nav: {
        padding: '4px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
    },
    navItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 12px',
        borderRadius: '10px',
        textDecoration: 'none',
        transition: 'background 0.15s',
        position: 'relative',
        background: 'transparent',
    },
    navActive: {
        background: '#f0fdf4',
    },
    navIconWrap: {
        width: '30px',
        height: '30px',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        transition: 'all 0.15s',
    },
    navLabel2: {
        fontSize: '13px',
        transition: 'color 0.15s',
        flex: 1,
    },
    activePill: {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: '#16a34a',
    },

    /* Logout */
    logoutWrap: {
        padding: '16px',
        borderTop: '1px solid #f1f5f9',
    },
    logoutBtn: {
        width: '100%',
        padding: '11px 16px',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        color: '#64748b',
        fontSize: '12px',
        fontWeight: '600',
        letterSpacing: '0.5px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        transition: 'all 0.15s',
    },

    /* Main */
    main: {
        marginLeft: '240px',
        flex: 1,
        padding: '32px',
        background: '#f8fafc',
        overflowY: 'auto',
        minHeight: '100vh',
    },
};