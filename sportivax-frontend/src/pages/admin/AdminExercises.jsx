import { useState, useEffect, useCallback } from 'react';
import api from '../../api/axios';

const API_BASE = 'http://localhost:8000';

/* ── Traduction via Claude API ── */
async function translateToFrench(text) {
    if (!text || text.trim() === '') return '';
    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1000,
                system: 'Tu es un traducteur expert en sport et fitness. Traduis le texte en français de manière naturelle et professionnelle. Réponds UNIQUEMENT avec la traduction, sans aucune explication ni ponctuation supplémentaire.',
                messages: [{ role: 'user', content: `Traduis en français : ${text}` }],
            }),
        });
        const data = await response.json();
        return data.content?.[0]?.text?.trim() || text;
    } catch {
        return text;
    }
}

const CAT_STYLE = {
    cardio:      { bg: '#dcfce7', text: '#15803d', border: '#bbf7d0', label: 'Cardio' },
    strength:    { bg: '#dbeafe', text: '#1d4ed8', border: '#bfdbfe', label: 'Musculation' },
    hiit:        { bg: '#fef9c3', text: '#a16207', border: '#fde047', label: 'HIIT' },
    flexibility: { bg: '#ede9fe', text: '#6d28d9', border: '#ddd6fe', label: 'Flexibilité' },
    yoga:        { bg: '#fce7f3', text: '#be185d', border: '#fbcfe8', label: 'Yoga' },
};

const EQUIP_LABEL = {
    dumbbells:  'Haltères',
    barbell:    'Barre olympique',
    machine:    'Machine',
    bodyweight: 'Poids de corps',
    none:       'Sans matériel',
};

