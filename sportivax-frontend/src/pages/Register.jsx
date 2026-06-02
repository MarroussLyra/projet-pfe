import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Register() {
    const { register } = useAuth();
    const navigate      = useNavigate();
    const [form, setForm] = useState({ name:'', email:'', password:'', password_confirmation:'', phone:'' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.password_confirmation) { toast.error('Mots de passe différents'); return; }
        setLoading(true);
        try {
            await register(form);
            toast.success('Compte créé !');
            navigate('/onboarding');
        } catch (err) {
            const errors = err.response?.data?.errors;
            if (errors) Object.values(errors).forEach(e => toast.error(e[0]));
            else toast.error("Erreur lors de l'inscription");
        } finally { setLoading(false); }
    };

    return (
        <div style={s.page}>
            {/* Panneau gauche */}
            <div style={s.left}>
                <div style={s.leftInner}>
                    <div style={s.logoCircle}>
                        <span style={s.logoIcon}>B</span>
                    </div>
                    <p style={s.leftBrand}>BodyFlow</p>
                    <h2 style={s.leftTitle}>Rejoignez-nous !</h2>
                    <p style={s.leftDesc}>
                        Créez votre compte et recevez un programme sport et nutrition 100% personnalisé.
                    </p>
                    <Link to="/login" style={s.leftBtn}>SE CONNECTER</Link>
                </div>
            </div>

            {/* Panneau droit */}
            <div style={s.right}>
                <h1 style={s.rightTitle}>sign up</h1>
                <p style={s.rightSub}>Créez votre espace BodyFlow gratuitement</p>

                <form onSubmit={handleSubmit} style={s.form}>
                    {[
                        { name:'name',                  ph:'Nom complet...',     type:'text',     req:true  },
                        { name:'email',                 ph:'Email...',           type:'email',    req:true  },
                        { name:'phone',                 ph:'Téléphone...',       type:'tel',      req:false },
                        { name:'password',              ph:'Mot de passe...',    type:'password', req:true  },
                        { name:'password_confirmation', ph:'Confirmer MDP...',   type:'password', req:true  },
                    ].map(f => (
                        <input
                            key={f.name} style={s.input}
                            type={f.type} name={f.name}
                            value={form[f.name]} onChange={handleChange}
                            placeholder={f.ph} required={f.req}
                            onFocus={e => e.target.style.borderColor = '#0F766E'}
                            onBlur={e  => e.target.style.borderColor = 'transparent'}
                        />
                    ))}
                    <button
                        type="submit" disabled={loading}
                        style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
                        onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#0a6560'; }}
                        onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#0F766E'; }}
                    >
                        {loading ? 'CRÉATION...' : 'CRÉER MON COMPTE'}
                    </button>
                </form>

                <p style={s.footerText}>
                    Déjà un compte ?{' '}
                    <Link to="/login" style={s.footerLink}>sign in</Link>
                </p>
            </div>
        </div>
    );
}

const s = {
    page: {
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', background: '#f0f4f3',
        fontFamily: "'Segoe UI', sans-serif", padding: '20px',
    },
    left: {
        width: '320px', minHeight: '520px',
        background: 'linear-gradient(160deg, #1a8a5a 0%, #0F766E 60%, #0a5c54 100%)',
        borderRadius: '32px 32px 120px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 32px', boxShadow: '0 20px 60px rgba(15,118,110,0.35)',
        position: 'relative', overflow: 'hidden',
    },
    leftInner: {
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center',
    },
    logoCircle: {
        width: '64px', height: '64px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)', border: '2px solid rgba(255,255,255,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '12px',
    },
    logoIcon: { fontSize: '28px', fontWeight: '800', color: '#fff' },
    leftBrand: { color: 'rgba(255,255,255,0.9)', fontSize: '16px', fontWeight: '500', margin: '0 0 24px 0', letterSpacing: '1px' },
    leftTitle: { fontSize: '26px', fontWeight: '800', color: '#fff', margin: '0 0 16px 0', lineHeight: 1.2 },
    leftDesc: { fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, margin: '0 0 32px 0' },
    leftBtn: {
        border: '2px solid rgba(255,255,255,0.6)', color: '#fff',
        padding: '11px 32px', borderRadius: '50px', fontSize: '12px',
        fontWeight: '700', letterSpacing: '1.5px', textDecoration: 'none',
    },
    right: {
        flex: 1, maxWidth: '440px', background: '#fff',
        borderRadius: '32px', padding: '48px 44px',
        marginLeft: '-20px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
    },
    rightTitle: {
        fontSize: '36px', fontWeight: '700', color: '#0F766E',
        margin: '0 0 8px 0', fontFamily: 'Georgia, serif',
    },
    rightSub: { fontSize: '13px', color: '#9CA3AF', margin: '0 0 28px 0' },
    form: { display: 'flex', flexDirection: 'column', gap: '12px' },
    input: {
        padding: '13px 22px', borderRadius: '50px',
        border: '2px solid transparent', background: '#e8f5f0',
        color: '#1F2937', fontSize: '14px', outline: 'none',
        transition: 'border-color 0.2s', fontFamily: "'Segoe UI', sans-serif",
    },
    btn: {
        background: '#0F766E', color: '#fff', border: 'none',
        padding: '14px', borderRadius: '50px', fontSize: '13px',
        fontWeight: '700', letterSpacing: '1.5px', cursor: 'pointer',
        marginTop: '6px', transition: 'background 0.2s',
        boxShadow: '0 6px 20px rgba(15,118,110,0.3)',
    },
    footerText: { textAlign: 'center', color: '#6B7280', fontSize: '14px', margin: '20px 0 0 0' },
    footerLink: { color: '#0F766E', fontWeight: '700', textDecoration: 'none' },
};