import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const API_BASE = 'http://localhost:8000';

const CAT_STYLE = {
    cardio:      { bg: '#dcfce7', text: '#15803d', border: '#bbf7d0', label: 'Cardio' },
    strength:    { bg: '#dbeafe', text: '#1d4ed8', border: '#bfdbfe', label: 'Musculation' },
    hiit:        { bg: '#fef9c3', text: '#a16207', border: '#fde047', label: 'HIIT' },
    flexibility: { bg: '#ede9fe', text: '#6d28d9', border: '#ddd6fe', label: 'Flexibilité' },
    yoga:        { bg: '#fce7f3', text: '#be185d', border: '#fbcfe8', label: 'Yoga' },
};

// ── Carte exercice ────────────────────────────────────────────────
function ExerciseCard({ ex, onLog }) {
    const [imgErr,  setImgErr]  = useState(false);
    const [logging, setLogging] = useState(false);
    const [logged,  setLogged]  = useState(false);

    const catStyle = CAT_STYLE[ex.category] || CAT_STYLE.strength;
    const gifSrc = ex.gif_url
        ? (ex.gif_url.startsWith('http') ? ex.gif_url : `${API_BASE}${ex.gif_url}`)
        : null;

    const handleLog = async () => {
        setLogging(true);
        try {
            await api.post('/workout-logs', {
                exercise_id:      ex.id,
                date:             new Date().toISOString().split('T')[0],
                duration_minutes: ex.duration || ex.duration_minutes || 20,
                intensity:        'medium',
                sets_done:        ex.sets  || 3,
                reps_done:        ex.reps  || 12,
            });
            setLogged(true);
            if (onLog) onLog();
            toast.success('Séance enregistrée !');
        } catch {
            toast.error('Erreur lors de l\'enregistrement');
        } finally {
            setLogging(false);
        }
    };

    return (
        <div style={s.card}>
            <div style={s.gifBox}>
                {gifSrc && !imgErr ? (
                    <img src={gifSrc} alt={ex.name} style={s.gif}
                        loading="lazy" onError={() => setImgErr(true)} />
                ) : (
                    <div style={s.noGif}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                            stroke="#cbd5e1" strokeWidth="2">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                )}
                <span style={{
                    ...s.catBadge,
                    background: catStyle.bg,
                    color: catStyle.text,
                    border: `1px solid ${catStyle.border}`,
                }}>
                    {catStyle.label}
                </span>
            </div>

            <div style={s.cardBody}>
                <p style={s.name}>{ex.name}</p>
                <div style={s.divider} />
                <div style={s.statsRow}>
                    <div style={s.stat}>
                        <p style={s.statLabel}>Durée</p>
                        <p style={s.statValue}>{ex.duration || ex.duration_minutes || 20} min</p>
                    </div>
                    <div style={s.statSep} />
                    <div style={s.stat}>
                        <p style={s.statLabel}>Cal/h</p>
                        <p style={s.statValue}>{ex.calories || ex.calories_burned_per_hour || '—'}</p>
                    </div>
                    {ex.sets && ex.reps && (
                        <>
                            <div style={s.statSep} />
                            <div style={s.stat}>
                                <p style={s.statLabel}>Séries</p>
                                <p style={s.statValue}>{ex.sets} × {ex.reps}</p>
                            </div>
                        </>
                    )}
                    {ex.difficulty && (
                        <>
                            <div style={s.statSep} />
                            <div style={s.stat}>
                                <p style={s.statLabel}>Niveau</p>
                                <p style={s.statValue}>{ex.difficulty}</p>
                            </div>
                        </>
                    )}
                </div>

                <button style={{
                    ...s.logBtn,
                    background:  logged ? '#f0fdf4' : '#fff',
                    color:       logged ? '#16a34a' : '#64748b',
                    borderColor: logged ? '#bbf7d0' : '#e2e8f0',
                    cursor: logging ? 'not-allowed' : 'pointer',
                }}
                    onClick={handleLog}
                    disabled={logging || logged}>
                    {logged ? '✓ Séance enregistrée' : logging ? 'Enregistrement...' : '+ Marquer comme fait'}
                </button>
            </div>
        </div>
    );
}

