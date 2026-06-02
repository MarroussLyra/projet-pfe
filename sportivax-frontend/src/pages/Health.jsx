import { useState, useEffect } from 'react';
import api from '../api/axios';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import toast from 'react-hot-toast';

const FIELDS = [
    { key: 'weight',             label: 'Poids',               unit: 'kg',   min: 30,  max: 300,  step: 0.1,  color: '#3b82f6', danger: null },
    { key: 'blood_sugar',        label: 'Glycémie',            unit: 'g/L',  min: 0.3, max: 5,    step: 0.01, color: '#ef4444', danger: 1.26 },
    { key: 'blood_pressure_sys', label: 'Tension systolique',  unit: 'mmHg', min: 70,  max: 250,  step: 1,    color: '#f59e0b', danger: 140  },
    { key: 'blood_pressure_dia', label: 'Tension diastolique', unit: 'mmHg', min: 40,  max: 150,  step: 1,    color: '#f97316', danger: 90   },
    { key: 'heart_rate',         label: 'Fréquence cardiaque', unit: 'bpm',  min: 40,  max: 220,  step: 1,    color: '#ec4899', danger: null },
    { key: 'sleep_hours',        label: 'Heures de sommeil',   unit: 'h',    min: 0,   max: 24,   step: 0.5,  color: '#8b5cf6', danger: null },
    { key: 'water_intake_ml',    label: 'Hydratation',         unit: 'ml',   min: 0,   max: 5000, step: 100,  color: '#06b6d4', danger: null },
];

const EMPTY_FORM = {
    date:               new Date().toISOString().split('T')[0],
    weight:             '',
    blood_sugar:        '',
    blood_pressure_sys: '',
    blood_pressure_dia: '',
    heart_rate:         '',
    sleep_hours:        '',
    water_intake_ml:    '',
    energy_level:       '',
    mood:               '',
    notes:              '',
};

