import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const API_BASE = 'http://localhost:8000';

const mealLabels = {
    petit_dejeuner: 'Petit-déjeuner', dejeuner: 'Déjeuner',
    diner: 'Dîner', snack: 'Snack', suhoor: 'Suhoor', iftar: 'Iftar',
    breakfast: 'Petit-déjeuner', lunch: 'Déjeuner', dinner: 'Dîner',
};

const mealColors = {
    petit_dejeuner: '#f59e0b', breakfast: '#f59e0b',
    dejeuner: '#10b981', lunch: '#10b981',
    diner: '#6366f1', dinner: '#6366f1',
    snack: '#ec4899', suhoor: '#8b5cf6', iftar: '#f97316',
};

// ── Modal détail recette ───────────────────────────────────────────
function FoodModal({ food, onClose }) {
    if (!food) return null;
    return (
        <div style={sm.overlay} onClick={onClose}>
            <div style={sm.modal} onClick={e => e.stopPropagation()}>

                {food.image ? (
                    <div style={sm.imgWrap}>
                        <img src={food.image} alt={food.name} style={sm.img}
                            onError={e => e.target.style.display = 'none'} />
                        <div style={sm.imgOverlay} />
                        <button style={sm.closeBtn} onClick={onClose}>✕</button>
                        {food.meal_type && (
                            <span style={sm.imgBadge}>
                                {mealLabels[food.meal_type] || food.meal_type}
                            </span>
                        )}
                    </div>
                ) : (
                    <div style={sm.noImgHead}>
                        <button style={sm.closeBtn2} onClick={onClose}>✕</button>
                    </div>
                )}

                <div style={sm.body}>
                    <div style={sm.titleRow}>
                        <h2 style={sm.title}>{food.name}</h2>
                        {food.cuisine && <span style={sm.cuisine}>{food.cuisine}</span>}
                    </div>

                    <p style={sm.sectionLabel}>Valeurs nutritionnelles pour 100g</p>
                    <div style={sm.macroGrid}>
                        {[
                            { label: 'Calories',  val: (food.calories_per_100g || 0) + ' kcal', color: '#f59e0b' },
                            { label: 'Protéines', val: (food.proteins_per_100g || 0) + 'g',     color: '#3b82f6' },
                            { label: 'Glucides',  val: (food.carbs_per_100g || 0) + 'g',        color: '#10b981' },
                            { label: 'Lipides',   val: (food.fats_per_100g || 0) + 'g',         color: '#ef4444' },
                            { label: 'Fibres',    val: (food.fiber_per_100g || 0) + 'g',        color: '#8b5cf6' },
                            { label: 'Sucres',    val: (food.sugar_per_100g || 0) + 'g',        color: '#ec4899' },
                            { label: 'Sodium',    val: (food.sodium_per_100g || 0) + 'mg',      color: '#f97316' },
                            { label: 'Index GI',  val: food.glycemic_index || '—',              color: '#06b6d4' },
                        ].map((m, i) => (
                            <div key={i} style={{ ...sm.macroCard, borderTop: `3px solid ${m.color}` }}>
                                <p style={{ ...sm.macroVal, color: m.color }}>{m.val}</p>
                                <p style={sm.macroLabel}>{m.label}</p>
                            </div>
                        ))}
                    </div>

                    {food.ingredients && (
                        <div style={sm.block}>
                            <p style={sm.sectionLabel}>Ingrédients</p>
                            <div style={sm.ingredientGrid}>
                                {food.ingredients.split(',').map((ing, i) => (
                                    <span key={i} style={sm.ingredTag}>{ing.trim()}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {food.instructions && (
                        <div style={sm.block}>
                            <p style={sm.sectionLabel}>Instructions de préparation</p>
                            <div style={sm.instructBox}>
                                {food.instructions.split(/Step \d+:/).filter(s => s.trim()).map((step, i) => (
                                    <div key={i} style={sm.step}>
                                        <span style={sm.stepNum}>{i + 1}</span>
                                        <p style={sm.stepText}>{step.trim()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div style={sm.block}>
                        <p style={sm.sectionLabel}>Compatibilités</p>
                        <div style={sm.tagRow}>
                            {food.suitable_for_diabetes     && <span style={{ ...sm.tag, background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' }}>Diabète</span>}
                            {food.suitable_for_hypertension && <span style={{ ...sm.tag, background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe' }}>Hypertension</span>}
                            {food.suitable_for_ramadan      && <span style={{ ...sm.tag, background: '#fdf4ff', color: '#7e22ce', border: '1px solid #e9d5ff' }}>Ramadan</span>}
                            {food.is_moroccan               && <span style={{ ...sm.tag, background: '#fff7ed', color: '#c2410c', border: '1px solid #fed7aa' }}>Marocain</span>}
                            {food.is_vegan                  && <span style={{ ...sm.tag, background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' }}>Vegan</span>}
                            {food.is_gluten_free            && <span style={{ ...sm.tag, background: '#fefce8', color: '#854d0e', border: '1px solid #fde68a' }}>Sans gluten</span>}
                        </div>
                    </div>

                    {(food.ready_in_minutes || food.servings) && (
                        <div style={sm.infoRow}>
                            {food.ready_in_minutes && (
                                <div style={sm.infoCard}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                                    <div>
                                        <p style={sm.infoVal}>{food.ready_in_minutes} min</p>
                                        <p style={sm.infoLabel}>Préparation</p>
                                    </div>
                                </div>
                            )}
                            {food.servings && (
                                <div style={sm.infoCard}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
                                    <div>
                                        <p style={sm.infoVal}>{food.servings}</p>
                                        <p style={sm.infoLabel}>Portions</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {food.youtube_url && (
                        <div style={sm.block}>
                            <p style={sm.sectionLabel}>Vidéo de préparation</p>
                            <div style={sm.videoWrap}>
                                <iframe
                                    width="100%" height="100%"
                                    src={food.youtube_url.replace('watch?v=', 'embed/')}
                                    title={food.name}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    style={{ borderRadius: '10px' }}
                                />
                            </div>
                            <a href={food.youtube_url} target="_blank" rel="noreferrer" style={sm.ytLink}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ef4444">
                                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-2.75 12.77 12.77 0 00-8.45 2.55A12.77 12.77 0 004.8 15.1a4.83 4.83 0 013.77 2.75 12.77 12.77 0 008.45-2.55 12.77 12.77 0 002.57-8.61z"/>
                                    <path d="M10 15l5-3-5-3v6z" fill="white"/>
                                </svg>
                                Voir sur YouTube
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// ── Carte aliment (bibliothèque) ──────────────────────────────────
function FoodCard({ food, onClick }) {
    const [hov, setHov] = useState(false);

    return (
        <div style={{
            ...sc.card,
            boxShadow: hov ? '0 8px 24px rgba(0,0,0,0.10)' : '0 1px 4px rgba(0,0,0,0.06)',
            transform:  hov ? 'translateY(-2px)' : 'none',
        }}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}>

            <div style={sc.imgBox}>
                {food.image ? (
                    <img src={food.image} alt={food.name} style={sc.img}
                        loading="lazy" onError={e => e.target.style.display = 'none'} />
                ) : (
                    <div style={sc.noImg}>{food.name?.charAt(0)}</div>
                )}
                {food.meal_type && (
                    <span style={sc.badge}>{mealLabels[food.meal_type] || food.meal_type}</span>
                )}
            </div>

            <div style={sc.info}>
                <p style={sc.name}>{food.name}</p>
                <p style={sc.subLabel}>Valeurs nutritionnelles / 100g</p>
                <div style={sc.macros}>
                    {[
                        { val: food.calories_per_100g,          unit: 'kcal', label: 'Calories'  },
                        { val: (food.proteins_per_100g || 0)+'g', unit: '',   label: 'Protéines' },
                        { val: (food.carbs_per_100g || 0)+'g',    unit: '',   label: 'Glucides'  },
                        { val: (food.fats_per_100g || 0)+'g',     unit: '',   label: 'Lipides'   },
                    ].map((m, i) => (
                        <div key={i} style={sc.macro}>
                            <p style={sc.macroVal}>{m.val}{m.unit}</p>
                            <p style={sc.macroLbl}>{m.label}</p>
                        </div>
                    ))}
                </div>

                <div style={sc.tags}>
                    {food.suitable_for_diabetes     && <span style={sc.tag}>Diabète</span>}
                    {food.suitable_for_hypertension && <span style={sc.tag}>Hypertension</span>}
                    {food.suitable_for_ramadan      && <span style={sc.tag}>Ramadan</span>}
                    {food.is_moroccan               && <span style={sc.tag}>Marocain</span>}
                </div>

                <button style={sc.detailBtn} onClick={() => onClick(food)}
                    onMouseEnter={e => {
                        e.currentTarget.style.background = '#f0fdf4';
                        e.currentTarget.style.borderColor = '#1a5c45';
                        e.currentTarget.style.color = '#1a5c45';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.background = '#fff';
                        e.currentTarget.style.borderColor = '#e5e7eb';
                        e.currentTarget.style.color = '#374151';
                    }}>
                    Voir la recette complète →
                </button>
            </div>
        </div>
    );
}

// ── Composant principal ───────────────────────────────────────────
export default function Nutrition() {
    const [foods,        setFoods]        = useState([]);
    const [plan,         setPlan]         = useState(null);
    const [loading,      setLoading]      = useState(true);
    const [search,       setSearch]       = useState('');
    const [mealType,     setMealType]     = useState('');
    const [viewMode,     setViewMode]     = useState('plan');
    const [activeDay,    setActiveDay]    = useState(0);
    const [selectedFood, setSelectedFood] = useState(null);

    // ── Charger le plan personnalisé ──────────────────────────
    const loadPlan = useCallback(() => {
        setLoading(true);
        api.get('/plans/meal')
            .then(r => {
                const p = r.data.meal_plan;
                setPlan(p || null);
                if (!p) setViewMode('all');
            })
            .catch(() => { setPlan(null); setViewMode('all'); })
            .finally(() => setLoading(false));
    }, []);

    // ── Charger la bibliothèque d'aliments ────────────────────
    const loadFoods = useCallback(() => {
        setLoading(true);
        const params = {};
        if (search)   params.search    = search;
        if (mealType) params.meal_type = mealType;
        api.get('/admin/foods', { params })
            .then(r => setFoods(r.data.foods ?? []))
            .finally(() => setLoading(false));
    }, [search, mealType]);

    useEffect(() => {
        if (viewMode === 'plan') loadPlan();
        else loadFoods();
    }, [viewMode]);

    // ── Parser JSON si besoin ─────────────────────────────────
    const parseMeals = (raw) => {
        if (!raw) return [];
        if (Array.isArray(raw)) return raw;
        try { return JSON.parse(raw); } catch { return []; }
    };

    // ── Vue Plan personnalisé ─────────────────────────────────
    const PlanView = () => {
        if (!plan) return (
            <div style={s.emptyBox}>
                <p style={s.emptyTitle}>Aucun plan nutrition généré</p>
                <p style={s.emptySub}>Complétez votre profil santé pour obtenir votre plan.</p>
                <button style={s.switchBtn} onClick={() => setViewMode('all')}>
                    Voir tous les aliments →
                </button>
            </div>
        );

        const days        = parseMeals(plan.meals);
        const currentDay  = days[activeDay] || days[0];

        if (days.length === 0) return (
            <div style={s.emptyBox}>
                <p style={s.emptyTitle}>Plan vide</p>
                <p style={s.emptySub}>Regénérez votre programme depuis l'onboarding.</p>
            </div>
        );

        return (
            <div>
                {/* Banner */}
                <div style={s.planBanner}>
                    <div>
                        <p style={s.planTag}>MON PLAN NUTRITION PERSONNALISÉ</p>
                        <h2 style={s.planTitle}>{plan.title}</h2>
                        <p style={s.planSub}>Objectif : {plan.target_calories} kcal/jour</p>
                    </div>
                    <div style={s.macroBoxes}>
                        {[
                            { label: 'Protéines', val: (plan.target_proteins || 0) + 'g', color: '#ef4444' },
                            { label: 'Glucides',  val: (plan.target_carbs || 0) + 'g',    color: '#f59e0b' },
                            { label: 'Lipides',   val: (plan.target_fats || 0) + 'g',     color: '#3b82f6' },
                        ].map((m, i) => (
                            <div key={i} style={s.macroBox}>
                                <p style={{ ...s.macroBoxNum, color: m.color }}>{m.val}</p>
                                <p style={s.macroBoxLabel}>{m.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Onglets jours */}
                <div style={s.tabRow}>
                    <span style={s.tabLabel}>JOUR</span>
                    <div style={s.tabs}>
                        {days.map((d, i) => (
                            <button key={i} style={{
                                ...s.tab,
                                ...(activeDay === i ? s.tabActive : {})
                            }} onClick={() => setActiveDay(i)}>
                                {d.day}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Repas du jour */}
                {currentDay && (
                    <div style={s.mealsGrid}>
                        {(currentDay.meals || []).map((meal, i) => {
                            const color    = mealColors[meal.type] || '#64748b';
                            const totalCal = (meal.foods || []).reduce((a, f) => a + (f.calories || 0), 0);
                            return (
                                <div key={i} style={s.mealCard}>
                                    <div style={{ ...s.mealHeader, borderLeft: `3px solid ${color}` }}>
                                        <p style={s.mealType}>{mealLabels[meal.type] || meal.type}</p>
                                        <p style={{ ...s.mealCals, color }}>{totalCal} kcal</p>
                                    </div>
                                    <div style={s.foodList}>
                                        {(meal.foods || []).map((food, j) => (
                                            <div key={j} style={s.foodItem}>
                                                <div style={s.foodImg}>
                                                    {food.image ? (
                                                        <img src={food.image} alt={food.name}
                                                            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }}
                                                            onError={e => e.target.style.display = 'none'} />
                                                    ) : (
                                                        <span style={{ fontSize: 18 }}>🍽️</span>
                                                    )}
                                                </div>
                                                <div style={s.foodInfo}>
                                                    <p style={s.foodName}>{food.name}</p>
                                                    <p style={s.foodMacros}>{food.quantity_g}g · {food.calories} kcal</p>
                                                    <div style={s.chips}>
                                                        <span style={{ ...s.chip, color: '#ef4444' }}>P {food.proteins}g</span>
                                                        <span style={{ ...s.chip, color: '#f59e0b' }}>G {food.carbs}g</span>
                                                        <span style={{ ...s.chip, color: '#3b82f6' }}>L {food.fats}g</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div style={s.page}>
            {/* Header */}
            <div style={s.header}>
                <div>
                    <p style={s.breadcrumb}>Mon espace / Nutrition</p>
                    <h1 style={s.title}>Espace Nutrition</h1>
                </div>
                <div style={s.toggle}>
                    <button style={{ ...s.toggleBtn, ...(viewMode === 'plan' ? s.toggleActive : {}) }}
                        onClick={() => setViewMode('plan')}>Mon plan</button>
                    <button style={{ ...s.toggleBtn, ...(viewMode === 'all' ? s.toggleActive : {}) }}
                        onClick={() => setViewMode('all')}>Tous les aliments</button>
                </div>
            </div>

            {loading ? (
                <div style={s.stateBox}>
                    <div style={s.spinner} />
                    <p style={s.stateText}>Chargement...</p>
                </div>
            ) : viewMode === 'plan' ? (
                <PlanView />
            ) : (
                <div>
                    <div style={s.filterBar}>
                        <input style={s.searchInput} placeholder="Rechercher un aliment..."
                            value={search} onChange={e => setSearch(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && loadFoods()} />
                        <select style={s.select} value={mealType}
                            onChange={e => setMealType(e.target.value)}>
                            <option value="">Tous les types</option>
                            <option value="breakfast">Petit déjeuner</option>
                            <option value="lunch">Déjeuner</option>
                            <option value="dinner">Dîner</option>
                            <option value="snack">Snack</option>
                        </select>
                        <button style={s.searchBtn} onClick={loadFoods}>Rechercher</button>
                    </div>
                    <p style={s.sectionSub}>{foods.length} aliments disponibles</p>
                    <div style={s.grid}>
                        {foods.map(f => (
                            <FoodCard key={f.id} food={f} onClick={setSelectedFood} />
                        ))}
                    </div>
                </div>
            )}

            {/* Modal détail recette */}
            {selectedFood && (
                <FoodModal food={selectedFood} onClose={() => setSelectedFood(null)} />
            )}

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

// ── Styles page ───────────────────────────────────────────────────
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
    macroBoxes: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
    macroBox:   { background: 'rgba(255,255,255,0.08)', borderRadius: '12px', padding: '14px 20px', textAlign: 'center', minWidth: '80px' },
    macroBoxNum:   { fontSize: '22px', fontWeight: '900', margin: 0 },
    macroBoxLabel: { fontSize: '10px', color: '#94a3b8', margin: '4px 0 0', textTransform: 'uppercase', letterSpacing: '1px' },

    tabRow:    { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' },
    tabLabel:  { fontSize: '10px', color: '#94a3b8', fontWeight: '700', letterSpacing: '2px', minWidth: '40px' },
    tabs:      { display: 'flex', gap: '6px', flexWrap: 'wrap' },
    tab:       { padding: '7px 14px', borderRadius: '8px', border: '1.5px solid #e2e8f0', background: '#fff', color: '#64748b', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
    tabActive: { background: '#0f172a', color: '#fff', borderColor: '#0f172a' },

    sectionSub: { fontSize: '13px', color: '#94a3b8', margin: '0 0 16px' },
    mealsGrid:  { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' },
    mealCard:   { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden' },
    mealHeader: { padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9' },
    mealType:   { fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 },
    mealCals:   { fontSize: '13px', fontWeight: '700', margin: 0 },
    foodList:   { padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '10px' },
    foodItem:   { display: 'flex', gap: '12px', alignItems: 'center' },
    foodImg:    { width: 48, height: 48, borderRadius: 8, background: '#f1f5f9', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
    foodInfo:   { flex: 1 },
    foodName:   { fontSize: '13px', fontWeight: '600', color: '#0f172a', margin: '0 0 3px', textTransform: 'capitalize' },
    foodMacros: { fontSize: '11px', color: '#94a3b8', margin: '0 0 5px' },
    chips:      { display: 'flex', gap: '6px' },
    chip:       { fontSize: '10px', fontWeight: '700', background: '#f8fafc', padding: '2px 8px', borderRadius: 20, border: '1px solid #e2e8f0' },

    filterBar:   { display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' },
    searchInput: { flex: 1, minWidth: '200px', padding: '11px 16px', background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '10px', color: '#0f172a', fontSize: '13px', outline: 'none' },
    select:      { padding: '11px 14px', background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '10px', color: '#0f172a', fontSize: '13px', outline: 'none', cursor: 'pointer' },
    searchBtn:   { padding: '11px 22px', background: '#16a34a', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '13px', fontWeight: '700', cursor: 'pointer' },

    stateBox:   { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px', gap: '14px' },
    spinner:    { width: '34px', height: '34px', border: '3px solid #dcfce7', borderTop: '3px solid #16a34a', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
    stateText:  { color: '#94a3b8', fontSize: '14px', margin: 0 },

    emptyBox:   { textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0' },
    emptyTitle: { fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px' },
    emptySub:   { fontSize: '14px', color: '#94a3b8', margin: '0 0 20px' },
    switchBtn:  { padding: '10px 24px', background: '#0f172a', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },

    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
};

// ── Styles carte aliment ──────────────────────────────────────────
const sc = {
    card:    { background: '#fff', borderRadius: '12px', border: '1px solid #f0f0f0', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden', transition: 'all 0.2s' },
    imgBox:  { position: 'relative', height: '200px', background: '#f9f9f9', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    img:     { width: '100%', height: '100%', objectFit: 'cover' },
    noImg:   { fontSize: '40px', color: '#e5e7eb', fontWeight: '700' },
    badge:   { position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.95)', color: '#374151', fontSize: '11px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', border: '1px solid #e5e7eb' },
    info:    { padding: '16px' },
    name:    { fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: '0 0 10px', lineHeight: 1.4 },
    subLabel:{ fontSize: '9px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 8px', fontWeight: '600' },
    macros:  { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '5px', marginBottom: '10px' },
    macro:   { background: '#f9fafb', borderRadius: '7px', padding: '7px 4px', textAlign: 'center', border: '1px solid #f0f0f0' },
    macroVal:{ fontSize: '12px', fontWeight: '700', color: '#111', margin: 0 },
    macroLbl:{ fontSize: '8px', color: '#9ca3af', margin: '2px 0 0', textTransform: 'uppercase', letterSpacing: '0.5px' },
    tags:    { display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' },
    tag:     { fontSize: '10px', color: '#6b7280', border: '1px solid #e5e7eb', padding: '2px 7px', borderRadius: '6px', background: '#f9fafb' },
    detailBtn: { width: '100%', padding: '9px', background: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#374151', fontSize: '12px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s' },
};

// ── Styles modal ──────────────────────────────────────────────────
const sm = {
    overlay:  { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10,18,35,0.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' },
    modal:    { background: '#fff', borderRadius: '20px', width: '100%', maxWidth: '720px', maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 30px 80px rgba(0,0,0,0.25)' },
    imgWrap:  { position: 'relative', height: '240px', flexShrink: 0, overflow: 'hidden' },
    img:      { width: '100%', height: '100%', objectFit: 'cover' },
    imgOverlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 50%)' },
    closeBtn: { position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.9)', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 14, color: '#374151', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 },
    imgBadge: { position: 'absolute', bottom: 12, left: 12, background: 'rgba(255,255,255,0.92)', color: '#374151', fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20, border: '1px solid #e5e7eb' },
    noImgHead:{ display: 'flex', justifyContent: 'flex-end', padding: '14px 16px', flexShrink: 0 },
    closeBtn2:{ background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 14, color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center' },

    body:     { overflowY: 'auto', flex: 1, padding: '22px 28px 28px' },
    titleRow: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 20 },
    title:    { fontSize: 20, fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.3 },
    cuisine:  { fontSize: 11, fontWeight: 600, background: '#f1f5f9', color: '#64748b', padding: '3px 10px', borderRadius: 20, flexShrink: 0, marginTop: 4 },

    sectionLabel: { fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1.5, margin: '0 0 10px' },

    macroGrid:  { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 20 },
    macroCard:  { background: '#f8fafc', borderRadius: 10, padding: '12px 8px', textAlign: 'center', border: '1px solid #f1f5f9' },
    macroVal:   { fontSize: 15, fontWeight: 800, margin: 0 },
    macroLabel: { fontSize: 9, color: '#94a3b8', margin: '4px 0 0', textTransform: 'uppercase', letterSpacing: 0.5 },

    block:        { marginBottom: 20 },
    ingredientGrid: { display: 'flex', flexWrap: 'wrap', gap: 6 },
    ingredTag:    { fontSize: 11, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#374151', padding: '4px 10px', borderRadius: 20 },

    instructBox:  { display: 'flex', flexDirection: 'column', gap: 10 },
    step:         { display: 'flex', gap: 12, alignItems: 'flex-start' },
    stepNum:      { width: 24, height: 24, borderRadius: '50%', background: '#1a5c45', color: '#fff', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 },
    stepText:     { fontSize: 13, color: '#374151', lineHeight: 1.7, margin: 0 },

    tagRow: { display: 'flex', flexWrap: 'wrap', gap: 6 },
    tag:    { fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 20 },

    infoRow:  { display: 'flex', gap: 12, marginBottom: 20 },
    infoCard: { display: 'flex', alignItems: 'center', gap: 10, background: '#f8fafc', borderRadius: 10, padding: '12px 16px', border: '1px solid #f1f5f9', flex: 1 },
    infoVal:  { fontSize: 14, fontWeight: 700, color: '#0f172a', margin: 0 },
    infoLabel:{ fontSize: 10, color: '#94a3b8', margin: '2px 0 0', textTransform: 'uppercase', letterSpacing: 0.5 },

    videoWrap: { height: 280, borderRadius: 10, overflow: 'hidden', marginBottom: 10, background: '#000' },
    ytLink:    { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, color: '#dc2626', fontSize: 12, fontWeight: 600, textDecoration: 'none' },
};