const Icon = ({ d, size = 14, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);

/* ── Carte exercice ── */
function ExerciseCard({ ex }) {
    const [frInstructions, setFrInstructions] = useState(null);
    const [translating, setTranslating]       = useState(true);

    const catStyle = CAT_STYLE[ex.category] || CAT_STYLE.strength;

    useEffect(() => {
        let cancelled = false;
        translateToFrench(ex.instructions).then(result => {
            if (!cancelled) {
                setFrInstructions(result);
                setTranslating(false);
            }
        });
        return () => { cancelled = true; };
    }, [ex.instructions]);

    const instructionText = frInstructions ?? '';

    return (
        <div style={s.card}>
            {/* GIF */}
            <div style={s.gifBox}>
                {ex.gif_url ? (
                    <img
                        src={`${API_BASE}${ex.gif_url}`}
                        alt={ex.name}
                        style={s.gif}
                        loading="lazy"
                        onError={e => { e.target.style.display = 'none'; }}
                    />
                ) : (
                    <div style={s.noGif}>
                        <Icon d="M13 10V3L4 14h7v7l9-11h-7z" size={28} color="#cbd5e1" />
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

            {/* Corps */}
            <div style={s.cardBody}>
                <h3 style={s.name}>{ex.name}</h3>

                {ex.muscle_group?.name && (
                    <div style={s.muscleRow}>
                        <Icon d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            size={13} color="#16a34a" />
                        <span style={s.muscleName}>{ex.muscle_group.name}</span>
                    </div>
                )}

                <div style={s.divider} />

                {/* Stats */}
                <div style={s.statsRow}>
                    <div style={s.stat}>
                        <p style={s.statLabel}>Matériel</p>
                        <p style={s.statValue}>{EQUIP_LABEL[ex.equipment] || ex.equipment || '—'}</p>
                    </div>
                    <div style={s.statSep} />
                    <div style={s.stat}>
                        <p style={s.statLabel}>Calories/h</p>
                        <p style={s.statValue}>{ex.calories_burned_per_hour} kcal</p>
                    </div>
                    <div style={s.statSep} />
                    <div style={s.stat}>
                        <p style={s.statLabel}>Durée</p>
                        <p style={s.statValue}>{ex.duration_minutes} min</p>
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
                </div>

                {/* Instructions en français */}
                <div style={s.instrBox}>
                    {translating ? (
                        <div style={s.instrLoading}>
                            <span style={s.miniSpinner} />
                            <span style={s.instrLoadingText}>Traduction en cours…</span>
                        </div>
                    ) : instructionText ? (
                        <p style={s.instrText}>
                            {instructionText.substring(0, 150)}
                            {instructionText.length > 150 ? '…' : ''}
                        </p>
                    ) : null}
                </div>
            </div>
        </div>
    );
}

/* ── Page principale ── */
export default function AdminExercises() {
    const [exercises, setExercises] = useState([]);
    const [loading,   setLoading]   = useState(true);
    const [search,    setSearch]    = useState('');
    const [category,  setCategory]  = useState('');

    const load = useCallback(() => {
        setLoading(true);
        const params = {};
        if (search)   params.search   = search;
        if (category) params.category = category;

        api.get('/admin/exercises', { params })
            .then(r => setExercises(r.data.exercises ?? r.data ?? []))
            .finally(() => setLoading(false));
    }, [search, category]);

    useEffect(() => { load(); }, []);

    return (
        <div style={s.page}>

            {/* ── Header ── */}
            <div style={s.header}>
                <div>
                    <p style={s.breadcrumb}>Administration / Espace Sport</p>
                    <h1 style={s.title}>Bibliothèque d'exercices</h1>
                    <p style={s.subtitle}>{exercises.length} exercices enregistrés</p>
                </div>
            </div>

            {/* ── Filtres ── */}
            <div style={s.filterBar}>
                <div style={s.searchWrap}>
                    <span style={s.searchIconWrap}>
                        <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0" size={15} color="#94a3b8" />
                    </span>
                    <input
                        style={s.searchInput}
                        placeholder="Rechercher un exercice..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && load()}
                    />
                </div>

                <select style={s.select} value={category}
                    onChange={e => setCategory(e.target.value)}>
                    <option value="">Toutes les catégories</option>
                    <option value="strength">Musculation</option>
                    <option value="cardio">Cardio</option>
                    <option value="hiit">HIIT</option>
                    <option value="flexibility">Flexibilité</option>
                    <option value="yoga">Yoga</option>
                </select>

                <button style={s.searchBtn} onClick={load}>
                    Rechercher
                </button>
            </div>

            {/* ── Contenu ── */}
            {loading ? (
                <div style={s.stateBox}>
                    <div style={s.spinner} />
                    <p style={s.stateText}>Chargement des exercices…</p>
                </div>
            ) : exercises.length === 0 ? (
                <div style={s.stateBox}>
                    <Icon d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        size={40} color="#cbd5e1" />
                    <p style={s.stateText}>Aucun exercice trouvé.</p>
                </div>
            ) : (
                <div style={s.grid}>
                    {exercises.map(ex => (
                        <ExerciseCard key={ex.id} ex={ex} />
                    ))}
                </div>
            )}

            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(12px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes miniSpin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
}

const s = {
    page: {
        background: '#f8fafc',
        minHeight: '100vh',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: '#1e293b',
    },
    header: {
        marginBottom: '28px',
    },
    breadcrumb: {
        fontSize: '12px',
        color: '#94a3b8',
        margin: '0 0 6px 0',
    },
    title: {
        fontSize: '28px',
        fontWeight: '800',
        color: '#0f172a',
        margin: '0 0 4px 0',
        letterSpacing: '-0.5px',
    },
    subtitle: {
        fontSize: '13px',
        color: '#94a3b8',
        margin: 0,
    },
    filterBar: {
        display: 'flex',
        gap: '10px',
        marginBottom: '24px',
        flexWrap: 'wrap',
        alignItems: 'center',
    },
    searchWrap: {
        position: 'relative',
        flex: 1,
        minWidth: '200px',
    },
    searchIconWrap: {
        position: 'absolute',
        left: '14px',
        top: '50%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
        display: 'flex',
    },
    searchInput: {
        width: '100%',
        padding: '11px 16px 11px 40px',
        background: '#fff',
        border: '1.5px solid #e2e8f0',
        borderRadius: '10px',
        color: '#0f172a',
        fontSize: '13px',
        outline: 'none',
        boxSizing: 'border-box',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    },
    select: {
        padding: '11px 14px',
        background: '#fff',
        border: '1.5px solid #e2e8f0',
        borderRadius: '10px',
        color: '#0f172a',
        fontSize: '13px',
        outline: 'none',
        cursor: 'pointer',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    },
    searchBtn: {
        padding: '11px 22px',
        background: '#16a34a',
        border: 'none',
        borderRadius: '10px',
        color: '#fff',
        fontSize: '13px',
        fontWeight: '700',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(22,163,74,0.25)',
    },
    stateBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '320px',
        gap: '14px',
    },
    spinner: {
        width: '34px',
        height: '34px',
        border: '3px solid #dcfce7',
        borderTop: '3px solid #16a34a',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
    },
    stateText: { color: '#94a3b8', fontSize: '14px', margin: 0 },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '18px',
        animation: 'fadeUp 0.35s ease both',
    },
    card: {
        background: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
    },
    gifBox: {
        position: 'relative',
        background: '#f8fafc',
        height: '210px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderBottom: '1px solid #f1f5f9',
    },
    gif: { width: '100%', height: '100%', objectFit: 'cover' },
    noGif: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
    catBadge: {
        position: 'absolute',
        top: '10px',
        right: '10px',
        fontSize: '10px',
        fontWeight: '700',
        padding: '4px 10px',
        borderRadius: '20px',
        letterSpacing: '0.5px',
    },
    cardBody: {
        padding: '16px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    },
    name: {
        fontSize: '14px',
        fontWeight: '800',
        color: '#0f172a',
        margin: '0 0 6px 0',
        textTransform: 'capitalize',
        lineHeight: 1.3,
    },
    muscleRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        marginBottom: '12px',
    },
    muscleName: { fontSize: '12px', color: '#16a34a', fontWeight: '600' },
    divider: { height: '1px', background: '#f1f5f9', marginBottom: '12px' },
    statsRow: {
        display: 'flex',
        alignItems: 'center',
        background: '#f8fafc',
        borderRadius: '10px',
        padding: '10px 0',
        marginBottom: '12px',
    },
    stat: { flex: 1, textAlign: 'center', padding: '0 6px' },
    statSep: { width: '1px', height: '28px', background: '#e2e8f0' },
    statLabel: {
        fontSize: '9px',
        color: '#94a3b8',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        margin: '0 0 3px 0',
        fontWeight: '600',
    },
    statValue: { fontSize: '11px', fontWeight: '700', color: '#0f172a', margin: 0 },
    instrBox: {
        flex: 1,
        background: '#f8fafc',
        borderRadius: '8px',
        padding: '10px 12px',
        minHeight: '52px',
        display: 'flex',
        alignItems: 'flex-start',
    },
    instrLoading: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    miniSpinner: {
        display: 'inline-block',
        width: '12px',
        height: '12px',
        border: '2px solid #bbf7d0',
        borderTop: '2px solid #16a34a',
        borderRadius: '50%',
        animation: 'miniSpin 0.7s linear infinite',
        flexShrink: 0,
    },
    instrLoadingText: {
        fontSize: '11px',
        color: '#94a3b8',
        fontStyle: 'italic',
    },
    instrText: {
        fontSize: '11px',
        color: '#64748b',
        margin: 0,
        lineHeight: 1.6,
    },
};