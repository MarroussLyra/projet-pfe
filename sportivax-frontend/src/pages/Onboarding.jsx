import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const TOTAL = 5;

export default function Onboarding() {
    const navigate = useNavigate();
    const [step, setStep]       = useState(1);
    const [loading, setLoading] = useState(false);
    const [form, setForm]       = useState({
        age: '', weight: '', height: '', gender: '',
        objective: '', activity_level: '',
        has_diabetes: false, has_hypertension: false,
        has_obesity: false, ramadan_active: false,
    });

    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

    // ── Step 1 : Données physiques ──────────────────────────────────
    const Step1 = () => (
        <div style={s.stepWrap}>
            <p style={s.stepTag}>ÉTAPE 1 / {TOTAL}</p>
            <h2 style={s.stepTitle}>Vos données physiques</h2>
            <p style={s.stepSub}>Ces données servent à calculer votre BMI, BMR et TDEE</p>
            <div style={s.grid2}>
                <Field label="Âge (ans)">
                    <input style={s.input} type="number" min="10" max="100"
                        value={form.age}
                        onChange={e => set('age', e.target.value)}
                        placeholder="25"
                        onFocus={e => e.target.style.borderColor = '#1a6b52'}
                        onBlur={e  => e.target.style.borderColor = '#e2e8f0'} />
                </Field>
                <Field label="Poids (kg)">
                    <input style={s.input} type="number" min="30" max="300"
                        value={form.weight}
                        onChange={e => set('weight', e.target.value)}
                        placeholder="70"
                        onFocus={e => e.target.style.borderColor = '#1a6b52'}
                        onBlur={e  => e.target.style.borderColor = '#e2e8f0'} />
                </Field>
                <Field label="Taille (cm)">
                    <input style={s.input} type="number" min="100" max="250"
                        value={form.height}
                        onChange={e => set('height', e.target.value)}
                        placeholder="170"
                        onFocus={e => e.target.style.borderColor = '#1a6b52'}
                        onBlur={e  => e.target.style.borderColor = '#e2e8f0'} />
                </Field>
                <Field label="Genre">
                    <div style={s.toggleRow}>
                        {[['male','Homme'],['female','Femme']].map(([v,l]) => (
                            <button key={v} style={{
                                ...s.toggleBtn,
                                ...(form.gender === v ? s.toggleActive : {})
                            }} onClick={() => set('gender', v)}>
                                {l}
                            </button>
                        ))}
                    </div>
                </Field>
            </div>
        </div>
    );

    // ── Step 2 : Objectif ───────────────────────────────────────────
    const Step2 = () => (
        <div style={s.stepWrap}>
            <p style={s.stepTag}>ÉTAPE 2 / {TOTAL}</p>
            <h2 style={s.stepTitle}>Votre objectif</h2>
            <p style={s.stepSub}>BodyFlow va adapter votre programme selon cet objectif</p>
            <div style={s.objGrid}>
                {[
                    { v:'weight_loss',  title:'Perte de poids',  desc:'Déficit calorique + cardio intensif',  icon:'📉' },
                    { v:'muscle_gain',  title:'Prise de masse',  desc:'Surplus calorique + musculation lourde',icon:'💪' },
                    { v:'maintenance',  title:'Maintien',        desc:'Équilibre calorique + sport varié',     icon:'⚖️' },
                    { v:'endurance',    title:'Endurance',       desc:'Cardio longue durée + énergie',         icon:'🏃' },
                ].map(obj => (
                    <div key={obj.v}
                        style={{
                            ...s.objCard,
                            ...(form.objective === obj.v ? s.objActive : {})
                        }}
                        onClick={() => set('objective', obj.v)}>
                        <span style={s.objIcon}>{obj.icon}</span>
                        <p style={s.objTitle}>{obj.title}</p>
                        <p style={s.objDesc}>{obj.desc}</p>
                        {form.objective === obj.v && (
                            <div style={s.checkBadge}>✓</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    // ── Step 3 : Niveau d'activité ──────────────────────────────────
    const Step3 = () => (
        <div style={s.stepWrap}>
            <p style={s.stepTag}>ÉTAPE 3 / {TOTAL}</p>
            <h2 style={s.stepTitle}>Niveau d'activité physique</h2>
            <p style={s.stepSub}>Indiquez votre niveau actuel de pratique sportive</p>
            <div style={s.actList}>
                {[
                    { v:'sedentary',   title:'Sédentaire',      desc:'Peu ou pas d\'exercice — travail de bureau' },
                    { v:'light',       title:'Légèrement actif',desc:'Exercice léger 1-3 jours/semaine'          },
                    { v:'moderate',    title:'Modérément actif', desc:'Exercice modéré 3-5 jours/semaine'         },
                    { v:'very_active', title:'Très actif',       desc:'Exercice intense 6-7 jours/semaine'         },
                ].map(act => (
                    <div key={act.v}
                        style={{
                            ...s.actCard,
                            ...(form.activity_level === act.v ? s.actActive : {})
                        }}
                        onClick={() => set('activity_level', act.v)}>
                        <div style={s.actLeft}>
                            <div style={{
                                ...s.actDot,
                                background: form.activity_level === act.v ? '#1a6b52' : '#e2e8f0'
                            }} />
                            <div>
                                <p style={s.actTitle}>{act.title}</p>
                                <p style={s.actDesc}>{act.desc}</p>
                            </div>
                        </div>
                        {form.activity_level === act.v && (
                            <span style={s.actCheck}>✓</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    // ── Step 4 : Santé ──────────────────────────────────────────────
    const Step4 = () => (
        <div style={s.stepWrap}>
            <p style={s.stepTag}>ÉTAPE 4 / {TOTAL}</p>
            <h2 style={s.stepTitle}>Votre état de santé</h2>
            <p style={s.stepSub}>Ces informations permettent d'adapter votre programme médicalement</p>
            <div style={s.healthList}>
                {[
                    { k:'has_diabetes',     title:'Diabète',      desc:'Adapte les aliments (indice glycémique bas) et les exercices'    },
                    { k:'has_hypertension', title:'Hypertension',  desc:'Adapte les exercices (faible intensité) et les aliments (sodium)' },
                    { k:'has_obesity',      title:'Obésité',       desc:'Programme progressif adapté et calories contrôlées'              },
                    { k:'ramadan_active',   title:'Mode Ramadan',  desc:'Planning suhoor 35% / iftar 50% / snack 15%'                     },
                ].map(h => (
                    <div key={h.k}
                        style={{
                            ...s.healthCard,
                            ...(form[h.k] ? s.healthActive : {})
                        }}
                        onClick={() => set(h.k, !form[h.k])}>
                        <div>
                            <p style={s.healthTitle}>{h.title}</p>
                            <p style={s.healthDesc}>{h.desc}</p>
                        </div>
                        <div style={{
                            ...s.toggle,
                            background: form[h.k] ? '#1a6b52' : '#e2e8f0'
                        }}>
                            <div style={{
                                ...s.toggleDot,
                                transform: form[h.k] ? 'translateX(20px)' : 'translateX(2px)'
                            }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    // ── Step 5 : Résumé ─────────────────────────────────────────────
    const bmi = form.weight && form.height
        ? (parseFloat(form.weight) / Math.pow(parseFloat(form.height) / 100, 2)).toFixed(1)
        : '—';

    const actFactors = {
        sedentary: 1.2, light: 1.375, moderate: 1.55, very_active: 1.725
    };
    const bmr = form.weight && form.height && form.age && form.gender
        ? form.gender === 'male'
            ? Math.round(88.36 + 13.4 * form.weight + 4.8 * form.height - 5.7 * form.age)
            : Math.round(447.6 + 9.25 * form.weight + 3.1 * form.height - 4.3 * form.age)
        : 0;
    const tdee = bmr
        ? Math.round(bmr * (actFactors[form.activity_level] || 1.55))
        : 0;
    const caloTarget = {
        weight_loss: tdee - 500,
        muscle_gain: tdee + 300,
        maintenance: tdee,
        endurance:   tdee + 100,
    }[form.objective] || tdee;

    const Step5 = () => (
        <div style={s.stepWrap}>
            <p style={s.stepTag}>ÉTAPE 5 / {TOTAL}</p>
            <h2 style={s.stepTitle}>Résumé de votre profil</h2>
            <p style={s.stepSub}>Vérifiez vos données avant de générer votre programme</p>

            <div style={s.summaryGrid}>
                {[
                    { label:'BMI',                value: bmi,          unit: 'kg/m²'   },
                    { label:'Métabolisme de base', value: bmr || '—',  unit: 'kcal/j'  },
                    { label:'Dépense totale',      value: tdee || '—', unit: 'kcal/j'  },
                    { label:'Objectif calorique',  value: caloTarget || '—', unit: 'kcal/j' },
                ].map((item, i) => (
                    <div key={i} style={s.summaryCard}>
                        <p style={s.summaryLabel}>{item.label}</p>
                        <p style={s.summaryValue}>{item.value}</p>
                        <p style={s.summaryUnit}>{item.unit}</p>
                    </div>
                ))}
            </div>

            <div style={s.profileSummary}>
                <div style={s.profileRow}>
                    <span style={s.profileKey}>Objectif</span>
                    <span style={s.profileVal}>{form.objective?.replace('_',' ')}</span>
                </div>
                <div style={s.profileRow}>
                    <span style={s.profileKey}>Activité</span>
                    <span style={s.profileVal}>{form.activity_level?.replace('_',' ')}</span>
                </div>
                {form.has_diabetes     && <div style={s.badge}>Diabète activé</div>}
                {form.has_hypertension && <div style={s.badge}>Hypertension activé</div>}
                {form.ramadan_active   && <div style={s.badge}>Mode Ramadan activé</div>}
            </div>
        </div>
    );

    // ── Validation ──────────────────────────────────────────────────
    const canNext = () => {
        if (step === 1) return form.age && form.weight && form.height && form.gender;
        if (step === 2) return form.objective;
        if (step === 3) return form.activity_level;
        return true;
    };

    // ── Submit ──────────────────────────────────────────────────────
    const handleSubmit = async () => {
        setLoading(true);
        try {
            await api.post('/health-profile', {
                age:              parseInt(form.age),
                weight:           parseFloat(form.weight),
                height:           parseFloat(form.height),
                gender:           form.gender,
                objective:        form.objective,
                activity_level:   form.activity_level,
                has_diabetes:     form.has_diabetes,
                has_hypertension: form.has_hypertension,
                has_obesity:      form.has_obesity,
                ramadan_active:   form.ramadan_active,
            });

            toast.success('Profil créé ! Génération de votre programme...');

            await api.post('/plans/generate');

            toast.success('Programme généré avec succès !');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Erreur lors de la création du profil');
        } finally {
            setLoading(false);
        }
    };

    const steps = [Step1, Step2, Step3, Step4, Step5];
    const StepComponent = steps[step - 1];

    return (
        <div style={s.page}>
            <div style={s.container}>

                {/* Header */}
                <div style={s.header}>
                    <h1 style={s.logo}>
                        BODY<span style={s.logoAccent}>FLOW</span>
                    </h1>
                    <p style={s.headerSub}>Créez votre espace personnalisé</p>
                </div>

                {/* Progress bar */}
                <div style={s.progressWrap}>
                    {[1,2,3,4,5].map(n => (
                        <div key={n} style={{
                            ...s.progressStep,
                            background: n <= step ? '#1a6b52' : '#e2e8f0',
                        }}>
                            {n < step ? '✓' : n}
                        </div>
                    ))}
                    <div style={s.progressBar}>
                        <div style={{
                            ...s.progressFill,
                            width: `${((step - 1) / (TOTAL - 1)) * 100}%`
                        }} />
                    </div>
                </div>

                {/* Card */}
                <div style={s.card}>
                    <StepComponent />

                    {/* Buttons */}
                    <div style={s.btnRow}>
                        {step > 1 && (
                            <button
                                style={s.btnBack}
                                onClick={() => setStep(s => s - 1)}>
                                ← Précédent
                            </button>
                        )}
                        <div style={{ flex: 1 }} />
                        {step < TOTAL ? (
                            <button
                                style={{
                                    ...s.btnNext,
                                    opacity: canNext() ? 1 : 0.4,
                                    cursor: canNext() ? 'pointer' : 'not-allowed',
                                }}
                                onClick={() => canNext() && setStep(s => s + 1)}>
                                Suivant →
                            </button>
                        ) : (
                            <button
                                style={{
                                    ...s.btnGenerate,
                                    opacity: loading ? 0.7 : 1,
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                }}
                                disabled={loading}
                                onClick={handleSubmit}>
                                {loading ? 'Génération en cours...' : 'Générer mon programme'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── Helper ──────────────────────────────────────────────────────────
function Field({ label, children }) {
    return (
        <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
            <label style={s.label}>{label}</label>
            {children}
        </div>
    );
}

// ── Styles ───────────────────────────────────────────────────────────
const s = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f0f7f4 0%, #e8f5f0 100%)',
        fontFamily: "'Segoe UI', sans-serif",
        padding: '32px 16px',
    },
    container: {
        maxWidth: '700px',
        margin: '0 auto',
    },
    header: {
        textAlign: 'center',
        marginBottom: '32px',
    },
    logo: {
        fontSize: '28px',
        fontWeight: '900',
        color: '#1a2820',
        letterSpacing: '3px',
        margin: '0 0 6px 0',
    },
    logoAccent: { color: '#1a6b52' },
    headerSub: {
        fontSize: '14px',
        color: '#6b7c75',
        margin: 0,
    },

    // Progress
    progressWrap: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '24px',
        position: 'relative',
        justifyContent: 'center',
    },
    progressStep: {
        width: '36px', height: '36px',
        borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '13px', fontWeight: '700',
        color: '#fff',
        zIndex: 1,
        transition: 'background 0.3s',
    },
    progressBar: {
        position: 'absolute',
        top: '18px', left: '18px', right: '18px',
        height: '3px',
        background: '#e2e8f0',
        zIndex: 0,
    },
    progressFill: {
        height: '100%',
        background: '#1a6b52',
        transition: 'width 0.3s',
        borderRadius: '2px',
    },

    // Card
    card: {
        background: '#fff',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    },
    stepWrap: { marginBottom: '32px' },
    stepTag: {
        fontSize: '11px',
        letterSpacing: '2px',
        color: '#1a6b52',
        fontWeight: '700',
        margin: '0 0 8px 0',
    },
    stepTitle: {
        fontSize: '26px',
        fontWeight: '800',
        color: '#1a2820',
        margin: '0 0 8px 0',
    },
    stepSub: {
        fontSize: '14px',
        color: '#6b7c75',
        margin: '0 0 28px 0',
    },

    // Grid
    grid2: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
    },
    label: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#374151',
        letterSpacing: '0.5px',
    },
    input: {
        padding: '12px 16px',
        borderRadius: '10px',
        border: '1.5px solid #e2e8f0',
        fontSize: '15px',
        outline: 'none',
        transition: 'border-color 0.2s',
        width: '100%',
        boxSizing: 'border-box',
        color: '#1a2820',
    },
    toggleRow: {
        display: 'flex',
        gap: '10px',
    },
    toggleBtn: {
        flex: 1,
        padding: '12px',
        borderRadius: '10px',
        border: '1.5px solid #e2e8f0',
        background: '#fff',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        color: '#374151',
        transition: 'all 0.2s',
    },
    toggleActive: {
        background: '#1a6b52',
        color: '#fff',
        border: '1.5px solid #1a6b52',
    },

    // Objectif
    objGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
    },
    objCard: {
        border: '2px solid #e2e8f0',
        borderRadius: '14px',
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        position: 'relative',
        background: '#fff',
    },
    objActive: {
        border: '2px solid #1a6b52',
        background: '#f0f9f5',
    },
    objIcon: { fontSize: '28px' },
    objTitle: {
        fontSize: '15px',
        fontWeight: '700',
        color: '#1a2820',
        margin: '8px 0 4px 0',
    },
    objDesc: {
        fontSize: '12px',
        color: '#6b7c75',
        margin: 0,
        lineHeight: 1.5,
    },
    checkBadge: {
        position: 'absolute',
        top: '12px', right: '12px',
        width: '22px', height: '22px',
        borderRadius: '50%',
        background: '#1a6b52',
        color: '#fff',
        fontSize: '12px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: '700',
    },

    // Activité
    actList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    actCard: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1.5px solid #e2e8f0',
        borderRadius: '12px',
        padding: '16px 20px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        background: '#fff',
    },
    actActive: {
        border: '1.5px solid #1a6b52',
        background: '#f0f9f5',
    },
    actLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
    },
    actDot: {
        width: '18px', height: '18px',
        borderRadius: '50%',
        flexShrink: 0,
        transition: 'background 0.2s',
    },
    actTitle: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1a2820',
        margin: '0 0 2px 0',
    },
    actDesc: {
        fontSize: '12px',
        color: '#6b7c75',
        margin: 0,
    },
    actCheck: {
        color: '#1a6b52',
        fontWeight: '700',
        fontSize: '16px',
    },

    // Santé
    healthList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    healthCard: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1.5px solid #e2e8f0',
        borderRadius: '12px',
        padding: '16px 20px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        background: '#fff',
    },
    healthActive: {
        border: '1.5px solid #1a6b52',
        background: '#f0f9f5',
    },
    healthTitle: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1a2820',
        margin: '0 0 3px 0',
    },
    healthDesc: {
        fontSize: '12px',
        color: '#6b7c75',
        margin: 0,
        maxWidth: '460px',
    },
    toggle: {
        width: '44px', height: '24px',
        borderRadius: '12px',
        position: 'relative',
        flexShrink: 0,
        transition: 'background 0.2s',
        cursor: 'pointer',
    },
    toggleDot: {
        position: 'absolute',
        top: '2px',
        width: '20px', height: '20px',
        borderRadius: '50%',
        background: '#fff',
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
        transition: 'transform 0.2s',
    },

    // Résumé
    summaryGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
        marginBottom: '24px',
    },
    summaryCard: {
        background: '#f0f9f5',
        border: '1px solid #c8e6da',
        borderRadius: '12px',
        padding: '16px 12px',
        textAlign: 'center',
    },
    summaryLabel: {
        fontSize: '10px',
        color: '#6b7c75',
        fontWeight: '600',
        letterSpacing: '0.5px',
        margin: '0 0 6px 0',
        textTransform: 'uppercase',
    },
    summaryValue: {
        fontSize: '22px',
        fontWeight: '800',
        color: '#1a6b52',
        margin: '0 0 2px 0',
    },
    summaryUnit: {
        fontSize: '10px',
        color: '#6b7c75',
        margin: 0,
    },
    profileSummary: {
        background: '#f8faf9',
        borderRadius: '12px',
        padding: '16px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        alignItems: 'center',
    },
    profileRow: {
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
    },
    profileKey: {
        fontSize: '12px',
        color: '#6b7c75',
        fontWeight: '500',
    },
    profileVal: {
        fontSize: '13px',
        fontWeight: '700',
        color: '#1a2820',
        textTransform: 'capitalize',
    },
    badge: {
        background: '#1a6b52',
        color: '#fff',
        fontSize: '11px',
        fontWeight: '600',
        padding: '4px 10px',
        borderRadius: '20px',
    },

    // Buttons
    btnRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        paddingTop: '20px',
        borderTop: '1px solid #f0f4f2',
    },
    btnBack: {
        padding: '12px 24px',
        borderRadius: '10px',
        border: '1.5px solid #e2e8f0',
        background: '#fff',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        color: '#374151',
    },
    btnNext: {
        padding: '12px 32px',
        borderRadius: '10px',
        border: 'none',
        background: '#1a6b52',
        color: '#fff',
        fontSize: '14px',
        fontWeight: '700',
        transition: 'opacity 0.2s',
    },
    btnGenerate: {
        padding: '14px 36px',
        borderRadius: '10px',
        border: 'none',
        background: 'linear-gradient(135deg, #1a6b52, #2d9b72)',
        color: '#fff',
        fontSize: '15px',
        fontWeight: '800',
        letterSpacing: '0.5px',
        boxShadow: '0 4px 16px rgba(26,107,82,0.4)',
        transition: 'opacity 0.2s',
    },
};