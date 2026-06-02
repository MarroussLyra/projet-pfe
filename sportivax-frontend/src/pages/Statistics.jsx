import { useState, useEffect } from 'react';
import api from '../api/axios';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';

export default function Statistics() {
    const [workoutStats, setWorkoutStats] = useState(null);
    const [profile,      setProfile]      = useState(null);
    const [logs,         setLogs]         = useState([]);
    const [loading,      setLoading]      = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/workout-logs/stats').catch(() => ({ data: null })),
            api.get('/health-profile').catch(() => ({ data: null })),
            api.get('/workout-logs').catch(() => ({ data: { logs: [] } })),
        ]).then(([ws, pr, lg]) => {
            setWorkoutStats(ws.data);
            setProfile(pr.data?.profile || pr.data || null);
            setLogs(
                lg.data?.logs?.data ||
                lg.data?.logs ||
                lg.data?.data ||
                []
            );
        }).finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div style={s.center}>
            <div style={s.spinner} />
            <p style={s.loadText}>Chargement des statistiques…</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );

    // ── Données graphiques ────────────────────────────────────
    const last7  = workoutStats?.last_7_days  || [];
    const last30 = workoutStats?.last_30_days || [];

    const caloriesData = last7.map(d => ({
        day:      new Date(d.date).toLocaleDateString('fr-FR', { weekday: 'short' }),
        calories: d.calories || 0,
        minutes:  d.minutes  || 0,
    }));

    const monthData = last30.map(d => ({
        day:      new Date(d.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }),
        calories: d.calories || 0,
    }));

    const totalSessions = workoutStats?.total_sessions   || 0;
    const totalCalories = workoutStats?.total_calories   || 0;
    const totalHours    = workoutStats?.total_hours      || 0;
    const favExercise   = workoutStats?.favorite_exercise || '—';

    const bmi  = profile?.bmi       || '—';
    const tdee = profile?.tdee      || '—';
    const obj  = (profile?.objective || '—').replace(/_/g, ' ');

    // ── Tooltip personnalisé ──────────────────────────────────
    const CustomTooltip = ({ active, payload, label }) => {
        if (!active || !payload?.length) return null;
        return (
            <div style={s.tooltip}>
                <p style={s.tooltipLabel}>{label}</p>
                {payload.map((p, i) => (
                    <p key={i} style={{ ...s.tooltipVal, color: p.color }}>
                        {p.name} : {p.value}
                    </p>
                ))}
            </div>
        );
    };

    return (
        <div style={s.page}>
            {/* ── Header ── */}
            <div style={s.header}>
                <div>
                    <p style={s.breadcrumb}>Mon espace / Statistiques</p>
                    <h1 style={s.title}>Mes Statistiques</h1>
                    <p style={s.sub}>Suivi de votre activité physique et progression</p>
                </div>
            </div>

            {/* ── KPI Cards ── */}
            <div style={s.kpiGrid}>
                {[
                    { label: 'Séances totales',    value: totalSessions,  unit: 'séances', color: '#3b82f6' },
                    { label: 'Calories brûlées',   value: totalCalories,  unit: 'kcal',    color: '#ef4444' },
                    { label: 'Heures d\'entraîn.', value: totalHours,     unit: 'heures',  color: '#10b981' },
                    { label: 'Exercice favori',    value: favExercise,    unit: '',        color: '#f59e0b' },
                    { label: 'IMC',                value: bmi,            unit: 'kg/m²',   color: '#8b5cf6' },
                    { label: 'TDEE',               value: tdee,           unit: 'kcal/j',  color: '#06b6d4' },
                    { label: 'Objectif',           value: obj,            unit: '',        color: '#ec4899' },
                    {
                        label: 'Séances / semaine',
                        value: totalSessions > 0
                            ? Math.round(totalSessions / Math.max(1, Math.ceil(totalSessions / 3)))
                            : 0,
                        unit: 'moy.', color: '#14b8a6'
                    },
                ].map((kpi, i) => (
                    <div key={i} style={s.kpiCard}>
                        <div style={{ ...s.kpiAccent, background: kpi.color }} />
                        <p style={s.kpiLabel}>{kpi.label}</p>
                        <p style={{ ...s.kpiValue, color: kpi.color }}>{kpi.value}</p>
                        {kpi.unit && <p style={s.kpiUnit}>{kpi.unit}</p>}
                    </div>
                ))}
            </div>

            {/* ── Graphiques côte à côte ── */}
            <div style={s.chartsRow}>
                {/* Calories 7 jours */}
                <div style={s.chartCard}>
                    <div style={s.chartHeader}>
                        <p style={s.chartTitle}>Calories brûlées — 7 derniers jours</p>
                        <span style={s.chartBadge}>Cette semaine</span>
                    </div>
                    {caloriesData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <AreaChart data={caloriesData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                                <defs>
                                    <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="calories" name="Calories" stroke="#3b82f6" strokeWidth={2.5} fill="url(#calGrad)" dot={{ fill: '#3b82f6', r: 4 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div style={s.noData}>Aucune séance cette semaine</div>
                    )}
                </div>

                {/* Durée 7 jours */}
                <div style={s.chartCard}>
                    <div style={s.chartHeader}>
                        <p style={s.chartTitle}>Durée d'entraînement — 7 jours</p>
                        <span style={s.chartBadge}>Minutes</span>
                    </div>
                    {caloriesData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={caloriesData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="minutes" name="Minutes" fill="#10b981" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div style={s.noData}>Aucune séance cette semaine</div>
                    )}
                </div>
            </div>

            {/* ── 30 jours ── */}
            <div style={s.chartCardFull}>
                <div style={s.chartHeader}>
                    <p style={s.chartTitle}>Évolution des calories — 30 derniers jours</p>
                    <span style={s.chartBadge}>Ce mois</span>
                </div>
                {monthData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={monthData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                            <defs>
                                <linearGradient id="monthGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={4} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="calories" name="Calories" stroke="#ef4444" strokeWidth={2} fill="url(#monthGrad)" />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div style={s.noData}>
                        Aucune donnée ce mois — utilisez le bouton "Marquer comme fait" dans Espace Sport pour enregistrer vos séances
                    </div>
                )}
            </div>

            {/* ── Dernières séances ── */}
            <div style={s.tableCard}>
                <div style={s.chartHeader}>
                    <p style={s.chartTitle}>Dernières séances</p>
                    <span style={s.chartBadge}>{logs.length} séances</span>
                </div>
                {logs.length === 0 ? (
                    <div style={s.noData}>
                        Aucune séance enregistrée — cliquez sur "Marquer comme fait" dans l'Espace Sport
                    </div>
                ) : (
                    <table style={s.table}>
                        <thead>
                            <tr>
                                {['Date', 'Exercice', 'Durée', 'Calories', 'Séries', 'Intensité'].map(h => (
                                    <th key={h} style={s.th}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {logs.slice(0, 15).map((log, i) => (
                                <tr key={log.id || i} style={i % 2 === 0 ? s.trEven : s.trOdd}>
                                    <td style={{ ...s.td, fontWeight: 600 }}>
                                        {new Date(log.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                    </td>
                                    <td style={{ ...s.td, fontWeight: 600, textTransform: 'capitalize' }}>
                                        {log.exercise?.name || '—'}
                                    </td>
                                    <td style={s.td}>{log.duration_minutes} min</td>
                                    <td style={{ ...s.td, color: '#ef4444', fontWeight: 600 }}>
                                        {log.calories_burned || '—'} kcal
                                    </td>
                                    <td style={s.td}>
                                        {log.sets_done ? `${log.sets_done} × ${log.reps_done}` : '—'}
                                    </td>
                                    <td style={s.td}>
                                        <span style={{
                                            ...s.intensityBadge,
                                            background: log.intensity === 'high'   ? '#ef444415'
                                                      : log.intensity === 'medium' ? '#f59e0b15'
                                                      : '#10b98115',
                                            color: log.intensity === 'high'   ? '#ef4444'
                                                 : log.intensity === 'medium' ? '#f59e0b'
                                                 : '#10b981',
                                        }}>
                                            {log.intensity === 'high'   ? 'Élevée'
                                           : log.intensity === 'medium' ? 'Moyenne'
                                           : 'Faible'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* ── Profil santé ── */}
            {profile && (
                <div style={s.profileCard}>
                    <p style={s.chartTitle}>Profil santé</p>
                    <div style={s.profileGrid}>
                        {[
                            { label: 'Poids',          value: profile.weight ? profile.weight + ' kg'    : '—' },
                            { label: 'Taille',         value: profile.height ? profile.height + ' cm'   : '—' },
                            { label: 'IMC',            value: profile.bmi    || '—'                         },
                            { label: 'BMR',            value: profile.bmr    ? profile.bmr + ' kcal/j'  : '—' },
                            { label: 'TDEE',           value: profile.tdee   ? profile.tdee + ' kcal/j' : '—' },
                            { label: 'Objectif cal.',  value: profile.daily_calories_target ? profile.daily_calories_target + ' kcal/j' : '—' },
                            { label: 'Objectif',       value: (profile.objective || '—').replace(/_/g, ' ')  },
                            { label: 'Activité',       value: (profile.activity_level || '—').replace(/_/g, ' ') },
                        ].map((item, i) => (
                            <div key={i} style={s.profileItem}>
                                <p style={s.profileLabel}>{item.label}</p>
                                <p style={s.profileValue}>{item.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

// ── Styles ────────────────────────────────────────────────────────
const s = {
    page:      { background: '#f8fafc', minHeight: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif", color: '#1e293b' },
    center:    { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 14 },
    spinner:   { width: 36, height: 36, border: '3px solid #e2e8f0', borderTop: '3px solid #3b82f6', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
    loadText:  { color: '#94a3b8', fontSize: 14, margin: 0 },

    header:    { marginBottom: '28px' },
    breadcrumb:{ fontSize: '12px', color: '#94a3b8', margin: '0 0 6px' },
    title:     { fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.5px' },
    sub:       { fontSize: '13px', color: '#94a3b8', margin: 0 },

    kpiGrid:  { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 },
    kpiCard:  { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '18px 20px', position: 'relative', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    kpiAccent:{ position: 'absolute', top: 0, left: 0, right: 0, height: 3 },
    kpiLabel: { fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, margin: '0 0 8px' },
    kpiValue: { fontSize: 24, fontWeight: 900, margin: '0 0 2px', lineHeight: 1, textTransform: 'capitalize' },
    kpiUnit:  { fontSize: 11, color: '#94a3b8', margin: 0 },

    chartsRow:    { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 },
    chartCard:    { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    chartCardFull:{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', marginBottom: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    chartHeader:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    chartTitle:   { fontSize: 14, fontWeight: 700, color: '#0f172a', margin: 0 },
    chartBadge:   { fontSize: 10, fontWeight: 700, background: '#f1f5f9', color: '#64748b', padding: '3px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.5 },
    noData:       { display: 'flex', alignItems: 'center', justifyContent: 'center', height: 160, color: '#94a3b8', fontSize: 13, textAlign: 'center', padding: '0 20px' },

    tableCard:     { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', marginBottom: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflowX: 'auto' },
    table:         { width: '100%', borderCollapse: 'collapse' },
    th:            { fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1, padding: '8px 14px', textAlign: 'left', borderBottom: '1px solid #f1f5f9', whiteSpace: 'nowrap' },
    td:            { fontSize: 13, color: '#374151', padding: '12px 14px', borderBottom: '1px solid #f8fafc', whiteSpace: 'nowrap' },
    trEven:        { background: '#fff' },
    trOdd:         { background: '#fafafa' },
    intensityBadge:{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 0.5 },

    profileCard: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    profileGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 16 },
    profileItem: { background: '#f8fafc', borderRadius: 10, padding: '12px 16px', border: '1px solid #f1f5f9' },
    profileLabel:{ fontSize: 10, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, margin: '0 0 6px' },
    profileValue:{ fontSize: 14, fontWeight: 700, color: '#0f172a', margin: 0, textTransform: 'capitalize' },

    tooltip:      { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 14px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' },
    tooltipLabel: { fontSize: 11, fontWeight: 700, color: '#64748b', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: 0.5 },
    tooltipVal:   { fontSize: 13, fontWeight: 600, margin: '2px 0' },
};