import { useState } from 'react';

const ARTICLES = [
  {
    id: 1, category: 'Sport', title: 'Les bases de la musculation pour débutants',
    readTime: '6 min',
    intro: 'Commencer la musculation peut sembler intimidant, mais avec les bonnes bases, vous progresserez rapidement et en toute sécurité.',
    sections: [
      { title: 'Pourquoi la musculation est essentielle', content: 'La musculation ne sert pas uniquement à développer une silhouette esthétique. Des études scientifiques montrent qu\'elle renforce la densité osseuse, améliore la sensibilité à l\'insuline, accélère le métabolisme de base et réduit les douleurs chroniques. Chaque kilo de muscle supplémentaire brûle environ 50 kcal par jour au repos.' },
      { title: 'Les exercices fondamentaux', content: 'Les mouvements polyarticulaires constituent le socle : le squat, le soulevé de terre, le développé couché, les tractions et le développé militaire. Ces cinq exercices sollicitent 80% de la musculature totale et génèrent la plus grande réponse hormonale anabolisante.' },
      { title: 'La progressivité : le principe numéro un', content: 'Pour progresser, vos muscles doivent être soumis à un stress légèrement supérieur. Augmentez les charges de 2,5 kg par semaine sur les grands mouvements. Commencez toujours léger, maîtrisez la technique pendant 2-3 semaines, puis progressez systématiquement.' },
      { title: 'Structure d\'un programme débutant', content: '3 séances de corps entier par semaine (lundi-mercredi-vendredi). Chaque séance dure 45-60 minutes. Exemple : Squat 3×8, Développé couché 3×8, Soulevé de terre 3×10, Tractions assistées 3×8, Développé militaire 3×10.' },
      { title: 'Erreurs classiques à éviter', content: 'Ego lifting (trop de charges, technique sacrifiée). Négliger les jambes. S\'entraîner tous les jours. Ignorer l\'échauffement. Changer de programme trop souvent : restez sur le même programme au minimum 8-12 semaines.' },
      { title: 'Nutrition pour la musculation', content: 'Objectif : 1,6 à 2,2 g de protéines par kg de poids corporel par jour. Sources marocaines : œufs, poulet, sardines, thon, lben, pois chiches, bissara. Les glucides sont le carburant de l\'effort — ne les éliminez pas.' },
    ],
    conclusion: 'Les premiers résultats visibles apparaissent après 8-12 semaines. La patience et la constance sont vos meilleurs alliés.',
  },
  {
    id: 2, category: 'Sport', title: 'HIIT : brûler des graisses en 20 minutes',
    readTime: '5 min',
    intro: 'Le HIIT est devenu l\'une des méthodes d\'entraînement les plus étudiées. Son efficacité pour la perte de graisse en fait une option idéale pour ceux qui manquent de temps.',
    sections: [
      { title: 'La science derrière le HIIT', content: 'Le HIIT alterne des phases d\'effort maximal (85-95% FCmax) et des phases de récupération. L\'effet EPOC maintient votre métabolisme élevé pendant 24 à 48 heures après la séance. Une étude montre que 12 semaines de HIIT réduisent la graisse abdominale de 17% sans restriction calorique.' },
      { title: 'HIIT vs cardio classique', content: 'Une séance de cardio de 45 minutes brûle ~350 kcal. Une séance de HIIT de 20 minutes brûle 250 kcal + 100-150 kcal d\'afterburn sur 24h. Total équivalent pour moitié moins de temps. De plus, le HIIT préserve mieux la masse musculaire.' },
      { title: 'Séance HIIT de 20 minutes', content: 'Échauffement (3 min). Bloc 1 - 8 rounds : 30 sec burpees / 30 sec marche. Bloc 2 - 8 rounds : 30 sec mountain climbers / 30 sec marche. Récupération (1 min). Dépense estimée : 280-380 kcal.' },
      { title: 'Fréquence et programmation', content: 'Limitez-vous à 2-3 séances par semaine avec au moins 48h de récupération. Un excès de HIIT provoque du surentraînement. Alternez avec des séances de musculation ou de cardio modéré.' },
      { title: 'Précautions', content: 'Déconseillé aux débutants absolus (attendez 4-6 semaines), aux personnes avec problèmes cardiaques, et aux femmes enceintes. L\'échauffement de 5-10 minutes est non négociable.' },
    ],
    conclusion: 'Deux séances de 20 minutes par semaine suffisent pour constater des changements significatifs en 6-8 semaines.',
  },
  {
    id: 3, category: 'Sport', title: 'Programme cardio 8 semaines : du zéro au 5 km',
    readTime: '6 min',
    intro: 'Passer de sédentaire à coureur en 8 semaines est réalisable. Ce programme progressif a permis à des millions de personnes de découvrir le plaisir de la course.',
    sections: [
      { title: 'Semaines 1-2 : Poser les bases', content: 'Alternez marche rapide (4 min) et jogging lent (1 min), répétez 6 fois, 3 séances de 30 min. La règle : vous devez pouvoir tenir une conversation. Ces semaines habituent vos tendons et ligaments à l\'impact.' },
      { title: 'Semaines 3-4 : Augmenter la course', content: 'Alternez marche (2 min) et jogging (3 min), répétez 6 fois. Votre corps commence à s\'adapter. Les courbatures disparaissent après 48-72h. Ne sautez pas les jours de repos.' },
      { title: 'Semaines 5-6 : Premier jogging continu', content: 'Semaine 5 : jogging 5 min / marche 3 min × 3 fois. Semaine 6 : jogging 10 min / marche 3 min × 2 fois. Cap psychologique important — faites confiance au programme.' },
      { title: 'Semaines 7-8 : Le 5 km', content: 'Semaine 7 : jogging continu 20 min. Semaine 8 : jogging 25-30 min = environ 5 km. Un chrono entre 30 et 45 minutes pour votre premier 5 km est parfaitement honorable.' },
      { title: 'Équipement et prévention', content: 'Des chaussures de running adaptées sont l\'investissement le plus important. Courez sur des surfaces souples. Étirez mollets, quadriceps et ischio-jambiers après chaque séance.' },
    ],
    conclusion: 'Après 8 semaines, vous aurez développé une base cardiovasculaire solide et souvent une vraie passion pour la course.',
  },
  {
    id: 4, category: 'Sport', title: 'Calisthenics : se muscler sans matériel',
    readTime: '5 min',
    intro: 'Le calisthenics est l\'art de la musculation au poids du corps. Pas besoin de salle ni d\'équipement. Votre corps est votre machine.',
    sections: [
      { title: 'Les 6 mouvements fondamentaux', content: 'Pompes : pectoraux, triceps. Tractions : dos, biceps. Dips : triceps, pectoraux. Squats : quadriceps, fessiers. Fentes : équilibre des jambes. Planche : gainage profond. Ces six mouvements sollicitent l\'intégralité de la musculature.' },
      { title: 'Progresser sans poids', content: 'Pompes normales → diamant → archer → à un bras. Tractions assistées → lestées → muscle-ups. Réduire le temps de repos, augmenter les répétitions, ralentir la phase excentrique.' },
      { title: 'Programme débutant 3 jours', content: 'Lundi : 4×10 pompes + 4×8 squats + 3×30 sec planche. Mercredi : 4×6 tractions + 4×10 dips + 3×45 sec gainage. Vendredi : circuit — pompes + squats sautés + dips + planche.' },
      { title: 'Objectifs intermédiaires', content: 'Après 3-6 mois : 20 pompes consécutives, 10 tractions strictes, 1 min de planche. À un an : pompes à un bras assistées, L-sit 10 secondes.' },
      { title: 'Avantages sur la salle', content: 'Force fonctionnelle, contrôle corporel, gainage permanent et moins de blessures que les charges externes.' },
    ],
    conclusion: 'Un corps de rêve ne nécessite pas d\'abonnement coûteux. La discipline et la progression méthodique suffisent.',
  },
  {
    id: 5, category: 'Sport', title: 'Yoga et flexibilité : les bénéfices oubliés',
    readTime: '5 min',
    intro: 'Le yoga est souvent sous-estimé. Des athlètes comme LeBron James l\'intègrent à leur préparation. Voici pourquoi.',
    sections: [
      { title: 'Ce que le yoga fait à votre corps', content: 'Améliore la flexibilité, renforce les muscles stabilisateurs, améliore l\'équilibre et la proprioception, réduit les tensions chroniques. Une pratique de 12 semaines améliore la force de 31% et la flexibilité de 188%.' },
      { title: 'Yoga pour les sportifs', content: 'Après une séance intense, 20-30 min de yoga évacuent les déchets métaboliques, réduisent l\'inflammation et restaurent la longueur des muscles raccourcis.' },
      { title: 'Postures incontournables', content: 'Chien tête en bas, Guerrier I et II, Enfant (Balasana), Pigeon (ouverture des hanches — essentiel pour les coureurs), Pince (chaîne postérieure).' },
      { title: 'Yoga et santé mentale', content: 'La respiration yogique active le système nerveux parasympathique, réduisant le cortisol. Aussi efficace que les anxiolytiques pour les troubles anxieux légers.' },
      { title: 'Par où commencer', content: 'Semaines 1-2 : 15 min/jour de yin yoga le matin. Semaines 3-4 : 25 min, intégrer des postures dynamiques. Une simple tenue confortable et un tapis suffisent.' },
    ],
    conclusion: '15 minutes par jour suffisent pour ressentir les bénéfices en 2-3 semaines.',
  },
  {
    id: 6, category: 'Nutrition', title: 'Les superaliments marocains : science et tradition',
    readTime: '6 min',
    intro: 'La cuisine marocaine est l\'une des plus riches nutritionnellement du bassin méditerranéen. Ses aliments traditionnels sont validés par la science moderne.',
    sections: [
      { title: 'La harira : la soupe la plus complète', content: 'Un bol de harira : lycopène des tomates, 12-15g de protéines des pois chiches, fer des lentilles, vitamines C et K de la coriandre. 400ml couvrent 30% des besoins en fer, 25% en protéines pour seulement 200-250 kcal.' },
      { title: 'La bissara : protéine végétale méconnue', content: '100g de fèves : 26g de protéines, 40g de glucides (IG 40), 5g de fibres. Recommandée pour les diabétiques, sportifs végétariens et personnes anémiques.' },
      { title: 'L\'huile d\'argan : unique au monde', content: '80% d\'acides gras insaturés, vitamine E, squalène. Une consommation régulière réduit le LDL de 12% et augmente le HDL de 16% en 3 mois selon des études cliniques.' },
      { title: 'Les épices : pharmacie dans votre cuisine', content: 'Curcuma : anti-inflammatoire comparable à l\'ibuprofène. Cannelle : réduit la glycémie de 18-29%. Gingembre : anti-nauséeux, améliore la digestion. Safran : effets antidépresseurs documentés.' },
      { title: 'L\'amlou : collation pré-entraînement idéale', content: 'Amandes + huile d\'argan + miel brut. Les glucides du miel donnent l\'énergie rapide, les protéines des amandes l\'énergie soutenue.' },
    ],
    conclusion: 'Votre marché local recèle tous les superaliments dont votre corps a besoin. La sagesse marocaine est validée par la science.',
  },
  {
    id: 7, category: 'Nutrition', title: 'Nutrition pendant le Ramadan : guide complet',
    readTime: '7 min',
    intro: 'Avec une stratégie adaptée, le Ramadan peut devenir une opportunité de maintenir voire améliorer sa condition physique.',
    sections: [
      { title: 'La physiologie du jeûne', content: 'Après 12-16h de jeûne, le corps utilise les graisses comme carburant, le taux d\'hormone de croissance augmente et la sensibilité à l\'insuline s\'améliore. Les sportifs maintiennent leurs performances avec une planification adéquate.' },
      { title: 'Le Suhoor stratégique', content: 'Priorité aux aliments à digestion lente : flocons d\'avoine, bissara, œufs, fromage frais. Ajoutez des graisses saines. Évitez : sucre raffiné et msemen sucrés qui causent une hypoglycémie en milieu de journée.' },
      { title: 'L\'Iftar intelligent', content: 'Commencez par 3 dattes + eau (restaure la glycémie sans la faire exploser). Attendez 15-20 min avant le repas principal. Harira idéale en entrée, puis protéines + glucides complexes + légumes.' },
      { title: 'Hydratation prioritaire', content: 'Objectif : 2,5 à 3 litres entre Iftar et Suhoor. 2 grands verres à l\'Iftar, régulièrement le soir, 1 grand verre au Suhoor. Évitez les thés et cafés en excès.' },
      { title: 'Sport et Ramadan', content: '60 min avant l\'Iftar (brûle les graisses), 2-3h après l\'Iftar (optimal), ou avant le Suhoor. Intensité modérée recommandée. Musculation légère tout à fait adaptée.' },
    ],
    conclusion: 'Le Ramadan n\'est pas un obstacle. Des millions de sportifs pratiquants maintiennent leur condition pendant ce mois.',
  },
  {
    id: 8, category: 'Nutrition', title: 'Macronutriments : calculer ses besoins',
    readTime: '6 min',
    intro: 'Comprendre et calculer ses macronutriments est la clé d\'une alimentation optimisée. Ce guide vous donne tous les outils pour calculer vos besoins avec précision.',
    sections: [
      { title: 'Calculer votre BMR', content: 'Formule Mifflin-St Jeor. Femmes : (10×poids) + (6.25×taille) - (5×âge) - 161. Hommes : (10×poids) + (6.25×taille) - (5×âge) + 5. Exemple : femme 65kg, 165cm, 25 ans → BMR = 1395 kcal.' },
      { title: 'Calculer votre TDEE', content: 'BMR × facteur activité. Sédentaire ×1.2, légèrement actif ×1.375, modérément actif ×1.55, très actif ×1.725. Résultat = vos calories de maintenance réelles.' },
      { title: 'Ajuster selon l\'objectif', content: 'Perte de poids : TDEE - 300 à 500 kcal. Prise de masse : TDEE + 200 à 400 kcal. Ne descendez jamais sous 1200 kcal (femmes) ou 1500 kcal (hommes).' },
      { title: 'Répartir les macros', content: 'Protéines : 1.6 à 2.2 g/kg (4 kcal/g). Lipides : 0.8-1.5 g/kg (9 kcal/g). Glucides : le reste (4 kcal/g). Exemple 1600 kcal, 60 kg : 120g protéines + 53g lipides + 160g glucides.' },
      { title: 'Sources marocaines', content: 'Protéines : sardines 20g/100g, poulet 30g, thon 26g, œufs 13g, bissara 8g. Glucides : couscous complet, lentilles, pois chiches. Lipides : huile d\'argan, huile d\'olive, amandes.' },
    ],
    conclusion: 'Commencez par calculer, suivez pendant 3-4 semaines, observez et ajustez. La nutrition est un processus itératif.',
  },
  {
    id: 9, category: 'Nutrition', title: 'Petit-déjeuner marocain healthy pour sportifs',
    readTime: '4 min',
    intro: 'Un petit-déjeuner bien construit est le fondement d\'une journée active. Voici comment le composer avec les produits locaux.',
    sections: [
      { title: 'Pourquoi il est crucial', content: 'Après 8-10h de jeûne nocturne, vos réserves de glycogène sont partiellement vidées. Les athlètes qui prennent un petit-déjeuner équilibré ont une force supérieure et des performances cognitives améliorées de 20-30%.' },
      { title: 'Les composantes optimales', content: 'Protéines (20-30g) : œufs, fromage frais, lben, sardines. Glucides complexes : pain complet, flocons d\'avoine. Graisses saines : huile d\'argan, amlou, olives. Fruits. Hydratation.' },
      { title: 'Recette 1 : le complet (15 min)', content: '2 œufs brouillés + 2 sardines + 2 tranches pain complet + olives + orange. Résultat : 550 kcal, 35g protéines, 40g glucides. Idéal 2h avant une séance.' },
      { title: 'Recette 2 : overnight oats (0 min matin)', content: '80g flocons + 200ml lben + amlou + banane + chia. Préparez la veille. 480 kcal, 18g protéines. Parfait pour les matins chargés.' },
      { title: 'Erreurs à éviter', content: 'Jus industriels (autant de sucre qu\'un soda). Céréales sucrées. Msemen seul sans protéines. Café seul sans apport énergétique.' },
    ],
    conclusion: '15 minutes le matin dans un petit-déjeuner de qualité : le retour sur investissement nutritionnel le plus élevé.',
  },
  {
    id: 10, category: 'Nutrition', title: 'Hydratation et performance : tout savoir',
    readTime: '4 min',
    intro: 'Une déshydratation de seulement 2% réduit les performances de 10 à 20%. L\'eau est le nutriment le plus négligé.',
    sections: [
      { title: 'Effets mesurables', content: '1% : légère fatigue. 2% : force réduite de 10-20%. 3% : crampes, maux de tête. 5% : performances réduites de 30%. La soif n\'apparaît qu\'à 1-2% de déshydratation.' },
      { title: 'Calculer ses besoins', content: '35 ml × poids (kg) + 500ml à 1L par heure d\'effort modéré. Exemple 75 kg + séance 1h : 3,4 L/jour minimum. Les aliments hydratants (pastèque, concombre) couvrent 20-30% des besoins.' },
      { title: 'Avant / pendant / après', content: 'Avant : 500ml 2-3h avant + 250ml 30 min avant. Pendant : 150-250ml toutes les 15-20 min. Après : chaque kilo perdu = 1 litre à compenser en 4 heures.' },
      { title: 'Boisson isotonique maison', content: '1L eau + 40g miel + 1g sel + jus d\'un demi-citron. Coût < 5 DH vs 30-50 DH industriel. Efficacité comparable selon les études.' },
    ],
    conclusion: 'Commencez par boire un grand verre d\'eau dès le réveil. Ce geste simple change tout.',
  },
  {
    id: 11, category: 'Santé', title: 'Diabète type 2 : le sport comme médicament',
    readTime: '6 min',
    intro: 'Le diabète touche 10,6% des adultes marocains. L\'exercice régulier est aussi efficace que certains médicaments antidiabétiques.',
    sections: [
      { title: 'Mécanismes', content: 'L\'exercice active les transporteurs GLUT4, captant le glucose sans insuline. Une séance de 30 min réduit la glycémie de 20-60 mg/dL. À long terme, augmente la sensibilité à l\'insuline pendant 24-72h.' },
      { title: 'Les preuves scientifiques', content: 'Une méta-analyse de 47 études conclut qu\'un programme de 12 semaines réduit l\'HbA1c de 0,67% — comparable à la metformine faible dose.' },
      { title: 'Programme optimal', content: '150 min/semaine de cardio modéré + 2-3 séances de musculation. Ne laissez pas passer plus de 2 jours consécutifs sans activité — la sensibilité à l\'insuline diminue après 48h.' },
      { title: 'Précautions', content: 'Mesurez la glycémie avant et après. Si < 5,5 mmol/L : mangez une collation avant. Si > 13,9 mmol/L : ne vous entraînez pas. Ayez toujours du sucre rapide sur vous.' },
      { title: 'Alimentation complémentaire', content: 'Index glycémique bas. Légumineuses (IG 30-40), légumes verts (IG<15), couscous complet vs blanc (IG 45 vs 65). Cannelle et vinaigre de cidre réduisent l\'IG des repas de 15-25%.' },
    ],
    conclusion: 'Le diabète de type 2 est contrôlable par les habitudes de vie. Parlez à votre médecin avant de démarrer un programme intensif.',
  },
  {
    id: 12, category: 'Santé', title: 'Hypertension : contrôler sa tension naturellement',
    readTime: '6 min',
    intro: 'L\'HTA touche 30% des adultes marocains. Le sport et l\'alimentation peuvent normaliser la tension de manière significative.',
    sections: [
      { title: 'Comprendre les chiffres', content: 'Normale : <120/80 mmHg. HTA stade 1 : 130-139/80-89. Stade 2 : ≥140/90. Mesurez le matin, après 5 min de repos, sans café récent.' },
      { title: 'L\'exercice antihypertenseur', content: 'Une méta-analyse de 391 essais montre que l\'exercice réduit la pression systolique de 4,9 à 8,0 mmHg — comparable aux médicaments. Protocole : 30 min × 5 jours/semaine à 50-70% FCmax.' },
      { title: 'Le régime DASH', content: 'Augmentez : fruits, légumes, produits laitiers faibles en gras, légumineuses, poisson gras. Réduisez : sel <5g/jour, alcool, charcuterie, plats industriels.' },
      { title: 'Aliments marocains antihypertenseurs', content: 'Ail : 1-2 gousses/jour réduisent la systolique de 4-8 mmHg. Grenade : inhibe l\'enzyme de conversion. Betterave : vasodilatateur via nitrates. Figues et dattes : riches en potassium.' },
      { title: 'Exercices à éviter', content: 'En cas d\'HTA sévère (>160/100 non contrôlée) : évitez haltérophilie lourde, HIIT intense, sprints. Préférez marche, vélo, natation, yoga.' },
    ],
    conclusion: 'Une réduction de 5 mmHg de la pression systolique diminue le risque d\'AVC de 14% et d\'infarctus de 9%.',
  },
  {
    id: 13, category: 'Santé', title: 'Obésité : commencer le sport sans se blesser',
    readTime: '5 min',
    intro: 'Démarrer en situation de surpoids nécessite une approche différente, progressive et bienveillante.',
    sections: [
      { title: 'Obstacles spécifiques', content: 'Charge articulaire accrue (le genou supporte 3× le poids à la course), retour veineux plus lent, thermorégulation moins efficace. Ce ne sont pas des excuses — ce sont des réalités qui guident le choix des exercices.' },
      { title: 'Phase 1 : La marche (semaines 1-4)', content: 'Objectif semaine 1-2 : 20 min/jour. Semaine 3-4 : 30-35 min, incluez des pentes douces. Impact minimal sur les articulations. Objectif progressif vers 8000-10000 pas/jour.' },
      { title: 'Phase 2 : Natation et vélo (semaines 5-12)', content: 'L\'eau supporte 85-90% du poids — éliminant la pression articulaire. 30 min de natation = 300-450 kcal. Commencez par 20 min et progressez de 5 min par semaine.' },
      { title: 'Phase 3 : Musculation adaptée', content: 'Préférez machines guidées, exercices assis ou couchés, mouvements lents. Évitez au début : squats profonds, fentes avec poids, exercices debout à impact.' },
      { title: 'Nutrition et perte de poids réaliste', content: 'Objectif : 0,5 à 1 kg/semaine. Déficit : 400-600 kcal/jour max. Priorité : protéines (1,2-1,5 g/kg) pour préserver la masse musculaire.' },
    ],
    conclusion: 'Votre corps commence à changer physiologiquement dès la première semaine. Célébrez chaque victoire.',
  },
  {
    id: 14, category: 'Bien-être', title: 'Sommeil et performance sportive : le lien scientifique',
    readTime: '5 min',
    intro: 'Le sommeil est l\'anabolisant le plus puissant, le plus sûr et le moins cher. Pourtant il reste le facteur le plus négligé.',
    sections: [
      { title: 'Ce qui se passe pendant le sommeil', content: 'Sommeil profond : l\'hypophyse sécrète 70% de l\'hormone de croissance quotidienne. Elle répare les fibres musculaires, synthétise des protéines et mobilise les graisses. Sommeil léger : consolidation des gestes techniques.' },
      { title: 'Les chiffres', content: 'Étude Stanford : étendre le sommeil de 6,5h à 10h améliore la vitesse de sprint de 5%, la précision de 9%. Les athlètes dormant moins de 7h ont un risque de blessure 1,7× supérieur.' },
      { title: 'Durée optimale', content: 'Adultes sédentaires : 7-8h. Sportifs réguliers : 8-9h. Athlètes de compétition : 9-10h. Pendant les surcharges : jusqu\'à 11h. La dette de sommeil du week-end ne compense pas la réparation musculaire.' },
      { title: 'Les ennemis du sommeil', content: 'Écrans : la lumière bleue supprime la mélatonine 2-3h. Caféine : demi-vie 5-6h (café de 16h perturbe à 22h). Alcool : fragmente le sommeil profond. Chambre idéale : 18-19°C, sombre, silencieuse.' },
      { title: 'Protocole', content: 'Heure de lever fixe 7j/7. Lumière naturelle dans les 30 premières minutes. Rituel déconnexion 1h avant. Collation : lben + banane (tryptophane → mélatonine naturelle).' },
    ],
    conclusion: 'Entre une heure de sport supplémentaire et une heure de sommeil : choisissez le sommeil. La récupération est là où la progression se construit.',
  },
  {
    id: 15, category: 'Bien-être', title: 'Sport et santé mentale : les preuves scientifiques',
    readTime: '5 min',
    intro: 'La science démontre de manière irréfutable que l\'exercice est l\'un des outils les plus puissants contre les troubles de santé mentale.',
    sections: [
      { title: 'La neurochimie de l\'exercice', content: 'L\'exercice déclenche : dopamine (plaisir, motivation), sérotonine (humeur), endorphines (euphorie post-effort), BDNF (fertilisant cérébral favorisant la neurogenèse dans l\'hippocampe).' },
      { title: 'Contre la dépression', content: 'Méta-analyse 2023 (14 170 participants) : l\'exercice est 1,5× plus efficace que les médicaments antidépresseurs et la psychothérapie pour réduire dépression et anxiété.' },
      { title: 'Types et effets spécifiques', content: 'Cardio aérobie : le plus documenté. Musculation : améliore l\'estime de soi. Yoga : réduit le cortisol. Sports collectifs : bénéfices de la connexion sociale.' },
      { title: 'Gestion du stress', content: '20 minutes de marche rapide réduisent l\'anxiété pendant 2-4 heures. L\'exercice régulier réduit la réponse de base du cortisol au stress quotidien.' },
      { title: 'En cas de santé mentale fragile', content: 'Commencez par 10 min de marche quotidienne, appuyez-vous sur des cours collectifs, choisissez une activité agréable, acceptez les jours difficiles sans culpabilité.' },
    ],
    conclusion: 'Le sport n\'est pas un substitut aux soins professionnels — mais un complément puissant. Si vous traversez une période difficile, bougez.',
  },
  {
    id: 16, category: 'Bien-être', title: 'Construire des habitudes sportives durables',
    readTime: '5 min',
    intro: '80% des résolutions sportives de janvier sont abandonnées avant février. Le problème n\'est pas la motivation — c\'est la psychologie des habitudes.',
    sections: [
      { title: 'La science des habitudes', content: 'Les habitudes fonctionnent en 3 temps : Signal → Routine → Récompense. La clé est de rendre la récompense immédiate, car les bénéfices santé sont trop lointains pour le cerveau limbique.' },
      { title: 'La règle des 2 minutes', content: 'Réduisez chaque habitude à sa plus petite version : non pas "courir 30 min" mais "mettre mes chaussures et sortir 2 min". Dans 80% des cas, les 2 minutes deviennent une séance complète.' },
      { title: 'L\'identité plutôt que les objectifs', content: 'Orienté résultats : "perdre 10 kg" — crée une tension. Orienté identité : "je suis quelqu\'un qui bouge tous les jours" — crée un mouvement naturel. Chaque séance est un vote pour cette identité.' },
      { title: 'Concevoir l\'environnement', content: 'Préparez le sac la veille. Abonnez-vous à une salle sur votre trajet. Inscrivez les séances dans l\'agenda. Trouvez un partenaire. La volonté est limitée — l\'environnement est illimité.' },
      { title: 'Gérer les rechutes', content: 'Règle d\'or : ne jamais rater deux fois consécutivement. Un arrêt d\'une semaine n\'est pas catastrophique. Analysez la rechute et ajustez le système.' },
    ],
    conclusion: 'Vous n\'avez pas besoin de motivation — vous avez besoin de systèmes. Dans 6 mois, vous vous demanderez comment vous viviez sans.',
  },
];