export default function Health() {
    const [metrics,     setMetrics]     = useState([]);
    const [loading,     setLoading]     = useState(true);
    const [saving,      setSaving]      = useState(false);
    const [showForm,    setShowForm]    = useState(false);
    const [activeChart, setActiveChart] = useState('weight');
    const [form,        setForm]        = useState({ ...EMPTY_FORM });

    const load = () => {
        setLoading(true);
        api.get('/health-metrics')
            .then(r => setMetrics(r.data.metrics || []))
            .catch(() => setMetrics([]))
            .finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    // ── Dernière mesure (tri côté JS par sécurité) ───────────
    const latest = [...metrics].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    )[0] || null;

    // ── Données graphique ────────────────────────────────────
    const activeField = FIELDS.find(f => f.key === activeChart);

    const chartData = [...metrics]
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .map(m => ({
            date:  new Date(m.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }),
            value: m[activeChart] != null ? Number(m[activeChart]) : null,
            alert: Boolean(m.blood_sugar_alert) || Boolean(m.blood_pressure_alert),
        }))
        .filter(d => d.value !== null);

    // ── Sauvegarde ────────────────────────────────────────────
    const handleSave = async () => {
        setSaving(true);
        try {
            const payload = { date: form.date };
            Object.keys(form).forEach(k => {
                if (k !== 'date' && form[k] !== '') payload[k] = form[k];
            });

            const res = await api.post('/health-metrics', payload);
            const warnings = res.data.warnings || [];

            if (warnings.length > 0) {
                warnings.forEach(w => toast.error(w, { duration: 7000 }));
            } else {
                toast.success('Constantes enregistrées avec succès');
            }

            setShowForm(false);
            setForm({ ...EMPTY_FORM });
            load();
        } catch (err) {
            const msg = err.response?.data?.message || 'Erreur lors de l\'enregistrement';
            toast.error(msg);
        } finally {
            setSaving(false);
        }
    };

    // ── Composants graphique ──────────────────────────────────
    const CustomDot = (props) => {
        const { cx, cy, payload } = props;
        if (!cx || !cy) return null;
        if (payload?.alert) {
            return <circle cx={cx} cy={cy} r={6} fill="#ef4444" stroke="#fff" strokeWidth={2} />;
        }
        return <circle cx={cx} cy={cy} r={4} fill={activeField?.color || '#3b82f6'} stroke="#fff" strokeWidth={2} />;
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (!active || !payload?.length) return null;
        const isAlert = payload[0]?.payload?.alert;
        return (
            <div style={s.tooltip}>
                <p style={s.tooltipDate}>{label}</p>
                <p style={{ ...s.tooltipVal, color: isAlert ? '#ef4444' : activeField?.color }}>
                    {payload[0]?.value} {activeField?.unit}
                </p>
                {isAlert && <p style={s.tooltipAlert}>Valeur critique</p>}
            </div>
        );
    };

    if (loading) return (
        <div style={s.center}>
            <div style={s.spinner} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );

    return (
        <div style={s.page}>

            {/* ── Header ── */}
            <div style={s.header}>
                <div>
                    <p style={s.breadcrumb}>Mon espace / Suivi Médical</p>
                    <h1 style={s.title}>Suivi Médical</h1>
                    <p style={s.sub}>Glycémie, tension artérielle, poids et bien-être quotidien</p>
                </div>
                <button style={s.addBtn} onClick={() => setShowForm(true)}
                    onMouseEnter={e => e.currentTarget.style.background = '#1a5c45'}
                    onMouseLeave={e => e.currentTarget.style.background = '#0f172a'}>
                    + Enregistrer mes constantes
                </button>
            </div>

            {/* ── Bannière alerte ── */}
            {latest && (latest.blood_sugar_alert || latest.blood_pressure_alert) && (
                <div style={s.alertBanner}>
                    <div style={s.alertDot} />
                    <div>
                        <p style={s.alertTitle}>Alerte santé détectée — {
                            new Date(latest.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })
                        }</p>
                        <p style={s.alertText}>
                            {latest.blood_sugar_alert    && `Glycémie élevée (${latest.blood_sugar} g/L > 1,26 g/L). `}
                            {latest.blood_pressure_alert && `Tension élevée (${latest.blood_pressure_sys} mmHg > 140 mmHg). `}
                            Consultez votre médecin.
                        </p>
                    </div>
                </div>
            )}

            {/* ── Dernières valeurs ── */}
            {latest ? (
                <>
                    <p style={s.sectionLabel}>
                        DERNIÈRE MESURE —{' '}
                        {new Date(latest.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </p>
                    <div style={s.latestGrid}>
                        {FIELDS.map(f => {
                            const val = latest[f.key];
                            if (val == null || val === '') return null;
                            const isDanger = f.danger !== null && Number(val) > f.danger;
                            return (
                                <div key={f.key} style={{ ...s.latestCard, borderTop: `3px solid ${isDanger ? '#ef4444' : f.color}` }}>
                                    {isDanger && <span style={s.dangerTag}>Élevé</span>}
                                    <p style={s.latestLabel}>{f.label}</p>
                                    <p style={{ ...s.latestVal, color: isDanger ? '#ef4444' : f.color }}>
                                        {Number(val).toLocaleString('fr-FR')}
                                    </p>
                                    <p style={s.latestUnit}>{f.unit}</p>
                                </div>
                            );
                        })}
                        {latest.energy_level && (
                            <div style={{ ...s.latestCard, borderTop: '3px solid #f59e0b' }}>
                                <p style={s.latestLabel}>Énergie</p>
                                <p style={{ ...s.latestVal, color: '#f59e0b', fontSize: 15, textTransform: 'capitalize' }}>
                                    {latest.energy_level.replace('_', ' ')}
                                </p>
                            </div>
                        )}
                        {latest.mood && (
                            <div style={{ ...s.latestCard, borderTop: '3px solid #8b5cf6' }}>
                                <p style={s.latestLabel}>Humeur</p>
                                <p style={{ ...s.latestVal, color: '#8b5cf6', fontSize: 15, textTransform: 'capitalize' }}>
                                    {latest.mood}
                                </p>
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div style={s.emptyBox}>
                    <p style={s.emptyTitle}>Aucune mesure enregistrée</p>
                    <p style={s.emptySub}>Cliquez sur "+ Enregistrer mes constantes" pour commencer le suivi</p>
                </div>
            )}

            {/* ── Graphique évolution ── */}
            <div style={s.chartCard}>
                <div style={s.chartTop}>
                    <p style={s.chartTitle}>Évolution — {activeField?.label}</p>
                    <div style={s.chartTabs}>
                        {FIELDS.map(f => (
                            <button key={f.key} style={{
                                ...s.chartTab,
                                ...(activeChart === f.key
                                    ? { background: f.color, color: '#fff', borderColor: f.color }
                                    : {}),
                            }} onClick={() => setActiveChart(f.key)}>
                                {f.label}
                            </button>
                        ))}
                    </div>
                </div>

                {chartData.length >= 2 ? (
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={chartData} margin={{ top: 10, right: 30, bottom: 0, left: -10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="date"
                                tick={{ fontSize: 11, fill: '#94a3b8' }}
                                axisLine={false} tickLine={false} />
                            <YAxis
                                tick={{ fontSize: 11, fill: '#94a3b8' }}
                                axisLine={false} tickLine={false}
                                domain={['auto', 'auto']} />
                            <Tooltip content={<CustomTooltip />} />
                            {activeField?.danger && (
                                <ReferenceLine
                                    y={activeField.danger}
                                    stroke="#ef4444"
                                    strokeDasharray="6 4"
                                    strokeWidth={1.5}
                                    label={{
                                        value: `Seuil: ${activeField.danger} ${activeField.unit}`,
                                        position: 'insideTopRight',
                                        fill: '#ef4444',
                                        fontSize: 10,
                                        fontWeight: 600,
                                    }}
                                />
                            )}
                            <Line
                                type="monotone"
                                dataKey="value"
                                name={activeField?.label}
                                stroke={activeField?.color || '#3b82f6'}
                                strokeWidth={2.5}
                                dot={<CustomDot />}
                                activeDot={{ r: 6 }}
                                connectNulls={false}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div style={s.noData}>
                        {chartData.length === 0
                            ? `Aucune donnée pour "${activeField?.label}"`
                            : 'Enregistrez au moins 2 mesures pour voir l\'évolution'}
                    </div>
                )}
            </div>

            {/* ── Historique tableau ── */}
            <div style={s.histCard}>
                <div style={s.histHeader}>
                    <p style={s.chartTitle}>Historique des mesures</p>
                    <span style={s.histCount}>{metrics.length} entrées</span>
                </div>
                {metrics.length === 0 ? (
                    <div style={s.noData}>Aucune mesure enregistrée</div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={s.table}>
                            <thead>
                                <tr>
                                    {['Date', 'Poids', 'Glycémie', 'Tension', 'FC', 'Sommeil', 'Eau', 'Humeur', 'Alertes'].map(h => (
                                        <th key={h} style={s.th}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[...metrics]
                                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                                    .map((m, i) => (
                                    <tr key={m.id || i} style={i % 2 === 0 ? s.trEven : s.trOdd}>
                                        <td style={{ ...s.td, fontWeight: 600 }}>
                                            {new Date(m.date).toLocaleDateString('fr-FR', {
                                                day: '2-digit', month: 'short', year: '2-digit'
                                            })}
                                        </td>
                                        <td style={s.td}>{m.weight ? m.weight + ' kg' : '—'}</td>
                                        <td style={{
                                            ...s.td,
                                            color:      m.blood_sugar_alert ? '#ef4444' : 'inherit',
                                            fontWeight: m.blood_sugar_alert ? 700 : 400,
                                        }}>
                                            {m.blood_sugar ? m.blood_sugar + ' g/L' : '—'}
                                        </td>
                                        <td style={{
                                            ...s.td,
                                            color:      m.blood_pressure_alert ? '#ef4444' : 'inherit',
                                            fontWeight: m.blood_pressure_alert ? 700 : 400,
                                        }}>
                                            {m.blood_pressure_sys
                                                ? `${m.blood_pressure_sys}/${m.blood_pressure_dia || '?'} mmHg`
                                                : '—'}
                                        </td>
                                        <td style={s.td}>
                                            {m.heart_rate ? m.heart_rate + ' bpm' : '—'}
                                        </td>
                                        <td style={s.td}>
                                            {m.sleep_hours ? m.sleep_hours + 'h' : '—'}
                                        </td>
                                        <td style={s.td}>
                                            {m.water_intake_ml
                                                ? (m.water_intake_ml / 1000).toFixed(1) + ' L'
                                                : '—'}
                                        </td>
                                        <td style={{ ...s.td, textTransform: 'capitalize' }}>
                                            {m.mood || '—'}
                                        </td>
                                        <td style={s.td}>
                                            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                                                {m.blood_sugar_alert    && <span style={s.alertChip}>Glycémie</span>}
                                                {m.blood_pressure_alert && <span style={s.alertChip}>Tension</span>}
                                                {!m.blood_sugar_alert && !m.blood_pressure_alert && (
                                                    <span style={s.okChip}>Normal</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ── Modal formulaire ── */}
            {showForm && (
                <div style={s.overlay} onClick={() => setShowForm(false)}>
                    <div style={s.modal} onClick={e => e.stopPropagation()}>
                        <div style={s.modalHead}>
                            <div>
                                <h2 style={s.modalTitle}>Enregistrer mes constantes</h2>
                                <p style={s.modalSub}>Les alertes sont calculées automatiquement</p>
                            </div>
                            <button style={s.closeBtn} onClick={() => setShowForm(false)}>✕</button>
                        </div>

                        <div style={s.modalBody}>
                            {/* Date */}
                            <div style={{ ...s.formField, marginBottom: 16 }}>
                                <label style={s.formLabel}>Date de mesure</label>
                                <input type="date" style={s.formInput}
                                    value={form.date}
                                    max={new Date().toISOString().split('T')[0]}
                                    onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
                            </div>

                            {/* Constantes médicales */}
                            <p style={s.formSection}>Constantes médicales</p>
                            <div style={s.formGrid}>
                                {FIELDS.map(f => (
                                    <div key={f.key} style={s.formField}>
                                        <label style={s.formLabel}>
                                            <span>{f.label}</span>
                                            <span style={s.formUnit}>{f.unit}</span>
                                            {f.danger && (
                                                <span style={s.formDanger}>
                                                    Seuil: {f.danger}
                                                </span>
                                            )}
                                        </label>
                                        <input
                                            type="number"
                                            step={f.step}
                                            min={f.min}
                                            max={f.max}
                                            style={{
                                                ...s.formInput,
                                                borderColor: form[f.key] && f.danger &&
                                                    Number(form[f.key]) > f.danger
                                                    ? '#ef4444' : '#e2e8f0',
                                            }}
                                            placeholder={`—`}
                                            value={form[f.key]}
                                            onChange={e => setForm(fd => ({ ...fd, [f.key]: e.target.value }))}
                                            onFocus={e => e.target.style.borderColor = '#1a5c45'}
                                            onBlur={e => {
                                                const val = form[f.key];
                                                e.target.style.borderColor = val && f.danger && Number(val) > f.danger
                                                    ? '#ef4444' : '#e2e8f0';
                                            }}
                                        />
                                        {/* Preview alerte en temps réel */}
                                        {f.danger && form[f.key] && Number(form[f.key]) > f.danger && (
                                            <p style={s.fieldAlert}>
                                                Valeur supérieure au seuil ({f.danger} {f.unit})
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Bien-être */}
                            <p style={s.formSection}>Bien-être</p>
                            <div style={s.formGrid}>
                                <div style={s.formField}>
                                    <label style={s.formLabel}>Niveau d'énergie</label>
                                    <select style={s.formInput} value={form.energy_level}
                                        onChange={e => setForm(f => ({ ...f, energy_level: e.target.value }))}>
                                        <option value="">— Sélectionner —</option>
                                        <option value="very_low">Très faible</option>
                                        <option value="low">Faible</option>
                                        <option value="medium">Moyen</option>
                                        <option value="high">Élevé</option>
                                        <option value="very_high">Très élevé</option>
                                    </select>
                                </div>
                                <div style={s.formField}>
                                    <label style={s.formLabel}>Humeur</label>
                                    <select style={s.formInput} value={form.mood}
                                        onChange={e => setForm(f => ({ ...f, mood: e.target.value }))}>
                                        <option value="">— Sélectionner —</option>
                                        <option value="bad">Mauvaise</option>
                                        <option value="neutral">Neutre</option>
                                        <option value="good">Bonne</option>
                                        <option value="excellent">Excellente</option>
                                    </select>
                                </div>
                            </div>

                            {/* Notes */}
                            <div style={s.formField}>
                                <label style={s.formLabel}>Notes personnelles</label>
                                <textarea
                                    style={{ ...s.formInput, height: 72, resize: 'vertical' }}
                                    placeholder="Symptômes, observations, médicaments..."
                                    value={form.notes}
                                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                                />
                            </div>

                            <button
                                style={{ ...s.saveBtn, opacity: saving ? 0.6 : 1 }}
                                onClick={handleSave}
                                disabled={saving}>
                                {saving ? 'Enregistrement...' : 'Enregistrer les constantes'}
                            </button>
                        </div>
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
    center:    { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 12 },
    spinner:   { width: 36, height: 36, border: '3px solid #e2e8f0', borderTop: '3px solid #ef4444', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },

    header:    { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
    breadcrumb:{ fontSize: 12, color: '#94a3b8', margin: '0 0 6px' },
    title:     { fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.5px' },
    sub:       { fontSize: 13, color: '#94a3b8', margin: 0 },
    addBtn:    { padding: '12px 24px', background: '#0f172a', border: 'none', borderRadius: 10, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s' },

    alertBanner: { display: 'flex', gap: 14, alignItems: 'flex-start', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 14, padding: '16px 20px', marginBottom: 20 },
    alertDot:    { width: 10, height: 10, borderRadius: '50%', background: '#ef4444', flexShrink: 0, marginTop: 3 },
    alertTitle:  { fontSize: 14, fontWeight: 700, color: '#dc2626', margin: '0 0 4px' },
    alertText:   { fontSize: 13, color: '#991b1b', margin: 0, lineHeight: 1.6 },

    sectionLabel: { fontSize: 10, fontWeight: 700, letterSpacing: 2, color: '#94a3b8', margin: '0 0 12px', textTransform: 'uppercase' },

    latestGrid:  { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: 12, marginBottom: 24 },
    latestCard:  { background: '#fff', borderRadius: 14, padding: '14px 16px', border: '1px solid #e2e8f0', position: 'relative', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    latestLabel: { fontSize: 10, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, margin: '0 0 8px' },
    latestVal:   { fontSize: 24, fontWeight: 900, margin: '0 0 2px', lineHeight: 1 },
    latestUnit:  { fontSize: 10, color: '#94a3b8', margin: 0 },
    dangerTag:   { position: 'absolute', top: 8, right: 8, fontSize: 9, fontWeight: 700, background: '#fef2f2', color: '#ef4444', padding: '2px 7px', borderRadius: 20, border: '1px solid #fecaca' },

    emptyBox:   { background: '#fff', border: '2px dashed #e2e8f0', borderRadius: 16, padding: '60px 40px', textAlign: 'center', marginBottom: 24 },
    emptyTitle: { fontSize: 17, fontWeight: 700, color: '#0f172a', margin: '0 0 8px' },
    emptySub:   { fontSize: 13, color: '#94a3b8', margin: 0 },

    chartCard:  { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', marginBottom: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    chartTop:   { marginBottom: 16 },
    chartTitle: { fontSize: 14, fontWeight: 700, color: '#0f172a', margin: '0 0 12px' },
    chartTabs:  { display: 'flex', gap: 6, flexWrap: 'wrap' },
    chartTab:   { padding: '5px 12px', borderRadius: 20, border: '1px solid #e2e8f0', background: '#fff', color: '#64748b', fontSize: 11, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s' },
    noData:     { display: 'flex', alignItems: 'center', justifyContent: 'center', height: 160, color: '#94a3b8', fontSize: 13 },

    histCard:   { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflowX: 'auto' },
    histHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    histCount:  { fontSize: 11, fontWeight: 600, background: '#f1f5f9', color: '#64748b', padding: '3px 10px', borderRadius: 20 },
    table:      { width: '100%', borderCollapse: 'collapse', minWidth: 700 },
    th:         { fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.5, padding: '8px 14px', textAlign: 'left', borderBottom: '2px solid #f1f5f9', whiteSpace: 'nowrap' },
    td:         { fontSize: 12, color: '#374151', padding: '12px 14px', borderBottom: '1px solid #f8fafc', whiteSpace: 'nowrap' },
    trEven:     { background: '#fff' },
    trOdd:      { background: '#fafcff' },
    alertChip:  { fontSize: 9, fontWeight: 700, background: '#fef2f2', color: '#ef4444', padding: '2px 8px', borderRadius: 20, border: '1px solid #fecaca', display: 'inline-block' },
    okChip:     { fontSize: 9, fontWeight: 700, background: '#f0fdf4', color: '#16a34a', padding: '2px 8px', borderRadius: 20, border: '1px solid #bbf7d0', display: 'inline-block' },

    overlay:   { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10,18,35,0.65)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 },
    modal:     { background: '#fff', borderRadius: 20, width: '100%', maxWidth: 660, maxHeight: '92vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 40px 100px rgba(0,0,0,0.3)' },
    modalHead: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 28px 18px', borderBottom: '1px solid #f1f5f9', flexShrink: 0 },
    modalTitle:{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: 0 },
    modalSub:  { fontSize: 12, color: '#94a3b8', margin: '4px 0 0' },
    closeBtn:  { background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 14, color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    modalBody: { overflowY: 'auto', flex: 1, padding: '20px 28px 28px' },

    formSection:{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: '#94a3b8', margin: '16px 0 10px', textTransform: 'uppercase' },
    formGrid:   { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px', marginBottom: 8 },
    formField:  { display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 4 },
    formLabel:  { fontSize: 11, fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: 0.5, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
    formUnit:   { fontSize: 10, color: '#94a3b8', fontWeight: 400, textTransform: 'none', letterSpacing: 0 },
    formDanger: { fontSize: 9, color: '#ef4444', fontWeight: 600, background: '#fef2f2', padding: '1px 6px', borderRadius: 10, textTransform: 'none', letterSpacing: 0, border: '1px solid #fecaca' },
    formInput:  { padding: '10px 14px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 10, fontSize: 14, color: '#0f172a', outline: 'none', width: '100%', boxSizing: 'border-box', transition: 'border-color 0.2s' },
    fieldAlert: { fontSize: 10, color: '#ef4444', fontWeight: 600, margin: '4px 0 0', padding: '3px 8px', background: '#fef2f2', borderRadius: 6 },
    saveBtn:    { width: '100%', padding: 14, background: '#0f172a', border: 'none', borderRadius: 10, color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', marginTop: 16, transition: 'opacity 0.2s' },

    tooltip:      { background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px 14px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' },
    tooltipDate:  { fontSize: 11, fontWeight: 700, color: '#64748b', margin: '0 0 4px' },
    tooltipVal:   { fontSize: 14, fontWeight: 700, margin: '0 0 2px' },
    tooltipAlert: { fontSize: 10, color: '#ef4444', fontWeight: 600, margin: 0 },
};