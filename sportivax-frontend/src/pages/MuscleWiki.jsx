import { useState, useEffect } from 'react';
import api from '../api/axios';

// ── MUSCLE GROUPS DEFINITION ──────────────────────────────────────────────────
const MUSCLES = [
  { id: 'chest',      label: 'Pectoraux',      labelAr: 'الصدر',       color: '#ef4444' },
  { id: 'shoulders',  label: 'Épaules',         labelAr: 'الكتفان',     color: '#f97316' },
  { id: 'biceps',     label: 'Biceps',          labelAr: 'العضلة الأمامية', color: '#eab308' },
  { id: 'triceps',    label: 'Triceps',         labelAr: 'العضلة الخلفية', color: '#84cc16' },
  { id: 'forearms',   label: 'Avant-bras',      labelAr: 'الساعد',      color: '#22c55e' },
  { id: 'abs',        label: 'Abdominaux',      labelAr: 'البطن',       color: '#06b6d4' },
  { id: 'obliques',   label: 'Obliques',        labelAr: 'العضلات الجانبية', color: '#3b82f6' },
  { id: 'quads',      label: 'Quadriceps',      labelAr: 'الفخذ الأمامي', color: '#8b5cf6' },
  { id: 'calves',     label: 'Mollets',         labelAr: 'الساق',       color: '#ec4899' },
  { id: 'traps',      label: 'Trapèzes',        labelAr: 'العضلة الهرمية', color: '#f43f5e' },
  { id: 'lats',       label: 'Grand dorsal',    labelAr: 'العضلة الظهرية', color: '#14b8a6' },
  { id: 'glutes',     label: 'Fessiers',        labelAr: 'الأرداف',     color: '#a855f7' },
  { id: 'hamstrings', label: 'Ischio-jambiers', labelAr: 'الفخذ الخلفي', color: '#fb923c' },
];

const getMuscle = id => MUSCLES.find(m => m.id === id);