const CAT_COLORS = { Sport: '#2563eb', Nutrition: '#059669', Santé: '#dc2626', 'Bien-être': '#7c3aed' };

// ── Recherche intelligente via Claude API (backend Laravel)
async function smartSearch(query, token) {
  try {
    const res = await fetch('http://localhost:8000/api/articles/search', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Accept':        'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    return data.answer || '';
  } catch {
    return 'Erreur lors de la recherche. Vérifiez votre connexion.';
  }
}

export default function Articles() {
  const [filter,         setFilter]         = useState('Tous');
  const [selected,       setSelected]       = useState(null);
  const [search,         setSearch]         = useState('');
  const [searchQuery,    setSearchQuery]    = useState('');
  const [searchAnswer,   setSearchAnswer]   = useState('');
  const [searchLoading,  setSearchLoading]  = useState(false);
  const [searchDone,     setSearchDone]     = useState(false);

  const categories = ['Tous', 'Sport', 'Nutrition', 'Santé', 'Bien-être'];

  const filtered = ARTICLES.filter(a => {
    const matchCat    = filter === 'Tous' || a.category === filter;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleSmartSearch = async () => {
    if (!searchQuery.trim()) return;
    setSearchLoading(true);
    setSearchDone(false);
    setSearchAnswer('');
    const token = localStorage.getItem('token');
    const answer = await smartSearch(searchQuery, token);
    setSearchAnswer(answer);
    setSearchLoading(false);
    setSearchDone(true);
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <p style={s.breadcrumb}>Mon espace / Articles</p>
        <h1 style={s.title}>Articles & Conseils</h1>
        <p style={s.sub}>{ARTICLES.length} articles · Sport · Nutrition · Santé · Bien-être</p>
      </div>

      {/* Smart Search */}
      <div style={s.searchBox}>
        <p style={s.searchLabel}>Posez votre question santé & sport</p>
        <div style={s.searchRow}>
          <input
            style={s.searchInput}
            placeholder="Ex: Comment perdre du ventre ? Que manger avant le sport ?"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSmartSearch()}
          />
          <button style={{
            ...s.searchBtn,
            opacity: searchLoading || !searchQuery.trim() ? 0.5 : 1,
            cursor: searchLoading || !searchQuery.trim() ? 'not-allowed' : 'pointer',
          }} onClick={handleSmartSearch} disabled={searchLoading || !searchQuery.trim()}>
            {searchLoading ? 'Recherche...' : 'Rechercher'}
          </button>
        </div>

        {searchLoading && (
          <div style={s.searchLoading}>
            <div style={s.spinner} />
            <span style={s.searchLoadingText}>Analyse de votre question en cours…</span>
          </div>
        )}

        {searchDone && searchAnswer && (
          <div style={s.answerBox}>
            <div style={s.answerHeader}>
              <div style={s.answerDot} />
              <p style={s.answerTitle}>Réponse à : "{searchQuery}"</p>
              <button style={s.clearAnswer} onClick={() => { setSearchDone(false); setSearchQuery(''); setSearchAnswer(''); }}>
                Fermer
              </button>
            </div>
            <div style={s.answerContent}>
              {searchAnswer.split('\n').map((line, i) => {
                if (!line.trim()) return <br key={i} />;
                if (line.startsWith('## ')) return <h4 key={i} style={s.ansH4}>{line.replace('## ', '')}</h4>;
                if (line.startsWith('**') && line.endsWith('**')) return <p key={i} style={s.ansBold}>{line.replace(/\*\*/g, '')}</p>;
                const parts = line.split(/(\*\*[^*]+\*\*)/g);
                return (
                  <p key={i} style={s.ansP}>
                    {parts.map((p, j) => p.startsWith('**') && p.endsWith('**')
                      ? <strong key={j}>{p.replace(/\*\*/g, '')}</strong> : p)}
                  </p>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Filter articles */}
      <div style={s.filterSection}>
        <p style={s.filterLabel}>PARCOURIR LES ARTICLES</p>
        <div style={s.filterRow}>
          {categories.map(cat => (
            <button key={cat} style={{
              ...s.filterBtn,
              ...(filter === cat ? {
                background: cat === 'Tous' ? '#0f172a' : CAT_COLORS[cat],
                color: '#fff', borderColor: cat === 'Tous' ? '#0f172a' : CAT_COLORS[cat],
              } : {})
            }} onClick={() => setFilter(cat)}>
              {cat}
              <span style={{
                ...s.filterCount,
                background: filter === cat ? 'rgba(255,255,255,0.2)' : '#f1f5f9',
                color: filter === cat ? '#fff' : '#64748b',
              }}>
                {cat === 'Tous' ? ARTICLES.length : ARTICLES.filter(a => a.category === cat).length}
              </span>
            </button>
          ))}
          <div style={s.searchArticle}>
            <input style={s.searchArticleInput} placeholder="Filtrer par titre..."
              value={search} onChange={e => setSearch(e.target.value)} />
            {search && <button style={s.clearSearch} onClick={() => setSearch('')}>×</button>}
          </div>
        </div>
      </div>

      <div style={s.grid}>
        {filtered.map(article => (
          <ArticleCard key={article.id} article={article} onClick={() => setSelected(article)} />
        ))}
      </div>

      {selected && <ArticleModal article={selected} onClose={() => setSelected(null)} />}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function ArticleCard({ article, onClick }) {
  const [hov, setHov] = useState(false);
  const color = CAT_COLORS[article.category] || '#64748b';
  return (
    <div style={{
      ...s.card,
      borderColor: hov ? color : '#e2e8f0',
      boxShadow:   hov ? `0 12px 32px ${color}18` : '0 1px 3px rgba(0,0,0,0.04)',
      transform:   hov ? 'translateY(-3px)' : 'none',
    }} onClick={onClick}
       onMouseEnter={() => setHov(true)}
       onMouseLeave={() => setHov(false)}>
      <div style={{ ...s.cardTop, borderBottom: `2px solid ${color}22` }}>
        <span style={{ ...s.catPill, background: color + '12', color }}>
          {article.category}
        </span>
        <span style={s.cardTime}>{article.readTime}</span>
      </div>
      <div style={s.cardBody}>
        <h3 style={s.cardTitle}>{article.title}</h3>
        <p style={s.cardIntro}>{article.intro.slice(0, 100)}…</p>
        <div style={s.cardFooter}>
          <span style={s.cardSections}>{article.sections.length} sections</span>
          <span style={{ ...s.cardRead, color }}>Lire l'article →</span>
        </div>
      </div>
    </div>
  );
}

function ArticleModal({ article, onClose }) {
  const color = CAT_COLORS[article.category] || '#64748b';
  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>
        <div style={{ ...s.mBar, borderBottom: `3px solid ${color}` }}>
          <div>
            <span style={{ ...s.mCat, color }}>{article.category} · {article.readTime}</span>
            <h2 style={s.mTitle}>{article.title}</h2>
          </div>
          <button style={s.mClose} onClick={onClose}>✕</button>
        </div>

        <div style={s.mBody}>
          <div style={{ ...s.mIntro, borderLeftColor: color }}>
            <p style={s.mIntroText}>{article.intro}</p>
          </div>

          {article.sections.map((sec, i) => (
            <div key={i} style={s.mSection}>
              <div style={{ ...s.mNum, background: color + '12', color }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={s.mSecContent}>
                <h3 style={{ ...s.mSecH3, color }}>{sec.title}</h3>
                <p style={s.mSecText}>{sec.content}</p>
              </div>
            </div>
          ))}

          <div style={{ ...s.mConclusion, background: color + '08', border: `1px solid ${color}25` }}>
            <p style={{ ...s.mConcLabel, color }}>À retenir</p>
            <p style={s.mConcText}>{article.conclusion}</p>
          </div>

          <p style={s.mMeta}>BodyFlow · Contenu expert validé</p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { background: '#f8fafc', minHeight: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif", color: '#1e293b' },
  header:    { marginBottom: '24px' },
  breadcrumb:{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px' },
  title:     { fontSize: '28px', fontWeight: '800', color: '#0f172a', margin: '0 0 4px', letterSpacing: '-0.5px' },
  sub:       { fontSize: '13px', color: '#94a3b8', margin: 0 },

  // Smart search
  searchBox:   { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', marginBottom: '28px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
  searchLabel: { fontSize: '13px', fontWeight: '700', color: '#0f172a', margin: '0 0 12px' },
  searchRow:   { display: 'flex', gap: '10px' },
  searchInput: { flex: 1, padding: '12px 16px', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: '10px', fontSize: '14px', color: '#0f172a', outline: 'none' },
  searchBtn:   { padding: '12px 28px', background: '#0f172a', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '13px', fontWeight: '700', transition: 'opacity 0.2s' },
  searchLoading: { display: 'flex', alignItems: 'center', gap: '10px', marginTop: '14px', padding: '10px 0' },
  spinner:       { width: '18px', height: '18px', border: '2px solid #e2e8f0', borderTop: '2px solid #0f172a', borderRadius: '50%', animation: 'spin 0.7s linear infinite', flexShrink: 0 },
  searchLoadingText: { fontSize: '13px', color: '#94a3b8' },

  answerBox:    { marginTop: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' },
  answerHeader: { display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', background: '#fff', borderBottom: '1px solid #f1f5f9' },
  answerDot:    { width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 },
  answerTitle:  { flex: 1, fontSize: '12px', fontWeight: '700', color: '#64748b', margin: 0 },
  clearAnswer:  { background: 'none', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '3px 10px', fontSize: '11px', color: '#94a3b8', cursor: 'pointer' },
  answerContent:{ padding: '16px 20px', maxHeight: '360px', overflowY: 'auto' },
  ansH4:   { fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: '16px 0 8px' },
  ansP:    { fontSize: '13px', color: '#374151', lineHeight: 1.8, margin: '0 0 8px' },
  ansBold: { fontSize: '13px', color: '#0f172a', fontWeight: '700', lineHeight: 1.8, margin: '0 0 8px' },

  // Filter
  filterSection: { marginBottom: '24px' },
  filterLabel:   { fontSize: '10px', fontWeight: '700', letterSpacing: '2px', color: '#94a3b8', margin: '0 0 12px' },
  filterRow:     { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' },
  filterBtn:     { display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 18px', borderRadius: '20px', border: '1.5px solid #e2e8f0', background: '#fff', color: '#64748b', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s' },
  filterCount:   { fontSize: '10px', fontWeight: '700', padding: '2px 6px', borderRadius: '10px', transition: 'all 0.15s' },
  searchArticle: { position: 'relative', marginLeft: 'auto' },
  searchArticleInput: { padding: '8px 32px 8px 14px', background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '20px', fontSize: '12px', color: '#0f172a', outline: 'none', width: '200px' },
  clearSearch:   { position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: '16px', color: '#94a3b8', cursor: 'pointer' },

  // Cards
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' },
  card: { background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s' },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px 12px' },
  catPill: { fontSize: '10px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  cardTime: { fontSize: '11px', color: '#94a3b8' },
  cardBody: { padding: '0 18px 18px' },
  cardTitle: { fontSize: '14px', fontWeight: '800', color: '#0f172a', margin: '0 0 8px', lineHeight: 1.45 },
  cardIntro: { fontSize: '12px', color: '#64748b', lineHeight: 1.7, margin: '0 0 14px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardSections: { fontSize: '10px', color: '#94a3b8' },
  cardRead: { fontSize: '12px', fontWeight: '700' },

  // Modal — GRAND
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10,18,35,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px' },
  modal:   { background: '#fff', borderRadius: '20px', width: '100%', maxWidth: '960px', maxHeight: '95vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 40px 100px rgba(0,0,0,0.35)' },

  mBar:   { padding: '28px 40px 24px', flexShrink: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  mCat:   { fontSize: '11px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' },
  mTitle: { fontSize: '26px', fontWeight: '900', color: '#0f172a', margin: 0, lineHeight: 1.3, maxWidth: '800px' },
  mClose: { background: '#f1f5f9', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', fontSize: '15px', color: '#64748b', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' },

  mBody:  { overflowY: 'auto', flex: 1, padding: '0 40px 40px' },

  mIntro:     { borderLeft: '4px solid', paddingLeft: '20px', marginBottom: '36px' },
  mIntroText: { fontSize: '16px', color: '#374151', lineHeight: 2, margin: 0, fontStyle: 'italic' },

  mSection:    { display: 'flex', gap: '20px', marginBottom: '32px', alignItems: 'flex-start' },
  mNum:        { fontSize: '12px', fontWeight: '900', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  mSecContent: { flex: 1 },
  mSecH3:      { fontSize: '17px', fontWeight: '800', margin: '0 0 12px', lineHeight: 1.3 },
  mSecText:    { fontSize: '14px', color: '#374151', lineHeight: 1.95, margin: 0 },

  mConclusion: { borderRadius: '14px', padding: '22px 26px', margin: '32px 0 20px' },
  mConcLabel:  { fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 10px' },
  mConcText:   { fontSize: '15px', color: '#374151', lineHeight: 1.9, margin: 0, fontWeight: '500' },

  mMeta: { fontSize: '11px', color: '#cbd5e1', textAlign: 'center', margin: '8px 0 0' },
};