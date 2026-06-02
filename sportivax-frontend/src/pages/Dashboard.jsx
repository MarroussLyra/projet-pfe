import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user }  = useAuth();
    const navigate  = useNavigate();

    const stats = [
        { label: 'Calories brûlées',     value: '0',  unit: 'kcal',    color: '#E76F51' },
        { label: 'Calories ingérées',     value: '0',  unit: 'kcal',    color: '#0F766E' },
        { label: 'Hydratation',           value: '0',  unit: 'ml',      color: '#B7E04B' },
        { label: 'Séances cette semaine', value: '0',  unit: 'séances', color: '#0F766E' },
    ];

    const quickLinks = [
        { label: 'Programme Sport',   desc: 'Plan d\'entraînement personnalisé',    path: '/sport',      accent: '#0F766E' },
        { label: 'Programme Repas',   desc: 'Plan nutritionnel adapté',              path: '/nutrition',  accent: '#E76F51' },
        { label: 'Muscles & GIFs',    desc: 'Bibliothèque d\'exercices interactive', path: '/musclewiki', accent: '#B7E04B' },
        { label: 'Suivi Médical',     desc: 'Glycémie, tension, poids',             path: '/health',     accent: '#0F766E' },
    ];

    const features = [
        { n:'01', t:'Programme Personnalisé', d:'Sport et nutrition générés selon votre profil de santé, pathologies et objectifs.' },
        { n:'02', t:'Contexte Marocain',      d:'Aliments locaux (couscous, harira, lben) et mode Ramadan intégrés.' },
        { n:'03', t:'Bibliothèque Muscles',   d:'Corps humain interactif. Cliquez un muscle pour voir les exercices avec GIFs.' },
        { n:'04', t:'Alertes Médicales',      d:'Surveillance automatique glycémie et tension avec alertes si valeurs anormales.' },
    ];

    return (
        <div style={s.page}>

            {/* Hero */}
            <div style={s.hero}>
                <div style={s.heroBlob} />
                <div style={s.heroLeft}>
                    <p style={s.heroEyebrow}>PLATEFORME INTELLIGENTE</p>
                    <h1 style={s.heroTitle}>
                        Bonjour,{' '}
                        <em style={s.heroName}>{user?.name?.split(' ')[0]}</em>
                    </h1>


                    <p style={s.heroSub}>
                        BodyFlow centralise votre suivi sportif, nutritionnel et médical
                        dans un programme 100% adapté à votre profil.
                    </p>
                    <button
                        style={s.heroBtn}
                        onClick={() => navigate('/onboarding')}
                        onMouseEnter={e => e.currentTarget.style.background = '#0a6560'}
                        onMouseLeave={e => e.currentTarget.style.background = '#0F766E'}
                    >
                        Créer votre espace personnalisé →
                    </button>
                </div>
            </div>

            {/* Stats */}
            <p style={s.sectionLabel}>AUJOURD'HUI</p>
            <div style={s.statsGrid}>
                {stats.map((st, i) => (
                    <div key={i} style={s.statCard}>
                        <div style={{ ...s.statBar, background: st.color }} />
                        <p style={s.statValue}>
                            {st.value} <span style={s.statUnit}>{st.unit}</span>
                        </p>
                        <p style={s.statLabel}>{st.label}</p>
                    </div>
                ))}
            </div>

            {/* Quick links */}
            <p style={s.sectionLabel}>ACCÈS RAPIDES</p>
            <div style={s.quickGrid}>
                {quickLinks.map((q, i) => (
                    <div
                        key={i} style={s.quickCard}
                        onClick={() => navigate(q.path)}
                        onMouseEnter={e => {
                            e.currentTarget.style.borderColor = q.accent;
                            e.currentTarget.style.transform   = 'translateY(-3px)';
                            e.currentTarget.style.boxShadow   = '0 8px 24px rgba(0,0,0,0.1)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.borderColor = '#E2E8F0';
                            e.currentTarget.style.transform   = 'none';
                            e.currentTarget.style.boxShadow   = 'none';
                        }}
                    >
                        <div style={{ ...s.quickTop, borderBottom: `2px solid ${q.accent}`, background: q.accent + '12' }}>
                            <span style={{ ...s.quickArrow, color: q.accent }}>→</span>
                        </div>
                        <div style={s.quickBody}>
                            <p style={s.quickLabel}>{q.label}</p>
                            <p style={s.quickDesc}>{q.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Features */}
            <p style={s.sectionLabel}>POURQUOI BODYFLOW</p>
            <div style={s.featuresGrid}>
                {features.map((f, i) => (
                    <div key={i} style={s.featureCard}>
                        <p style={s.featureNum}>{f.n}</p>
                        <h3 style={s.featureTitle}>{f.t}</h3>
                        <p style={s.featureDesc}>{f.d}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

const s = {
    page: { fontFamily: "'Segoe UI', sans-serif", paddingBottom: '40px' },
    hero: {
    background: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 50%, #059669 100%)',
    borderRadius: '20px',
    padding: '48px 48px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '28px',
    color: '#fff',
    position: 'relative',
    overflow: 'hidden',
},
    heroBlob: {
        position: 'absolute', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(183,224,75,0.15) 0%, transparent 65%)',
        bottom: '-150px', right: '-100px', borderRadius: '50%', pointerEvents: 'none',
    },
    heroLeft: { position: 'relative', zIndex: 1, maxWidth: '600px' },
    heroEyebrow: {
        fontSize: '11px', letterSpacing: '3px', color: '#B7E04B',
        fontWeight: '700', margin: '0 0 16px 0',
    },
    heroTitle: {
        fontSize: '44px', fontWeight: '400', color: '#F6F7FB',
        margin: '0 0 16px 0', lineHeight: 1.15, fontFamily: 'Georgia, serif',
    },
    heroName:  { fontStyle: 'italic', color: '#B7E04B' },
    heroSub: {
        fontSize: '15px', color: 'rgba(255,255,255,0.65)',
        margin: '0 0 32px 0', lineHeight: 1.7,
    },
   heroBtn: {
    background: '#fff',
    color: '#0F766E',
    border: 'none',
    padding: '14px 28px',
    borderRadius: '50px',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    transition: 'all 0.2s',
},
    sectionLabel: {
        fontSize: '10px', letterSpacing: '3px', color: '#CBD5E1',
        fontWeight: '700', margin: '0 0 14px 0',
    },
    statsGrid: {
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        gap: '14px', marginBottom: '36px',
    },
    statCard: {
        background: '#fff', border: '1px solid #E2E8F0',
        borderRadius: '12px', padding: '24px 20px',
        overflow: 'hidden', position: 'relative',
    },
    statBar: { position: 'absolute', top: 0, left: 0, right: 0, height: '3px' },
    statValue: {
        fontSize: '30px', fontWeight: '700', color: '#1F2937',
        margin: '8px 0 4px', fontFamily: 'Georgia, serif',
    },
    statUnit:  { fontSize: '14px', fontWeight: '400', color: '#9CA3AF' },
    statLabel: { fontSize: '12px', color: '#9CA3AF', margin: 0 },
    quickGrid: {
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        gap: '14px', marginBottom: '36px',
    },
    quickCard: {
        background: '#fff', border: '1px solid #E2E8F0',
        borderRadius: '12px', overflow: 'hidden',
        cursor: 'pointer', transition: 'all 0.2s',
    },
    quickTop: {
        padding: '14px 16px', display: 'flex', justifyContent: 'flex-end',
    },
    quickArrow: { fontSize: '18px', fontWeight: '700' },
    quickBody:  { padding: '16px' },
    quickLabel: { fontSize: '14px', fontWeight: '600', color: '#1F2937', margin: '0 0 6px 0' },
    quickDesc:  { fontSize: '12px', color: '#9CA3AF', margin: 0, lineHeight: 1.5 },
    featuresGrid: {
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '14px',
    },
    featureCard: {
        background: '#fff', border: '1px solid #E2E8F0',
        borderRadius: '12px', padding: '28px 22px',
    },
    featureNum:   { fontSize: '28px', fontWeight: '700', color: '#F1F5F9', margin: '0 0 16px 0', fontFamily: 'Georgia, serif' },
    featureTitle: { fontSize: '14px', fontWeight: '700', color: '#1F2937', margin: '0 0 10px 0' },
    featureDesc:  { fontSize: '13px', color: '#9CA3AF', margin: 0, lineHeight: 1.6 },
};