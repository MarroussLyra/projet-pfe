import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import logo from '../assets/logo.png';

export default function Login() {
    const { login } = useAuth();
    const navigate  = useNavigate();
    const [form, setForm]         = useState({ email: '', password: '' });
    const [loading, setLoading]   = useState(false);
    const [focused, setFocused]   = useState('');
    const [showPass, setShowPass] = useState(false);
    const [ripple, setRipple]     = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setRipple(true);
        setTimeout(() => setRipple(false), 700);
        setLoading(true);
        try {
            const data = await login(form.email, form.password);
            toast.success(`Bienvenue ${data.user.name} !`);
            if (data.user.role === 'admin') navigate('/admin');
            else navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Identifiants incorrects');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={s.page}>
            <style>{`
                @keyframes fadeUp {
                    from { opacity:0; transform:translateY(20px); }
                    to   { opacity:1; transform:translateY(0); }
                }
                @keyframes floatLogo {
                    0%,100% { transform: translateY(0px); }
                    50%     { transform: translateY(-12px); }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                @keyframes rippleOut {
                    0%   { transform:translate(-50%,-50%) scale(0); opacity:0.4; }
                    100% { transform:translate(-50%,-50%) scale(10); opacity:0; }
                }
                @keyframes slideCard {
                    from { opacity:0; transform: translateX(30px); }
                    to   { opacity:1; transform: translateX(0); }
                }
                @keyframes gradBar {
                    0%   { background-position: 0% 50%; }
                    50%  { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                @keyframes pulse {
                    0%,100% { transform: scale(1); opacity:0.4; }
                    50%     { transform: scale(1.1); opacity:0.7; }
                }
                .inp-field {
                    width: 100%;
                    padding: 14px 16px 14px 44px;
                    border-radius: 10px;
                    border: 1.5px solid #e5e7eb;
                    background: #fafafa;
                    color: #111;
                    font-size: 14px;
                    outline: none;
                    box-sizing: border-box;
                    transition: all 0.2s ease;
                    font-family: 'Segoe UI', system-ui, sans-serif;
                }
                .inp-field:focus {
                    border-color: #16a34a;
                    background: #fff;
                    box-shadow: 0 0 0 3px rgba(22,163,74,0.1);
                }
                .inp-field::placeholder { color: #c4c9d1; }
                .login-btn:hover:not(:disabled) {
                    background: #15803d !important;
                    transform: translateY(-2px) !important;
                    box-shadow: 0 16px 40px rgba(22,163,74,0.4) !important;
                }
                .login-btn:active:not(:disabled) {
                    transform: translateY(1px) !important;
                }
            `}</style>

            {/* ══ GAUCHE : blanc ══ */}
            <div style={s.left}>
                {/* Cercles décoratifs verts clairs */}
                <div style={s.blob1} />
                <div style={s.blob2} />
                <div style={s.blob3} />

                <div style={s.leftInner}>
                    {/* LOGO grand flottant */}
                    <div style={s.logoWrap}>
                        <img src={logo} alt="HealthCare" style={s.logo} />
                    </div>

                    <div style={{ animation: 'fadeUp 0.7s ease 0.2s both' }}>
                        <p style={s.ltag}>PLATEFORME INTELLIGENTE DE SANTÉ</p>
                        <h1 style={s.lh1}>
                            Bienvenue sur<br/>
                            <span style={s.laccent}>HealthCare</span>
                        </h1>
                        <p style={s.ldesc}>
                            Programme sport et nutrition 100% personnalisé,
                            adapté à votre profil médical et vos objectifs de vie.
                        </p>
                    </div>

                    <div style={{ display:'flex', gap:'10px', flexWrap:'wrap', animation:'fadeUp 0.6s ease 0.5s both' }}>
                        {['Sport', 'Nutrition', 'Suivi santé', 'IA'].map((p, i) => (
                            <span key={i} style={s.pill}>{p}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ══ DROITE : formulaire ══ */}
            <div style={s.right}>
                <div style={s.card}>
                    <div style={s.cardTopBar} />

                    {/* Logo */}
                    <div style={{ textAlign:'center', marginBottom:'4px', animation:'fadeUp 0.5s ease 0.1s both' }}>
                        <img src={logo} alt="logo" style={s.cardLogo} />
                    </div>

                    <div style={{ textAlign:'center', marginBottom:'28px', animation:'fadeUp 0.5s ease 0.2s both' }}>
                        <h2 style={s.welcomeTitle}>Bon retour !</h2>
                        <p style={s.welcomeSub}>Connectez-vous à votre espace santé</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>

                        {/* Email */}
                        <div style={{ animation:'fadeUp 0.5s ease 0.3s both' }}>
                            <label style={s.lbl}>Email</label>
                            <div style={{ position:'relative' }}>
                                <span style={s.ico}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                        stroke={focused==='email'?'#16a34a':'#9ca3af'} strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                        <polyline points="22,6 12,13 2,6"/>
                                    </svg>
                                </span>
                                <input className="inp-field" type="email" name="email"
                                    value={form.email} onChange={handleChange}
                                    placeholder="Entrez votre email" required
                                    onFocus={()=>setFocused('email')}
                                    onBlur={()=>setFocused('')} />
                            </div>
                        </div>

                        {/* Password */}
                        <div style={{ animation:'fadeUp 0.5s ease 0.4s both' }}>
                            <label style={s.lbl}>Mot de passe</label>
                            <div style={{ position:'relative' }}>
                                <span style={s.ico}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                        stroke={focused==='password'?'#16a34a':'#9ca3af'} strokeWidth="2">
                                        <rect x="3" y="11" width="18" height="11" rx="2"/>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                                    </svg>
                                </span>
                                <input className="inp-field"
                                    type={showPass?'text':'password'}
                                    name="password" value={form.password}
                                    onChange={handleChange}
                                    placeholder="Entrez votre mot de passe" required
                                    onFocus={()=>setFocused('password')}
                                    onBlur={()=>setFocused('')} />
                                <button type="button" style={s.eyeBtn}
                                    onClick={()=>setShowPass(!showPass)}>
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                                        stroke="#9ca3af" strokeWidth="2">
                                        {showPass
                                            ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                                            : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                                        }
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Remember + Forgot */}
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', animation:'fadeUp 0.5s ease 0.45s both' }}>
                            <label style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#6b7280', cursor:'pointer' }}>
                                <input type="checkbox" style={{ accentColor:'#16a34a', width:'15px', height:'15px' }} />
                                Se souvenir de moi
                            </label>
                            <span style={{ fontSize:'13px', color:'#16a34a', fontWeight:'600', cursor:'pointer' }}>
                                Mot de passe oublié ?
                            </span>
                        </div>

                        {/* Bouton */}
                        <div style={{ animation:'fadeUp 0.5s ease 0.5s both' }}>
                            <button type="submit" disabled={loading}
                                className="login-btn"
                                style={{
                                    ...s.btn,
                                    opacity: loading ? 0.8 : 1,
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                }}>
                                {loading ? (
                                    <span style={s.binner}>
                                        <span style={s.spinner} />
                                        Connexion...
                                    </span>
                                ) : (
                                    <span style={s.binner}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" strokeWidth="2.5">
                                            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                                            <polyline points="10 17 15 12 10 7"/>
                                            <line x1="15" y1="12" x2="3" y2="12"/>
                                        </svg>
                                        Se connecter
                                    </span>
                                )}
                                {ripple && <span style={s.ripple} />}
                            </button>
                        </div>
                    </form>

                    <div style={{ animation:'fadeUp 0.5s ease 0.6s both' }}>
                        <div style={s.divider}>
                            <div style={s.divLine}/>
                            <span style={s.divText}>HealthCare</span>
                            <div style={s.divLine}/>
                        </div>
                        <p style={s.footer}>
                            Pas encore de compte ?{' '}
                            <Link to="/register" style={s.lnk}>S'inscrire ici</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const s = {
    page: {
        minHeight: '100vh',
        display: 'flex',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        background: '#fff',
    },

    /* ── LEFT blanc ── */
    left: {
        flex: 1,
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 56px',
        position: 'relative',
        overflow: 'hidden',
        borderRight: '1px solid #f0f0f0',
    },
    blob1: {
        position: 'absolute', top: '-100px', right: '-100px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 70%)',
        animation: 'pulse 5s ease-in-out infinite',
    },
    blob2: {
        position: 'absolute', bottom: '-80px', left: '-80px',
        width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(22,163,74,0.06) 0%, transparent 70%)',
        animation: 'pulse 7s ease-in-out infinite 1s',
    },
    blob3: {
        position: 'absolute', top: '40%', left: '60%',
        width: '200px', height: '200px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(22,163,74,0.05) 0%, transparent 70%)',
        animation: 'pulse 6s ease-in-out infinite 2s',
    },
    leftInner: {
        position: 'relative', zIndex: 2,
        maxWidth: '460px', width: '100%',
    },
    logoWrap: {
        marginBottom: '36px',
        animation: 'floatLogo 4s ease-in-out infinite',
        filter: 'drop-shadow(0 12px 28px rgba(22,163,74,0.2))',
        display: 'inline-block',
    },
    logo: {
        height: '160px',
        display: 'block',
    },
    ltag: {
        fontSize: '10px', letterSpacing: '3px',
        color: '#16a34a', fontWeight: '700',
        margin: '0 0 14px',
    },
    lh1: {
        fontSize: '48px', fontWeight: '900',
        color: '#0f172a', margin: '0 0 18px',
        lineHeight: 1.15, letterSpacing: '-1px',
    },
    laccent: { color: '#16a34a' },
    ldesc: {
        fontSize: '15px', color: '#64748b',
        lineHeight: 1.85, margin: '0 0 32px', maxWidth: '380px',
    },
    pill: {
        background: '#f0fdf4',
        border: '1px solid #bbf7d0',
        color: '#16a34a', fontSize: '12px', fontWeight: '600',
        padding: '7px 18px', borderRadius: '20px',
    },

    /* ── RIGHT ── */
    right: {
        width: '500px',
        background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '40px',
        animation: 'slideCard 0.6s ease both',
    },
    card: {
        width: '100%',
        background: '#fff',
        borderRadius: '20px',
        padding: '40px 36px',
        boxShadow: '0 8px 48px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)',
        border: '1px solid #f0fdf4',
        position: 'relative', overflow: 'hidden',
    },
    cardTopBar: {
        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
        background: 'linear-gradient(90deg,#064e29,#16a34a,#22c55e,#86efac)',
        backgroundSize: '200% 100%',
        animation: 'gradBar 3s ease infinite',
    },
    cardLogo: {
        height: '80px',
        filter: 'drop-shadow(0 4px 12px rgba(22,163,74,0.15))',
        marginBottom: '8px',
    },
    welcomeTitle: {
        fontSize: '28px', fontWeight: '900',
        color: '#0f172a', margin: '0 0 6px',
    },
    welcomeSub: {
        fontSize: '14px', color: '#94a3b8', margin: 0,
    },
    lbl: {
        display: 'block', fontSize: '13px',
        fontWeight: '600', color: '#374151', marginBottom: '7px',
    },
    ico: {
        position: 'absolute', left: '14px', top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex', alignItems: 'center', pointerEvents: 'none',
    },
    eyeBtn: {
        position: 'absolute', right: '12px', top: '50%',
        transform: 'translateY(-50%)',
        background: 'none', border: 'none',
        cursor: 'pointer', padding: '4px',
        display: 'flex', alignItems: 'center',
    },
    btn: {
        width: '100%', padding: '15px',
        background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
        color: '#fff', border: 'none', borderRadius: '10px',
        fontSize: '15px', fontWeight: '700',
        transition: 'all 0.25s ease',
        boxShadow: '0 6px 20px rgba(22,163,74,0.3)',
        position: 'relative', overflow: 'hidden',
    },
    binner: {
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: '8px',
    },
    spinner: {
        width: '16px', height: '16px',
        border: '2px solid rgba(255,255,255,0.3)',
        borderTop: '2px solid #fff', borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
        display: 'inline-block',
    },
    ripple: {
        position: 'absolute', top: '50%', left: '50%',
        width: '20px', height: '20px',
        background: 'rgba(255,255,255,0.3)', borderRadius: '50%',
        animation: 'rippleOut 0.7s ease-out forwards',
        pointerEvents: 'none',
    },
    divider: {
        display: 'flex', alignItems: 'center',
        gap: '12px', margin: '24px 0 16px',
    },
    divLine: { flex: 1, height: '1px', background: '#f1f5f9' },
    divText: { fontSize: '12px', color: '#94a3b8', whiteSpace: 'nowrap' },
    footer: { textAlign: 'center', color: '#6b7280', fontSize: '14px', margin: 0 },
    lnk: { color: '#16a34a', fontWeight: '700', textDecoration: 'none' },
};