// ── Composant principal ───────────────────────────────────────────
export default function Sport() {
    const [plan,       setPlan]       = useState(null);
    const [exercises,  setExercises]  = useState([]);
    const [loading,    setLoading]    = useState(true);
    const [search,     setSearch]     = useState('');
    const [category,   setCategory]   = useState('');
    const [viewMode,   setViewMode]   = useState('plan');
    const [activeWeek, setActiveWeek] = useState(0);
    const [activeDay,  setActiveDay]  = useState(0);

    // ── Charger le plan personnalisé ──────────────────────────
    const loadPlan = useCallback(() => {
        setLoading(true);
        api.get('/plans/workout')
            .then(r => {
                const p = r.data.workout_plan;
                setPlan(p || null);
                if (!p) setViewMode('all');
            })
            .catch(() => { setPlan(null); setViewMode('all'); })
            .finally(() => setLoading(false));
    }, []);

    // ── Charger la bibliothèque d'exercices ───────────────────
    const loadExercises = useCallback(() => {
        setLoading(true);
        const params = {};
        if (search)   params.search   = search;
        if (category) params.category = category;
        api.get('/exercises', { params })
            .then(r => setExercises(r.data.exercises ?? r.data ?? []))
            .finally(() => setLoading(false));
    }, [search, category]);

    useEffect(() => {
        if (viewMode === 'plan') loadPlan();
        else loadExercises();
    }, [viewMode]);

    // ── Parser JSON si besoin ─────────────────────────────────
    const parseWeeks = (raw) => {
        if (!raw) return [];
        if (Array.isArray(raw)) return raw;
        try { return JSON.parse(raw); } catch { return []; }
    };

    // ── Vue Plan personnalisé ─────────────────────────────────
    const PlanView = () => {
        if (!plan) return (
            <div style={s.emptyBox}>
                <p style={s.emptyTitle}>Aucun programme généré</p>
                <p style={s.emptySub}>Complétez votre profil santé pour obtenir votre programme.</p>
                <button style={s.switchBtn} onClick={() => setViewMode('all')}>
                    Voir la bibliothèque →
                </button>
            </div>
        );

        const weeks = parseWeeks(plan.exercises);

        if (weeks.length === 0) return (
            <div style={s.emptyBox}>
                <p style={s.emptyTitle}>Programme vide</p>
                <p style={s.emptySub}>Regénérez votre programme depuis l'onboarding.</p>
            </div>
        );

        const currentWeek  = weeks[activeWeek] || weeks[0];
        const days         = currentWeek?.days || [];
        const currentDay   = days[activeDay]   || days[0];
        const dayExercises = currentDay?.exercises || [];

        return (
            <div>
                {/* Banner */}
                <div style={s.planBanner}>
                    <div>
                        <p style={s.planTag}>MON PROGRAMME PERSONNALISÉ</p>
                        <h2 style={s.planTitle}>{plan.title}</h2>
                        <p style={s.planSub}>
                            {plan.duration_weeks} semaines · {plan.sessions_per_week} séances/semaine
                        </p>
                    </div>
                    <div style={s.planStats}>
                        <div style={s.planStat}>
                            <p style={s.planStatNum}>{plan.duration_weeks}</p>
                            <p style={s.planStatLabel}>Semaines</p>
                        </div>
                        <div style={s.planStat}>
                            <p style={s.planStatNum}>{plan.sessions_per_week}</p>
                            <p style={s.planStatLabel}>Séances/sem</p>
                        </div>
                        <div style={s.planStat}>
                            <p style={s.planStatNum}>{weeks.reduce((a, w) => a + (w.days?.length || 0), 0)}</p>
                            <p style={s.planStatLabel}>Total jours</p>
                        </div>
                    </div>
                </div>

                {/* Sélecteur semaine */}
                <div style={s.selectorRow}>
                    <span style={s.selectorLabel}>SEMAINE</span>
                    <div style={s.selectorTabs}>
                        {weeks.map((w, i) => (
                            <button key={i}
                                style={{ ...s.tab, ...(activeWeek === i ? s.tabActive : {}) }}
                                onClick={() => { setActiveWeek(i); setActiveDay(0); }}>
                                S{w.week}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sélecteur jour */}
                {days.length > 0 && (
                    <div style={s.selectorRow}>
                        <span style={s.selectorLabel}>JOUR</span>
                        <div style={s.selectorTabs}>
                            {days.map((d, i) => (
                                <button key={i}
                                    style={{ ...s.tab, ...(activeDay === i ? s.tabDayActive : {}) }}
                                    onClick={() => setActiveDay(i)}>
                                    {d.day}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Exercices du jour */}
                {dayExercises.length > 0 ? (
                    <>
                        <p style={s.sectionSub}>
                            {currentDay?.day} — {dayExercises.length} exercices
                        </p>
                        <div style={s.grid}>
                            {dayExercises.map((ex, i) => (
                                <ExerciseCard key={i} ex={ex} onLog={loadPlan} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div style={s.emptyBox}>
                        <p style={s.emptySub}>Aucun exercice pour ce jour.</p>
                    </div>
                )}
            </div>
        );
    };

    // ── Vue Bibliothèque ──────────────────────────────────────
    const LibraryView = () => (
        <div>
            <div style={s.filterBar}>
                <input style={s.searchInput}
                    placeholder="Rechercher un exercice..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && loadExercises()} />
                <select style={s.select} value={category}
                    onChange={e => setCategory(e.target.value)}>
                    <option value="">Toutes les catégories</option>
                    <option value="strength">Musculation</option>
                    <option value="cardio">Cardio</option>
                    <option value="hiit">HIIT</option>
                    <option value="flexibility">Flexibilité</option>
                    <option value="yoga">Yoga</option>
                </select>
                <button style={s.searchBtn} onClick={loadExercises}>
                    Rechercher
                </button>
            </div>

            {loading ? (
                <div style={s.stateBox}>
                    <div style={s.spinner} />
                    <p style={s.stateText}>Chargement...</p>
                </div>
            ) : (
                <>
                    <p style={s.sectionSub}>{exercises.length} exercices</p>
                    <div style={s.grid}>
                        {exercises.map(ex => (
                            <ExerciseCard key={ex.id} ex={ex} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );

    return (
        <div style={s.page}>
            {/* Header */}
            <div style={s.header}>
                <div>
                    <p style={s.breadcrumb}>Mon espace / Sport</p>
                    <h1 style={s.title}>Espace Sport</h1>
                </div>
                <div style={s.toggle}>
                    <button style={{ ...s.toggleBtn, ...(viewMode === 'plan' ? s.toggleActive : {}) }}
                        onClick={() => setViewMode('plan')}>
                        Mon programme
                    </button>
                    <button style={{ ...s.toggleBtn, ...(viewMode === 'all' ? s.toggleActive : {}) }}
                        onClick={() => setViewMode('all')}>
                        Tous les exercices
                    </button>
                </div>
            </div>

            {loading && viewMode === 'plan' ? (
                <div style={s.stateBox}>
                    <div style={s.spinner} />
                    <p style={s.stateText}>Chargement de votre programme...</p>
                </div>
            ) : viewMode === 'plan' ? (
                <PlanView />
            ) : (
                <LibraryView />
            )}

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

// ── Styles ────────────────────────────────────────────────────────
const s = {
    page:       { background: '#f8fafc', minHeight: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif", color: '#1e293b' },
    header:     { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' },
    breadcrumb: { fontSize: '12px', color: '#94a3b8', margin: '0 0 6px' },
    title:      { fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: 0, letterSpacing: '-0.5px' },
    toggle:     { display: 'flex', background: '#f1f5f9', borderRadius: '10px', padding: '4px', gap: '4px' },
    toggleBtn:  { padding: '8px 20px', borderRadius: '8px', border: 'none', background: 'transparent', fontSize: '13px', fontWeight: '600', cursor: 'pointer', color: '#64748b' },
    toggleActive: { background: '#fff', color: '#0f172a', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },

    planBanner: { background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', borderRadius: '16px', padding: '28px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', color: '#fff', gap: '20px', flexWrap: 'wrap' },
    planTag:    { fontSize: '10px', letterSpacing: '3px', color: '#94a3b8', fontWeight: '700', margin: '0 0 8px' },
    planTitle:  { fontSize: '22px', fontWeight: '900', color: '#fff', margin: '0 0 6px' },
    planSub:    { fontSize: '13px', color: '#94a3b8', margin: 0 },
    planStats:  { display: 'flex', gap: '12px', flexWrap: 'wrap' },
    planStat:   { background: 'rgba(255,255,255,0.08)', borderRadius: '12px', padding: '14px 20px', textAlign: 'center', minWidth: '70px' },
    planStatNum:   { fontSize: '24px', fontWeight: '900', color: '#c8ff00', margin: 0 },
    planStatLabel: { fontSize: '9px', color: '#94a3b8', margin: '3px 0 0', textTransform: 'uppercase', letterSpacing: '1px' },

    selectorRow:  { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' },
    selectorLabel:{ fontSize: '10px', color: '#94a3b8', fontWeight: '700', letterSpacing: '2px', minWidth: '60px' },
    selectorTabs: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
    tab:       { padding: '7px 14px', borderRadius: '8px', border: '1.5px solid #e2e8f0', background: '#fff', color: '#64748b', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
    tabActive:    { background: '#0f172a', color: '#fff', borderColor: '#0f172a' },
    tabDayActive: { background: '#16a34a', color: '#fff', borderColor: '#16a34a' },

    sectionSub: { fontSize: '13px', color: '#94a3b8', margin: '16px 0' },

    filterBar:   { display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' },
    searchInput: { flex: 1, minWidth: '200px', padding: '11px 16px', background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '10px', color: '#0f172a', fontSize: '13px', outline: 'none' },
    select:      { padding: '11px 14px', background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '10px', color: '#0f172a', fontSize: '13px', outline: 'none', cursor: 'pointer' },
    searchBtn:   { padding: '11px 22px', background: '#16a34a', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '13px', fontWeight: '700', cursor: 'pointer' },

    stateBox:  { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '14px' },
    spinner:   { width: '34px', height: '34px', border: '3px solid #dcfce7', borderTop: '3px solid #16a34a', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
    stateText: { color: '#94a3b8', fontSize: '14px', margin: 0 },

    emptyBox:   { textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0' },
    emptyTitle: { fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px' },
    emptySub:   { fontSize: '14px', color: '#94a3b8', margin: '0 0 20px' },
    switchBtn:  { padding: '10px 24px', background: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },

    grid:     { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '18px' },
    card:     { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' },
    gifBox:   { position: 'relative', background: '#f8fafc', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderBottom: '1px solid #f1f5f9' },
    gif:      { width: '100%', height: '100%', objectFit: 'cover' },
    noGif:    { display: 'flex', alignItems: 'center', justifyContent: 'center' },
    catBadge: { position: 'absolute', top: '10px', right: '10px', fontSize: '10px', fontWeight: '700', padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.5px' },
    cardBody: { padding: '14px 16px' },
    name:     { fontSize: '13px', fontWeight: '700', color: '#0f172a', margin: '0 0 10px', textTransform: 'capitalize', lineHeight: 1.3 },
    divider:  { height: '1px', background: '#f1f5f9', marginBottom: '10px' },
    statsRow: { display: 'flex', alignItems: 'center', background: '#f8fafc', borderRadius: '8px', padding: '8px 0', marginBottom: '10px' },
    stat:     { flex: 1, textAlign: 'center', padding: '0 4px' },
    statSep:  { width: '1px', height: '24px', background: '#e2e8f0' },
    statLabel:{ fontSize: '9px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 2px', fontWeight: '600' },
    statValue:{ fontSize: '11px', fontWeight: '700', color: '#0f172a', margin: 0 },
    logBtn:   { width: '100%', padding: '9px', borderRadius: 8, border: '1px solid', fontSize: 12, fontWeight: 600, transition: 'all 0.2s' },
};