// ── FALLBACK EXERCISES (when no API) ─────────────────────────────────────────
const FALLBACK = {
  chest:      [{ name:'Développé couché', sets:4, reps:10, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Pompes larges', sets:3, reps:15, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Écarté haltères', sets:3, reps:12, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Développé incliné', sets:3, reps:10, duration_minutes:2, category:'strength', intensity_level:'intermediate' }],
  shoulders:  [{ name:'Développé militaire', sets:4, reps:10, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Élévation latérale', sets:3, reps:15, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Oiseau', sets:3, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  biceps:     [{ name:'Curl haltères', sets:4, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Curl barre', sets:3, reps:10, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Curl marteau', sets:3, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  triceps:    [{ name:'Extensions triceps', sets:4, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Dips', sets:3, reps:15, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Pushdown câble', sets:3, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  abs:        [{ name:'Crunch', sets:4, reps:20, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Planche', sets:3, reps:1, duration_minutes:1, category:'strength', intensity_level:'intermediate' }, { name:'Relevé de jambes', sets:3, reps:15, duration_minutes:1, category:'strength', intensity_level:'intermediate' }, { name:'Russian twist', sets:3, reps:20, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  obliques:   [{ name:'Crunch oblique', sets:3, reps:20, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Gainage latéral', sets:3, reps:1, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  quads:      [{ name:'Squat', sets:4, reps:12, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Presse à cuisses', sets:3, reps:15, duration_minutes:2, category:'strength', intensity_level:'beginner' }, { name:'Fentes avant', sets:3, reps:12, duration_minutes:2, category:'strength', intensity_level:'beginner' }, { name:'Extension quadriceps', sets:3, reps:15, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  hamstrings: [{ name:'Soulevé de terre roumain', sets:4, reps:10, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Curl jambes', sets:3, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Bonne mine', sets:3, reps:12, duration_minutes:2, category:'strength', intensity_level:'intermediate' }],
  calves:     [{ name:'Mollets debout', sets:4, reps:20, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Mollets assis', sets:3, reps:15, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  forearms:   [{ name:'Curl poignets', sets:3, reps:20, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Farmer walk', sets:3, reps:1, duration_minutes:1, category:'strength', intensity_level:'intermediate' }],
  traps:      [{ name:'Shrugs haltères', sets:4, reps:15, duration_minutes:1, category:'strength', intensity_level:'beginner' }, { name:'Rowing vertical', sets:3, reps:12, duration_minutes:2, category:'strength', intensity_level:'intermediate' }],
  lats:       [{ name:'Tractions', sets:4, reps:8, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Rowing barre', sets:3, reps:10, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Tirage poulie', sets:3, reps:12, duration_minutes:1, category:'strength', intensity_level:'beginner' }],
  glutes:     [{ name:'Hip thrust', sets:4, reps:12, duration_minutes:2, category:'strength', intensity_level:'intermediate' }, { name:'Squat sumo', sets:3, reps:15, duration_minutes:2, category:'strength', intensity_level:'beginner' }, { name:'Fentes latérales', sets:3, reps:12, duration_minutes:2, category:'strength', intensity_level:'beginner' }],
};

const INTENSITY_COLOR = { beginner: '#22c55e', intermediate: '#f59e0b', advanced: '#ef4444' };
const INTENSITY_LABEL = { beginner: 'Débutant', intermediate: 'Intermédiaire', advanced: 'Avancé' };
const CAT_COLOR = { strength: '#3b82f6', cardio: '#10b981', hiit: '#ef4444', flexibility: '#8b5cf6' };

// ── HUMAN BODY SVG ────────────────────────────────────────────────────────────
function BodySVG({ selected, hovered, onSelect, onHover, side }) {
  const isActive  = id => selected === id;
  const isHovered = id => hovered === id;

  const fillFor = (id) => {
    const m = getMuscle(id);
    if (isActive(id))  return m.color;
    if (isHovered(id)) return m.color + 'bb';
    return '#dde3ef';
  };
  const strokeFor = (id) => {
    const m = getMuscle(id);
    if (isActive(id) || isHovered(id)) return m.color;
    return '#8896b0';
  };
  const props = (id) => ({
    fill: fillFor(id), stroke: strokeFor(id), strokeWidth: isActive(id) ? 2 : 1.2,
    style: { cursor: 'pointer', transition: 'all 0.2s' },
    onClick: () => onSelect(id),
    onMouseEnter: () => onHover(id),
    onMouseLeave: () => onHover(null),
  });

  if (side === 'front') return (
    <svg viewBox="0 0 220 520" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {/* HEAD */}
      <ellipse cx="110" cy="38" rx="22" ry="26" fill="#dde3ef" stroke="#8896b0" strokeWidth="1.2" />
      <path d="M95 55 Q90 70 88 80 Q98 86 110 86 Q122 86 132 80 Q130 70 125 55" fill="#dde3ef" stroke="#8896b0" strokeWidth="1.2" />

      {/* TRAPS */}
      <path d="M88 80 Q80 82 75 90 Q82 95 95 98 Q100 88 110 86 Q120 88 125 98 Q138 95 145 90 Q140 82 132 80 Q122 86 110 86 Q98 86 88 80Z" {...props('traps')} />

      {/* CHEST — left & right pec */}
      <path d="M75 90 Q65 98 62 120 Q68 128 85 130 Q95 128 100 118 Q102 104 95 98Z" {...props('chest')} />
      <path d="M145 90 Q155 98 158 120 Q152 128 135 130 Q125 128 120 118 Q118 104 125 98Z" {...props('chest')} />

      {/* SHOULDERS */}
      <ellipse cx="66" cy="108" rx="18" ry="22" transform="rotate(-10 66 108)" {...props('shoulders')} />
      <ellipse cx="154" cy="108" rx="18" ry="22" transform="rotate(10 154 108)" {...props('shoulders')} />

      {/* ABS */}
      <path d="M100 130 Q96 148 96 168 Q102 172 110 172 Q118 172 124 168 Q124 148 120 130 Q115 128 110 128 Q105 128 100 130Z" {...props('abs')} />
      <line x1="110" y1="130" x2="110" y2="172" stroke={strokeFor('abs')} strokeWidth="1" />
      <line x1="98" y1="142" x2="122" y2="142" stroke={strokeFor('abs')} strokeWidth="1" />
      <line x1="97" y1="154" x2="123" y2="154" stroke={strokeFor('abs')} strokeWidth="1" />
      <line x1="97" y1="164" x2="123" y2="164" stroke={strokeFor('abs')} strokeWidth="1" />

      {/* OBLIQUES */}
      <path d="M96 140 Q82 148 78 168 Q84 178 92 180 Q96 172 96 160Z" {...props('obliques')} />
      <path d="M124 140 Q138 148 142 168 Q136 178 128 180 Q124 172 124 160Z" {...props('obliques')} />

      {/* BICEPS */}
      <path d="M52 120 Q42 132 40 155 Q48 160 58 155 Q64 140 66 125Z" {...props('biceps')} />
      <path d="M168 120 Q178 132 180 155 Q172 160 162 155 Q156 140 154 125Z" {...props('biceps')} />

      {/* FOREARMS */}
      <path d="M40 157 Q36 175 36 198 Q44 205 52 200 Q58 185 58 157Z" {...props('forearms')} />
      <path d="M180 157 Q184 175 184 198 Q176 205 168 200 Q162 185 162 157Z" {...props('forearms')} />

      {/* HANDS */}
      <ellipse cx="36" cy="210" rx="10" ry="14" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
      <ellipse cx="184" cy="210" rx="10" ry="14" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />

      {/* HIP / PELVIS */}
      <path d="M92 180 Q80 185 78 200 Q90 210 110 210 Q130 210 142 200 Q140 185 128 180 Q120 185 110 185 Q100 185 92 180Z" fill="#dde3ef" stroke="#8896b0" strokeWidth="1.2" />

      {/* QUADS */}
      <path d="M80 205 Q72 230 72 268 Q80 280 92 278 Q100 265 100 240 Q100 215 96 208Z" {...props('quads')} />
      <path d="M140 205 Q148 230 148 268 Q140 280 128 278 Q120 265 120 240 Q120 215 124 208Z" {...props('quads')} />

      {/* KNEES */}
      <ellipse cx="82" cy="285" rx="14" ry="11" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
      <ellipse cx="138" cy="285" rx="14" ry="11" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />

      {/* CALVES */}
      <path d="M70 295 Q66 325 68 358 Q76 365 84 360 Q90 340 92 312 Q92 298 82 294Z" {...props('calves')} />
      <path d="M150 295 Q154 325 152 358 Q144 365 136 360 Q130 340 128 312 Q128 298 138 294Z" {...props('calves')} />

      {/* FEET */}
      <ellipse cx="76" cy="368" rx="14" ry="9" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
      <ellipse cx="144" cy="368" rx="14" ry="9" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
    </svg>
  );

  // BACK VIEW
  return (
    <svg viewBox="0 0 220 520" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {/* HEAD */}
      <ellipse cx="110" cy="38" rx="22" ry="26" fill="#dde3ef" stroke="#8896b0" strokeWidth="1.2" />
      <path d="M95 55 Q90 70 88 80 Q98 86 110 86 Q122 86 132 80 Q130 70 125 55" fill="#dde3ef" stroke="#8896b0" strokeWidth="1.2" />

      {/* TRAPS BACK */}
      <path d="M88 80 Q75 85 72 105 Q85 112 110 115 Q135 112 148 105 Q145 85 132 80 Q122 86 110 86 Q98 86 88 80Z" {...props('traps')} />

      {/* SHOULDERS BACK */}
      <ellipse cx="64" cy="108" rx="20" ry="24" transform="rotate(-8 64 108)" {...props('shoulders')} />
      <ellipse cx="156" cy="108" rx="20" ry="24" transform="rotate(8 156 108)" {...props('shoulders')} />

      {/* LATS */}
      <path d="M72 105 Q62 125 64 158 Q74 168 88 165 Q95 148 95 125 Q96 115 85 112Z" {...props('lats')} />
      <path d="M148 105 Q158 125 156 158 Q146 168 132 165 Q125 148 125 125 Q124 115 135 112Z" {...props('lats')} />

      {/* SPINE AREA */}
      <rect x="104" y="115" width="12" height="65" rx="4" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />

      {/* TRICEPS BACK */}
      <path d="M48 118 Q38 132 38 158 Q46 163 56 158 Q62 140 64 124Z" {...props('triceps')} />
      <path d="M172 118 Q182 132 182 158 Q174 163 164 158 Q158 140 156 124Z" {...props('triceps')} />

      {/* FOREARMS BACK */}
      <path d="M38 160 Q34 178 34 200 Q42 207 50 202 Q56 186 56 160Z" {...props('forearms')} />
      <path d="M182 160 Q186 178 186 200 Q178 207 170 202 Q164 186 164 160Z" {...props('forearms')} />

      {/* HANDS */}
      <ellipse cx="34" cy="212" rx="10" ry="14" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
      <ellipse cx="186" cy="212" rx="10" ry="14" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />

      {/* GLUTES */}
      <path d="M88 178 Q78 188 76 210 Q88 220 110 220 Q132 220 144 210 Q142 188 132 178 Q122 185 110 185 Q98 185 88 178Z" {...props('glutes')} />

      {/* HAMSTRINGS */}
      <path d="M78 215 Q70 240 70 275 Q78 285 90 283 Q98 265 98 240 Q98 218 90 215Z" {...props('hamstrings')} />
      <path d="M142 215 Q150 240 150 275 Q142 285 130 283 Q122 265 122 240 Q122 218 130 215Z" {...props('hamstrings')} />

      {/* KNEES BACK */}
      <ellipse cx="82" cy="288" rx="14" ry="11" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
      <ellipse cx="138" cy="288" rx="14" ry="11" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />

      {/* CALVES BACK */}
      <path d="M70 298 Q66 328 68 360 Q76 367 84 362 Q90 342 92 315 Q92 300 82 297Z" {...props('calves')} />
      <path d="M150 298 Q154 328 152 360 Q144 367 136 362 Q130 342 128 315 Q128 300 138 297Z" {...props('calves')} />

      {/* FEET */}
      <ellipse cx="76" cy="370" rx="14" ry="9" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
      <ellipse cx="144" cy="370" rx="14" ry="9" fill="#dde3ef" stroke="#8896b0" strokeWidth="1" />
    </svg>
  );
}

// ── EXERCISE CARD ─────────────────────────────────────────────────────────────
function ExerciseCard({ ex, index }) {
  const [imgErr, setImgErr] = useState(false);
  const API_BASE = 'http://localhost:8000';
  const gifSrc = ex.gif_url
    ? (ex.gif_url.startsWith('http') ? ex.gif_url : `${API_BASE}${ex.gif_url}`)
    : null;

  return (
    <div style={{ ...es.card, animationDelay: `${index * 0.06}s` }}>
      {/* GIF / placeholder */}
      <div style={es.gifWrap}>
        {gifSrc && !imgErr ? (
          <img src={gifSrc} alt={ex.name} style={es.gif} onError={() => setImgErr(true)} loading="lazy" />
        ) : (
          <div style={es.gifPlaceholder}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        )}
        <span style={{ ...es.catBadge, background: CAT_COLOR[ex.category] || '#64748b' }}>
          {ex.category}
        </span>
      </div>

      <div style={es.cardBody}>
        <p style={es.exName}>{ex.name}</p>
        {ex.muscle_group?.name && <p style={es.exMuscle}>{ex.muscle_group.name}</p>}
        <div style={es.stats}>
          {ex.sets  && <span style={es.stat}>{ex.sets} séries</span>}
          {ex.reps  && <span style={es.stat}>{ex.reps} reps</span>}
          {ex.duration_minutes && <span style={es.stat}>{ex.duration_minutes} min</span>}
          {ex.calories_burned_per_hour && <span style={es.stat}>{ex.calories_burned_per_hour} kcal/h</span>}
        </div>
        {ex.intensity_level && (
          <span style={{ ...es.intensity, color: INTENSITY_COLOR[ex.intensity_level] || '#64748b', borderColor: INTENSITY_COLOR[ex.intensity_level] || '#64748b' }}>
            {INTENSITY_LABEL[ex.intensity_level] || ex.intensity_level}
          </span>
        )}
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function MuscleMap() {
  const [selected,  setSelected]  = useState(null);
  const [hovered,   setHovered]   = useState(null);
  const [exercises, setExercises] = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [side,      setSide]      = useState('front'); // front | back

  const muscle = selected ? getMuscle(selected) : null;

  useEffect(() => {
    if (!selected) return;
    setLoading(true);
    setExercises([]);

    api.get('/exercises', { params: { muscle_group: selected, limit: 12 } })
      .then(r => {
        const exs = r.data?.exercises ?? r.data ?? [];
        setExercises(exs.length > 0 ? exs : FALLBACK[selected] || []);
      })
      .catch(() => setExercises(FALLBACK[selected] || []))
      .finally(() => setLoading(false));
  }, [selected]);

  const handleSelect = (id) => {
    setSelected(prev => prev === id ? null : id);
  };

  // Muscles visible per side
  const frontMuscles = ['chest','shoulders','biceps','forearms','abs','obliques','quads','calves','traps'];
  const backMuscles  = ['traps','shoulders','triceps','forearms','lats','glutes','hamstrings','calves'];
  const visibleMuscles = side === 'front' ? frontMuscles : backMuscles;

  return (
    <div style={p.page}>
      {/* PAGE HEADER */}
      <div style={p.header}>
        <div>
          <p style={p.breadcrumb}>Mon espace / Exercices</p>
          <h1 style={p.title}>Carte Musculaire</h1>
          <p style={p.sub}>Sélectionnez un muscle pour voir les exercices correspondants</p>
        </div>
        {selected && muscle && (
          <div style={{ ...p.selectedBadge, background: muscle.color }}>
            <span style={p.selectedBadgeText}>{muscle.label}</span>
            <button style={p.clearBtn} onClick={() => setSelected(null)}>×</button>
          </div>
        )}
      </div>

      <div style={p.layout}>
        {/* ── LEFT : BODY MAP ──────────────────────────────────── */}
        <div style={p.bodyPanel}>
          {/* Front / Back toggle */}
          <div style={p.toggle}>
            <button style={{ ...p.toggleBtn, ...(side === 'front' ? p.toggleActive : {}) }} onClick={() => setSide('front')}>
              Face avant
            </button>
            <button style={{ ...p.toggleBtn, ...(side === 'back' ? p.toggleActive : {}) }} onClick={() => setSide('back')}>
              Face arrière
            </button>
          </div>

          {/* SVG Body */}
          <div style={p.svgWrap}>
            <BodySVG
              selected={selected}
              hovered={hovered}
              onSelect={handleSelect}
              onHover={setHovered}
              side={side}
            />
            {/* Hover tooltip */}
            {hovered && !selected && (
              <div style={p.tooltip}>
                <span style={{ ...p.tooltipDot, background: getMuscle(hovered)?.color }} />
                {getMuscle(hovered)?.label}
              </div>
            )}
          </div>

          {/* Muscle legend */}
          <div style={p.legend}>
            <p style={p.legendTitle}>Groupes musculaires</p>
            <div style={p.legendGrid}>
              {MUSCLES.filter(m => visibleMuscles.includes(m.id)).map(m => (
                <button key={m.id} style={{
                  ...p.legendItem,
                  ...(selected === m.id ? { background: m.color + '20', borderColor: m.color } : {})
                }} onClick={() => handleSelect(m.id)}>
                  <span style={{ ...p.legendDot, background: m.color }} />
                  <span style={p.legendLabel}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT : EXERCISES PANEL ───────────────────────────── */}
        <div style={p.exercisesPanel}>
          {!selected ? (
            <div style={p.emptyState}>
              <div style={p.emptyIcon}>
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.2">
                  <path d="M6.5 6.5h11M6.5 12h8M6.5 17.5h5" strokeLinecap="round" />
                  <rect x="2" y="2" width="20" height="20" rx="4" />
                </svg>
              </div>
              <p style={p.emptyTitle}>Choisissez un muscle</p>
              <p style={p.emptySub}>Cliquez sur une zone du corps ou sur un nom dans la légende pour afficher les exercices correspondants.</p>
              <div style={p.emptyHint}>
                <span style={p.emptyHintDot} />
                <span style={p.emptyHintText}>Utilisez les boutons Face avant / Face arrière pour explorer tous les groupes</span>
              </div>
            </div>
          ) : loading ? (
            <div style={p.loadingState}>
              <div style={p.spinner} />
              <p style={p.loadingText}>Chargement des exercices...</p>
            </div>
          ) : (
            <div style={p.exercisesContainer}>
              {/* Panel header */}
              <div style={{ ...p.panelHeader, borderLeftColor: muscle.color }}>
                <div>
                  <div style={p.panelTitleRow}>
                    <span style={{ ...p.panelColorDot, background: muscle.color }} />
                    <h2 style={p.panelTitle}>{muscle.label}</h2>
                    <span style={p.panelAr}>{muscle.labelAr}</span>
                  </div>
                  <p style={p.panelSub}>{exercises.length} exercice{exercises.length > 1 ? 's' : ''} disponible{exercises.length > 1 ? 's' : ''}</p>
                </div>
              </div>

              {/* Exercises grid */}
              {exercises.length === 0 ? (
                <div style={p.noExercises}>
                  <p>Aucun exercice trouvé pour ce muscle.</p>
                </div>
              ) : (
                <div style={p.exGrid}>
                  {exercises.map((ex, i) => (
                    <ExerciseCard key={ex.id || i} ex={ex} index={i} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// ── PAGE STYLES ───────────────────────────────────────────────────────────────
const p = {
  page: { background: '#f1f5fb', minHeight: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif", color: '#1e293b' },

  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' },
  breadcrumb: { fontSize: '12px', color: '#94a3b8', margin: '0 0 4px' },
  title: { fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.5px' },
  sub:   { fontSize: '13px', color: '#64748b', margin: 0 },

  selectedBadge: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', borderRadius: '12px', color: '#fff' },
  selectedBadgeText: { fontSize: '14px', fontWeight: '700' },
  clearBtn: { background: 'rgba(255,255,255,0.25)', border: 'none', color: '#fff', width: '22px', height: '22px', borderRadius: '50%', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 },

  layout: { display: 'grid', gridTemplateColumns: '340px 1fr', gap: '24px', alignItems: 'start' },

  bodyPanel: { background: '#fff', borderRadius: '20px', padding: '20px', border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', position: 'sticky', top: '20px' },

  toggle: { display: 'flex', background: '#f1f5f9', borderRadius: '10px', padding: '3px', gap: '3px', marginBottom: '16px' },
  toggleBtn: { flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: 'transparent', fontSize: '12px', fontWeight: '600', cursor: 'pointer', color: '#64748b', transition: 'all 0.2s' },
  toggleActive: { background: '#fff', color: '#0f172a', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },

  svgWrap: { position: 'relative', height: '340px', display: 'flex', justifyContent: 'center', marginBottom: '16px' },

  tooltip: { position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', background: '#0f172a', color: '#fff', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '7px', pointerEvents: 'none', whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' },
  tooltipDot: { width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0 },

  legend: { borderTop: '1px solid #f1f5f9', paddingTop: '16px' },
  legendTitle: { fontSize: '10px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 10px' },
  legendGrid: { display: 'flex', flexDirection: 'column', gap: '4px' },
  legendItem: { display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 10px', borderRadius: '8px', border: '1.5px solid transparent', background: 'none', cursor: 'pointer', width: '100%', textAlign: 'left', transition: 'all 0.15s' },
  legendDot: { width: '10px', height: '10px', borderRadius: '50%', flexShrink: 0 },
  legendLabel: { fontSize: '12px', fontWeight: '600', color: '#374151' },

  exercisesPanel: { minHeight: '500px' },

  emptyState: { background: '#fff', borderRadius: '20px', border: '1px solid #e2e8f0', padding: '60px 40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' },
  emptyIcon: { width: '80px', height: '80px', borderRadius: '20px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' },
  emptyTitle: { fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: 0 },
  emptySub: { fontSize: '14px', color: '#94a3b8', margin: 0, maxWidth: '360px', lineHeight: 1.6 },
  emptyHint: { display: 'flex', alignItems: 'center', gap: '8px', background: '#f8fafc', padding: '10px 16px', borderRadius: '10px', border: '1px solid #e2e8f0', marginTop: '8px' },
  emptyHintDot: { width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6', flexShrink: 0 },
  emptyHintText: { fontSize: '12px', color: '#64748b' },

  loadingState: { background: '#fff', borderRadius: '20px', border: '1px solid #e2e8f0', padding: '80px 40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' },
  spinner: { width: '36px', height: '36px', border: '3px solid #e2e8f0', borderTop: '3px solid #3b82f6', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
  loadingText: { fontSize: '14px', color: '#94a3b8', margin: 0 },

  exercisesContainer: { background: '#fff', borderRadius: '20px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },

  panelHeader: { padding: '24px 28px', borderBottom: '1px solid #f1f5f9', borderLeft: '5px solid', background: '#fafbfc' },
  panelTitleRow: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' },
  panelColorDot: { width: '12px', height: '12px', borderRadius: '50%', flexShrink: 0 },
  panelTitle: { fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: 0 },
  panelAr: { fontSize: '14px', color: '#94a3b8', fontFamily: 'serif' },
  panelSub: { fontSize: '12px', color: '#94a3b8', margin: 0 },

  noExercises: { padding: '60px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' },

  exGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0px', padding: '20px' , gridGap: '16px' },
};

// ── EXERCISE CARD STYLES ──────────────────────────────────────────────────────
const es = {
  card: { background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '14px', overflow: 'hidden', animation: 'fadeUp 0.35s ease both', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' },
  gifWrap: { position: 'relative', height: '160px', background: '#f8fafc', overflow: 'hidden', borderBottom: '1px solid #f1f5f9' },
  gif: { width: '100%', height: '100%', objectFit: 'cover' },
  gifPlaceholder: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)' },
  catBadge: { position: 'absolute', top: '8px', right: '8px', color: '#fff', fontSize: '9px', fontWeight: '800', padding: '3px 8px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  cardBody: { padding: '12px 14px' },
  exName: { fontSize: '13px', fontWeight: '700', color: '#0f172a', margin: '0 0 3px', textTransform: 'capitalize', lineHeight: 1.3 },
  exMuscle: { fontSize: '11px', color: '#22c55e', fontWeight: '600', margin: '0 0 8px' },
  stats: { display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '8px' },
  stat: { background: '#f1f5f9', color: '#64748b', fontSize: '10px', fontWeight: '600', padding: '3px 8px', borderRadius: '20px' },
  intensity: { fontSize: '10px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', border: '1.5px solid', display: 'inline-block' },
};