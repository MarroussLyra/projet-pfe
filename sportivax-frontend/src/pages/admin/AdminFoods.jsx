import { useState, useEffect, useCallback } from 'react';
import api from '../../api/axios';

export default function AdminFoods() {
    const [foods,    setFoods]    = useState([]);
    const [loading,  setLoading]  = useState(true);
    const [search,   setSearch]   = useState('');
    const [mealType, setMealType] = useState('');
    const [selected, setSelected] = useState(null);

    const load = useCallback(() => {
        setLoading(true);
        const params = {};
        if (search)   params.search    = search;
        if (mealType) params.meal_type = mealType;
        api.get('/admin/foods', { params })
            .then(r => setFoods(r.data.foods))
            .finally(() => setLoading(false));
    }, [search, mealType]);

    useEffect(() => { load(); }, []);

    const mealTypeLabel = {
        breakfast: 'Petit déjeuner',
        lunch:     'Déjeuner',
        dinner:    'Dîner',
        snack:     'Snack',
    };

    return (
        <div style={s.page}>
            <div style={s.header}>
                <p style={s.tag}>ADMINISTRATION</p>
                <h1 style={s.title}>Espace Nutrition</h1>
                <p style={s.sub}>{foods.length} repas affichés</p>
            </div>

            <div style={s.filters}>
                <input
                    style={s.input}
                    placeholder="Rechercher un repas..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && load()}
                />
                <select style={s.select} value={mealType}
                    onChange={e => setMealType(e.target.value)}>
                    <option value="">Tous les repas</option>
                    <option value="breakfast">Petit déjeuner</option>
                    <option value="lunch">Déjeuner</option>
                    <option value="dinner">Dîner</option>
                    <option value="snack">Snack</option>
                </select>
                <button style={s.searchBtn} onClick={load}>Rechercher</button>
                <button style={s.resetBtn} onClick={() => {
                    setSearch(''); setMealType('');
                    setTimeout(() => api.get('/admin/foods').then(r => setFoods(r.data.foods)), 0);
                }}>Réinitialiser</button>
            </div>

            {loading ? (
                <p style={s.empty}>Chargement...</p>
            ) : foods.length === 0 ? (
                <p style={s.empty}>Aucun repas trouvé.</p>
            ) : (
                <div style={s.grid}>
                    {foods.map(food => (
                        <div key={food.id} style={s.card}>
                            <div style={s.imgBox}>
                                {food.image ? (
                                    <img src={food.image} alt={food.name}
                                        style={s.img} loading="lazy"
                                        onError={e => e.target.style.display = 'none'} />
                                ) : (
                                    <div style={s.noImg}>{food.name?.charAt(0)}</div>
                                )}
                                {food.meal_type && (
                                    <span style={s.badge}>
                                        {mealTypeLabel[food.meal_type] || food.meal_type}
                                    </span>
                                )}
                            </div>

                            <div style={s.info}>
                                <p style={s.name}>{food.name}</p>

                                <p style={s.sectionLabel}>Valeurs nutritionnelles / 100g</p>
                                <div style={s.macros}>
                                    {[
                                        { val: food.calories_per_100g,  unit: 'kcal',      label: 'Calories'  },
                                        { val: food.proteins_per_100g + 'g', unit: '',     label: 'Protéines' },
                                        { val: food.carbs_per_100g + 'g',    unit: '',     label: 'Glucides'  },
                                        { val: food.fats_per_100g + 'g',     unit: '',     label: 'Lipides'   },
                                    ].map((m, i) => (
                                        <div key={i} style={s.macro}>
                                            <p style={s.macroVal}>{m.val}{m.unit}</p>
                                            <p style={s.macroLbl}>{m.label}</p>
                                        </div>
                                    ))}
                                </div>

                                {food.ingredients && (
                                    <div style={s.ingredBox}>
                                        <p style={s.ingredLabel}>Ingrédients</p>
                                        <p style={s.ingredText}>
                                            {food.ingredients.substring(0, 90)}
                                            {food.ingredients.length > 90 ? '...' : ''}
                                        </p>
                                    </div>
                                )}

                                <div style={s.tags}>
                                    {food.suitable_for_diabetes     && <span style={s.tag2}>Diabète</span>}
                                    {food.suitable_for_hypertension && <span style={s.tag2}>Hypertension</span>}
                                    {food.suitable_for_ramadan      && <span style={s.tag2}>Ramadan</span>}
                                    {food.is_moroccan               && <span style={s.tag2}>🇲🇦 Marocain</span>}
                                </div>

                                <button style={s.detailBtn} onClick={() => setSelected(food)}>
                                    Voir la recette complète
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selected && (
                <div style={s.overlay} onClick={() => setSelected(null)}>
                    <div style={s.modal} onClick={e => e.stopPropagation()}>
                        <button style={s.closeBtn} onClick={() => setSelected(null)}>✕</button>

                        {selected.image && (
                            <img src={selected.image} alt={selected.name}
                                style={s.modalImg}
                                onError={e => e.target.style.display = 'none'} />
                        )}

                        <div style={s.modalBody}>
                            <div style={s.modalTop}>
                                <h2 style={s.modalTitle}>{selected.name}</h2>
                                {selected.meal_type && (
                                    <span style={s.modalBadge}>
                                        {mealTypeLabel[selected.meal_type]}
                                    </span>
                                )}
                            </div>

                            <p style={s.modalSection}>Valeurs nutritionnelles pour 100g</p>
                            <div style={s.modalMacros}>
                                {[
                                    { label: 'Calories',   val: selected.calories_per_100g + ' kcal' },
                                    { label: 'Protéines',  val: selected.proteins_per_100g + 'g'     },
                                    { label: 'Glucides',   val: selected.carbs_per_100g + 'g'        },
                                    { label: 'Lipides',    val: selected.fats_per_100g + 'g'         },
                                    { label: 'Fibres',     val: selected.fiber_per_100g + 'g'        },
                                    { label: 'Sucres',     val: selected.sugar_per_100g + 'g'        },
                                    { label: 'Sodium',     val: selected.sodium_per_100g + 'mg'      },
                                    { label: 'Index GI',   val: selected.glycemic_index              },
                                ].map((item, i) => (
                                    <div key={i} style={s.modalMacro}>
                                        <p style={s.modalMacroVal}>{item.val}</p>
                                        <p style={s.modalMacroLbl}>{item.label}</p>
                                    </div>
                                ))}
                            </div>

                            {selected.ingredients && (
                                <div style={s.modalBlock}>
                                    <p style={s.modalSection}>Ingrédients</p>
                                    <div style={s.ingredGrid}>
                                        {selected.ingredients.split(', ').map((ing, i) => (
                                            <span key={i} style={s.ingredTag}>{ing.trim()}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {selected.instructions && (
                                <div style={s.modalBlock}>
                                    <p style={s.modalSection}>Instructions</p>
                                    <p style={s.modalText}>{selected.instructions}</p>
                                </div>
                            )}

                            <div style={s.modalBlock}>
                                <p style={s.modalSection}>Compatibilités médicales</p>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {selected.suitable_for_diabetes     && <span style={s.compatTag}>Diabète ✓</span>}
                                    {selected.suitable_for_hypertension && <span style={s.compatTag}>Hypertension ✓</span>}
                                    {selected.suitable_for_ramadan      && <span style={s.compatTag}>Ramadan ✓</span>}
                                    {selected.is_moroccan               && <span style={s.compatTag}>🇲🇦 Marocain</span>}
                                </div>
                            </div>

                            {selected.youtube_url && (
                                <a href={selected.youtube_url} target="_blank" rel="noreferrer"
                                    style={s.ytBtn}>
                                    ▶ Voir la recette sur YouTube
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const s = {
    page:    { fontFamily: "'Segoe UI', sans-serif", color: '#1a1a1a', background: '#f8f9fa' },
    header:  { marginBottom: '32px' },
    tag:     { fontSize: '11px', letterSpacing: '3px', color: '#6b7280', fontWeight: '600', margin: '0 0 8px 0', textTransform: 'uppercase' },
    title:   { fontSize: '28px', fontWeight: '700', color: '#111', margin: '0 0 4px 0' },
    sub:     { fontSize: '13px', color: '#9ca3af', margin: 0 },
    filters: { display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' },
    input: {
        flex: 1, minWidth: '200px', padding: '11px 16px',
        background: '#fff', border: '1px solid #e5e7eb',
        borderRadius: '8px', color: '#111', fontSize: '13px',
        outline: 'none', boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
    },
    select: {
        padding: '11px 14px', background: '#fff', border: '1px solid #e5e7eb',
        borderRadius: '8px', color: '#111', fontSize: '13px',
        outline: 'none', cursor: 'pointer',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
    },
    searchBtn: {
        padding: '11px 24px', background: '#111', border: 'none',
        borderRadius: '8px', color: '#fff', fontSize: '13px',
        fontWeight: '600', cursor: 'pointer',
    },
    resetBtn: {
        padding: '11px 18px', background: '#fff', border: '1px solid #e5e7eb',
        borderRadius: '8px', color: '#6b7280', fontSize: '13px', cursor: 'pointer',
    },
    empty: { color: '#9ca3af', textAlign: 'center', marginTop: '60px', fontSize: '14px' },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px',
    },
    card: {
        background: '#fff', borderRadius: '12px',
        border: '1px solid #f0f0f0',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        overflow: 'hidden',
    },
    imgBox: {
        position: 'relative', height: '200px', background: '#f9f9f9',
        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    img:   { width: '100%', height: '100%', objectFit: 'cover' },
    noImg: { fontSize: '40px', color: '#e5e7eb', fontWeight: '700' },
    badge: {
        position: 'absolute', top: '12px', right: '12px',
        background: 'rgba(255,255,255,0.95)', color: '#374151',
        fontSize: '11px', fontWeight: '600', padding: '4px 10px',
        borderRadius: '20px', border: '1px solid #e5e7eb',
        letterSpacing: '0.3px',
    },
    info:         { padding: '16px' },
    name:         { fontSize: '15px', fontWeight: '600', color: '#111', margin: '0 0 12px 0', lineHeight: 1.4 },
    sectionLabel: { fontSize: '10px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 8px 0', fontWeight: '600' },
    macros:       { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '6px', marginBottom: '12px' },
    macro:        { background: '#f9fafb', borderRadius: '8px', padding: '8px 4px', textAlign: 'center', border: '1px solid #f0f0f0' },
    macroVal:     { fontSize: '13px', fontWeight: '700', color: '#111', margin: 0 },
    macroLbl:     { fontSize: '9px', color: '#9ca3af', margin: '2px 0 0 0', textTransform: 'uppercase', letterSpacing: '0.5px' },
    ingredBox:    { background: '#f9fafb', borderRadius: '8px', padding: '10px', marginBottom: '12px', border: '1px solid #f0f0f0' },
    ingredLabel:  { fontSize: '10px', color: '#6b7280', fontWeight: '600', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: '1px' },
    ingredText:   { fontSize: '12px', color: '#4b5563', margin: 0, lineHeight: 1.5 },
    tags:         { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' },
    tag2:         { fontSize: '11px', color: '#6b7280', border: '1px solid #e5e7eb', padding: '3px 8px', borderRadius: '6px', background: '#f9fafb' },
    detailBtn:    {
        width: '100%', padding: '10px', background: '#f9fafb',
        border: '1px solid #e5e7eb', borderRadius: '8px',
        color: '#374151', fontSize: '13px', cursor: 'pointer',
        fontWeight: '500', transition: 'background 0.2s',
    },
    // Modal
    overlay: {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.4)', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
    },
    modal: {
        background: '#fff', borderRadius: '16px',
        border: '1px solid #f0f0f0',
        width: '100%', maxWidth: '680px', maxHeight: '90vh',
        overflowY: 'auto', position: 'relative',
        boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
    },
    closeBtn: {
        position: 'absolute', top: '14px', right: '14px',
        background: '#fff', border: '1px solid #e5e7eb',
        color: '#374151', width: '32px', height: '32px',
        borderRadius: '50%', cursor: 'pointer', fontSize: '14px',
        zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    modalImg:    { width: '100%', height: '240px', objectFit: 'cover', borderRadius: '16px 16px 0 0' },
    modalBody:   { padding: '24px' },
    modalTop:    { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px', gap: '12px' },
    modalTitle:  { fontSize: '20px', fontWeight: '700', color: '#111', margin: 0, lineHeight: 1.3 },
    modalBadge:  {
        flexShrink: 0, fontSize: '11px', fontWeight: '600',
        padding: '4px 12px', borderRadius: '20px',
        background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb',
    },
    modalSection: { fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '600', margin: '0 0 10px 0' },
    modalMacros:  { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px', marginBottom: '24px' },
    modalMacro:   { background: '#f9fafb', borderRadius: '10px', padding: '12px 6px', textAlign: 'center', border: '1px solid #f0f0f0' },
    modalMacroVal:{ fontSize: '14px', fontWeight: '700', color: '#111', margin: 0 },
    modalMacroLbl:{ fontSize: '10px', color: '#9ca3af', margin: '3px 0 0 0', textTransform: 'uppercase', letterSpacing: '0.5px' },
    modalBlock:   { marginBottom: '20px' },
    ingredGrid:   { display: 'flex', flexWrap: 'wrap', gap: '6px' },
    ingredTag:    {
        fontSize: '12px', background: '#f9fafb', border: '1px solid #e5e7eb',
        color: '#374151', padding: '4px 10px', borderRadius: '20px',
    },
    modalText:    { fontSize: '13px', color: '#4b5563', lineHeight: 1.7, margin: 0 },
    compatTag:    {
        fontSize: '12px', color: '#374151', border: '1px solid #e5e7eb',
        padding: '4px 10px', borderRadius: '6px', background: '#f9fafb',
    },
    ytBtn: {
        display: 'block', textAlign: 'center', padding: '12px',
        background: '#f9fafb', border: '1px solid #e5e7eb',
        borderRadius: '8px', color: '#374151', fontSize: '13px',
        textDecoration: 'none', fontWeight: '500', marginTop: '8px',
    },
};