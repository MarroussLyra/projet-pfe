import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const menu = [
    { path: '/dashboard',  label: 'Accueil',         icon: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10' },
    { path: '/musclewiki', label: 'Muscles & Sport',  icon: 'M18 3a3 3 0 00-3 3v12a3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3H6a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3V6a3 3 0 00-3-3 3 3 0 00-3 3' },
    { path: '/sport',      label: 'Programme Sport',  icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { path: '/nutrition',  label: 'Programme Repas',  icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { path: '/articles',   label: 'Articles',         icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { path: '/statistics', label: 'Statistiques',     icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { path: '/health',     label: 'Suivi Médical',    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
    { path: '/profile',    label: 'Mon Profil',       icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
];

const Icon = ({ d, size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        toast.success('Déconnexion réussie');
        navigate('/login');
    };

    return (
        <aside style={s.sidebar}>

            {/* Logo — pas de navigation au clic */}
            <div style={s.logoWrap}>
                <img src="/logo.png" alt="HealthCare" style={s.logoImg} />
            </div>

            {/* User */}
            <div style={s.userCard} onClick={() => navigate('/profile')}>
                <div style={s.avatarWrap}>
                    <div style={s.avatar}>{user?.name?.charAt(0).toUpperCase()}</div>
                    <div style={s.online} />
                </div>
                <div style={s.userInfo}>
                    <p style={s.userName}>{user?.name}</p>
                    <p style={s.userSub}>Membre actif</p>
                </div>
                <Icon d="M9 18l6-6-6-6" size={13} />
            </div>

            <div style={s.sep} />

            {/* Section label */}
            <p style={s.sectionLabel}>NAVIGATION</p>

            {/* Menu */}
            <nav style={s.nav}>
                {menu.map(item => (
                    <NavLink key={item.path} to={item.path}
                        style={({ isActive }) => ({
                            ...s.item,
                            ...(isActive ? s.itemActive : {}),
                        })}>
                        {({ isActive }) => (
                            <>
                                <span style={{
                                    ...s.iconBox,
                                    background: isActive ? 'rgba(255,255,255,0.18)' : '#f1f5f9',
                                    color: isActive ? '#fff' : '#64748b',
                                }}>
                                    <Icon d={item.icon} />
                                </span>
                                <span style={s.itemLabel}>{item.label}</span>
                                {isActive && <span style={s.dot} />}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom */}
            <div style={s.bottom}>
                <div style={s.sep} />

                {/* Plan badge */}
                <div style={s.planBox}>
                    <div style={s.planIconBox}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                            stroke="#1e6b4f" strokeWidth="2" strokeLinecap="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <div>
                        <p style={s.planName}>Plan Actif</p>
                        <p style={s.planDesc}>Programme personnalisé</p>
                    </div>
                </div>

                <button style={s.logoutBtn} onClick={handleLogout}
                    onMouseEnter={e => {
                        e.currentTarget.style.background = '#fef2f2';
                        e.currentTarget.style.color      = '#dc2626';
                        e.currentTarget.style.borderColor= '#fecaca';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color      = '#94a3b8';
                        e.currentTarget.style.borderColor= '#f1f5f9';
                    }}>
                    <Icon d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    Se déconnecter
                </button>
            </div>
        </aside>
    );
}

// ── Couleur principale : vert forêt profond ───────────────────
const G1 = '#1a5c45';  // vert foncé
const G2 = '#2d7a5f';  // vert moyen

const s = {
    sidebar: {
        width: '255px',
        minHeight: '100vh',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0, top: 0, bottom: 0,
        zIndex: 100,
        borderRight: '1px solid #eef2f7',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        boxShadow: '2px 0 16px rgba(0,0,0,0.04)',
    },

    // Logo — sans curseur pointer, pas de navigation
    logoWrap: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px 20px',
        borderBottom: '1px solid #f8fafc',
        minHeight: '75px',
    },
    logoImg: {
        width: '130px',
        height: 'auto',
        objectFit: 'contain',
        display: 'block',
    },

    // User card
    userCard: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 14px',
        margin: '10px 12px',
        background: '#f8fffe',
        borderRadius: '12px',
        border: '1px solid #d1f0e8',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    avatarWrap: { position: 'relative', flexShrink: 0 },
    avatar: {
        width: '38px', height: '38px',
        borderRadius: '10px',
        background: `linear-gradient(135deg, ${G1}, ${G2})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontWeight: '700', fontSize: '15px',
    },
    online: {
        position: 'absolute', bottom: -1, right: -1,
        width: '10px', height: '10px',
        borderRadius: '50%', background: '#22c55e',
        border: '2px solid #fff',
    },
    userInfo: { flex: 1, overflow: 'hidden' },
    userName: { fontSize: '12.5px', fontWeight: '700', color: '#0f172a', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
    userSub:  { fontSize: '10px', color: G2, fontWeight: '600', margin: '2px 0 0' },

    sep: { height: '1px', background: '#f1f5f9', margin: '4px 16px' },

    sectionLabel: {
        fontSize: '9.5px',
        fontWeight: '800',
        letterSpacing: '2px',
        color: '#c8d4e0',
        padding: '10px 24px 6px',
        margin: 0,
    },

    nav: {
        flex: 1,
        overflowY: 'auto',
        padding: '4px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1px',
    },

    item: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '9px 12px',
        borderRadius: '11px',
        textDecoration: 'none',
        color: '#64748b',
        fontSize: '12.5px',   // ← taille réduite
        fontWeight: '600',
        transition: 'all 0.15s',
        position: 'relative',
    },
    itemActive: {
        background: `linear-gradient(135deg, ${G1}, ${G2})`,
        color: '#fff',
        boxShadow: `0 4px 14px rgba(26,92,69,0.28)`,
    },
    iconBox: {
        width: '28px', height: '28px',
        borderRadius: '7px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        transition: 'all 0.15s',
    },
    itemLabel: { flex: 1 },
    dot: {
        width: '5px', height: '5px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.6)',
    },

    // Bottom
    bottom: { paddingBottom: '8px' },

    planBox: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        margin: '10px 12px 8px',
        padding: '10px 12px',
        background: '#f0fdf8',
        borderRadius: '12px',
        border: '1px solid #d1f0e8',
    },
    planIconBox: {
        width: '30px', height: '30px',
        borderRadius: '8px',
        background: '#fff',
        border: '1px solid #d1f0e8',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
    },
    planName: { fontSize: '11px', fontWeight: '700', color: G1, margin: 0 },
    planDesc: { fontSize: '9.5px', color: '#94a3b8', margin: '2px 0 0' },

    logoutBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        width: 'calc(100% - 24px)',
        margin: '0 12px',
        padding: '10px 14px',
        borderRadius: '11px',
        border: '1px solid #f1f5f9',
        background: 'transparent',
        color: '#94a3b8',
        fontSize: '12px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
};