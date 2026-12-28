// ===== Comprehensive i18n Engine — Professional English, French & Spanish Editions =====
// Translates ALL UI screens, categories, sub-categories, plan cards, PayPal/Stripe checkout,
// flip-card headers/sections, modals, placeholders, dynamic counters, and ALL 28 guide intros.
// Uses emoji-preserving lookup + smart phrase/pattern rules + MutationObserver for dynamic UI.

const UI_LANGS = [
  { code: 'en', label: 'English', short: 'EN', flag: '🇺🇸', speech: 'en-US' },
  { code: 'fr', label: 'Français', short: 'FR', flag: '🇫🇷', speech: 'fr-FR' },
  { code: 'es', label: 'Español', short: 'ES', flag: '🇪🇸', speech: 'es-ES' },
];

const I18N_FR = {
  // Branding, Hero & Licensing
  'Little Learners · Plans & Access': 'Little Learners · Formules et accès',
  'Little Learners · Academy & Licensing': 'Little Learners · Académie et licences',
  'Little Learners · Learner Profiles': 'Little Learners · Profils des élèves',
  'Little Learners Academy': 'Académie Little Learners',
  'Curated Lessons & Exercises': 'Leçons et exercices sélectionnés',
  'Core K–12 Mastery': 'Maîtrise scolaire complète',
  'Interactive Atlas & Planets': 'Atlas et planètes interactifs',
  'Multilingual & Offline-Ready': 'Multilingue et hors ligne',
  '(incl. the 18,000-item Language Mastery Studio).': '(dont le Studio de Langues de 18 000 éléments).',
  '“Little Learners” Academy · Powered by Google Antigravity · Parents & Educators: open': 'Académie « Little Learners » · Propulsé par Google Antigravity · Parents et éducateurs : ouvrez',
  '(18+) for coaching, schedules & analytics.': '(18+) pour le coaching, le planning et le suivi.',
  'Powered by Google Antigravity': 'Propulsé par Google Antigravity',
  '“Little Learners” · Powered by Google Antigravity · Offline-Ready Learning Suite': '« Little Learners » · Propulsé par Google Antigravity · Suite éducative hors ligne',
  '“Little Learners” Powered by Google Antigravity · Grown-ups: tap': '« Little Learners » Propulsé par Google Antigravity · Adultes : touchez',
  '(18+) for coaching & tracking.': '(18+) pour le coaching et le suivi.',
  'Default mode is': 'Le mode par défaut est',
  '20 lessons': '20 leçons',
  '20 exercises/quizzes': '20 exercices/quiz',
  '). Choose a Subscription or One-Time Plan, or enter your Activation Key below to unlock all': '). Choisissez un abonnement ou un achat unique, ou saisissez votre clé d’activation ci-dessous pour débloquer les',
  '61,200 lessons & exercises': '61 200 leçons et exercices',
  '(incl. the 18,000-item Language Mastery Studio)!': '(dont le Studio de Langues de 18 000 éléments) !',
  'Free Trial': 'Essai gratuit',
  'Monthly Single': 'Mensuel Individuel',
  'Annual Family': 'Annuel Famille',
  'One-Time Single': 'Achat unique Individuel',
  'One-Time Family': 'Achat unique Famille',
  'One-Time Classroom': 'Achat unique Classe',
  'DEFAULT': 'PAR DÉFAUT',
  'BEST VALUE': 'MEILLEURE OFFRE',
  'POPULAR': 'POPULAIRE',
  'SCHOOLS': 'ÉCOLES',
  'Default access': 'Accès par défaut',
  'per month': 'par mois',
  'per year': 'par an',
  'one-time': 'paiement unique',
  'subscription': 'abonnement',
  '1 device': '1 appareil',
  'Up to 5 devices': 'Jusqu’à 5 appareils',
  'Up to 100 devices': 'Jusqu’à 100 appareils',
  'Max 20 lessons unlocked': '20 leçons maximum débloquées',
  'Max 20 exercises & quizzes': '20 exercices et quiz maximum',
  '20 Age 18+ Guides & voices': '20 guides (18+) et voix',
  'Preview all 6 subjects': 'Aperçu des 6 matières',
  'Full 43,200 lessons & quizzes': '43 200 leçons et quiz complets',
  'Math, Science, Reading, Languages, Geo & History': 'Maths, Sciences, Lecture, Langues, Géo et Histoire',
  'Age 12+ Algebra & Parent Portal': 'Algèbre 12+ et Espace Parents',
  'Cancel anytime': 'Annulable à tout moment',
  '5 activation slots for family': '5 emplacements d’activation famille',
  'Saves 40% vs monthly billing': 'Économisez 40 % vs mensuel',
  'All future updates included': 'Toutes les mises à jour incluses',
  'Pay once — own forever': 'Payez une fois, gardez à vie',
  'No recurring subscription': 'Aucun abonnement récurrent',
  'Full 43,200-item library unlocked': 'Bibliothèque complète de 43 200 éléments',
  'Offline Windows / Mobile support': 'Hors ligne Windows / Mobile',
  '5 device activation slots': '5 emplacements d’activation',
  'Great for siblings & tablets': 'Idéal pour fratries et tablettes',
  '100 device activation slots': '100 emplacements d’activation',
  'Built for schools & districts': 'Conçu pour écoles et classes',
  'All grades 1–6 + Age 12+ Math': 'Niveaux 1–6 + Maths 12+',
  'Select Subscription': 'Choisir l’abonnement',
  'Select One-Time Plan': 'Choisir le paiement unique',
  'Continue to Learner Profiles →': 'Continuer vers les profils →',
  'Preview 20 Age 18+ Guides': 'Découvrir les 20 guides (18+)',
  'Subscription & One-Time Payment Plans': 'Abonnements et paiements uniques',
  'Activate Full Access with a License Key': 'Activer l’accès complet avec une clé',
  'Supports': 'Prend en charge',
  'codes (no spaces)': 'codes (sans espaces)',
  'Computer-ID signed keys (': 'clés signées liées à l’ID (',
  ') from the private Admin Key Generator.': ') issues du générateur privé.',
  'Activate': 'Activer',
  'Copy Computer ID': 'Copier l’ID d’ordinateur',
  'This Computer ID:': 'ID de cet ordinateur :',
  'Pay with PayPal': 'Payer avec PayPal',
  'Verified PayPal Checkout / Subscription': 'Paiement / abonnement PayPal vérifié',
  'Card / Apple Pay / Google Pay': 'Carte / Apple Pay / Google Pay',
  'Powered by Stripe Checkout (PCI-DSS)': 'Sécurisé par Stripe Checkout (PCI-DSS)',
  'App Store / Google Play': 'App Store / Google Play',
  'Use native store IAP on signed mobile releases': 'Achats intégrés natifs sur versions mobiles signées',
  'Zero card data stored in this app': 'Aucune donnée bancaire stockée dans l’app',
  'HTTPS verified payment hosts only': 'Domaines de paiement HTTPS vérifiés uniquement',
  'Unlocks instantly with license key': 'Déverrouillage immédiat par clé de licence',
  'Copy Order Info + Computer ID': 'Copier la commande + ID',
  'Email Receipt for Key': 'Envoyer le reçu pour obtenir la clé',
  'Configure Merchant Links': 'Configurer les liens marchands',
  'Hide Merchant Setup': 'Masquer la configuration',
  'Enter Activation Key ↓': 'Saisir la clé d’activation ↓',
  'Live Checkout Ready': 'Paiement en ligne prêt',
  'Merchant Setup Mode': 'Mode configuration marchand',
  'Deactivate License': 'Désactiver la licence',
  'Full Access Active': 'Accès complet actif',
  'Unlock Full Access ›': 'Débloquer l’accès complet ›',
  'Unlock Full Access →': 'Débloquer l’accès complet →',
  'Manage ›': 'Gérer ›',
  'Order Ref:': 'Réf. commande :',
  'Computer ID:': 'ID ordinateur :',
  'Billing:': 'Facturation :',
  'Free Trial:': 'Essai gratuit :',

  // Profiles, Home & Common UI
  'Who is learning today?': 'Qui apprend aujourd’hui ?',
  'Add Learner': 'Ajouter un élève',
  'Parent Portal': 'Espace Parents',
  '18+ Full Access': 'Accès complet 18+',
  '18+ Coaching & Tracker': 'Coaching et suivi 18+',
  'Plans & License': 'Formules et licence',
  'Upgrade / Enter Key': 'Mettre à niveau / Clé',
  'What do you want to learn?': 'Que souhaites-tu apprendre ?',
  'lessons & quizzes across all 6 subjects!': 'leçons et quiz dans les 6 matières !',
  '3,600 lessons + 3,600 quizzes': '3 600 leçons + 3 600 quiz',
  'Math': 'Mathématiques',
  'Science': 'Sciences',
  'Reading': 'Lecture',
  'Languages': 'Langues',
  'Geography': 'Géographie',
  'History': 'Histoire',
  'My Stickers': 'Mes autocollants',
  'Difficulty:': 'Difficulté :',
  'Easy': 'Facile',
  'Medium': 'Intermédiaire',
  'Difficult': 'Difficile',
  'All Grades (1–6)': 'Tous niveaux (1–6)',
  'Grades 1–2': 'Niveaux 1–2',
  'Grades 3–6': 'Niveaux 3–6',
  'Grades 3–6+': 'Niveaux 3–6+',
  'Grades 1–6': 'Niveaux 1–6',
  'Age 12+ (Algebra & Analysis)': '12+ ans (Algèbre et analyse)',
  'Why learn this?': 'Pourquoi apprendre ceci ?',
  'Real-life examples & easy explanations for every concept →': 'Exemples concrets et explications simples pour chaque notion →',
  '1,200 Lessons & 1,200 Quizzes per Level': '1 200 leçons et 1 200 quiz par niveau',
  'Next': 'Suivant',
  'Next →': 'Suivant →',
  '← Prev': '← Précédent',
  'Try Again': 'Réessayer',
  'Back': 'Retour',
  'Home': 'Accueil',
  'Listen': 'Écouter',
  'Listen (Normal)': 'Écouter (normal)',
  'Listen (Slow)': 'Écouter (lent)',
  'Slow': 'Lent',
  'Check': 'Vérifier',
  'Read': 'Lire',
  'Flip Back': 'Retourner',
  'Click to flip for full classroom lesson & examples →': 'Cliquez pour retourner et voir le cours complet et les exemples →',
  'Detailed Explanation': 'Explication détaillée',
  'Why It Matters (Real-World Benefit)': 'Pourquoi c’est important (utilité concrète)',
  'Concrete Examples': 'Exemples concrets',
  'Watch Out / Common Mistake': 'Attention / Erreur fréquente',
  'Classroom & Family Discussion Prompt': 'Question de discussion (classe et famille)',
  'Property': 'Propriété',
  'Value': 'Valeur',
  'Classification': 'Classification',
  'Distance from Sun': 'Distance au Soleil',
  'Diameter / Tilt': 'Diamètre / Inclinaison',
  'Moons': 'Lunes',
  'Orbital Period': 'Période orbitale',
  'Region': 'Région',
  'Capital City': 'Capitale',
  'Economic Hub': 'Pôle économique',
  'Famous Landmark': 'Monument célèbre',
  'Location': 'Lieu',
  'Period / Type': 'Période / Type',
  'Significance': 'Importance',
  'Tense / Mood': 'Temps / Mode',
  'Usage': 'Emploi',
  'Present': 'Présent',
  'Past': 'Passé',
  'Future': 'Futur',
  'Conditional': 'Conditionnel',
  'Subjunctive / Imperative': 'Subjonctif / Impératif',

  // Math Hub & Tools
  'Interactive Tools & Lessons': 'Outils interactifs et leçons',
  '×100 & ÷300 Tables': 'Tables ×100 et ÷300',
  'Range tabs + Division!': 'Plages + Division !',
  'Odd & Even Lesson': 'Leçon Pair et Impair',
  'Buddy pairing lab': 'Atelier des paires',
  'Prime Numbers Lesson': 'Leçon Nombres premiers',
  'Factor rectangles': 'Rectangles de facteurs',
  '210 Exercises': '210 exercices',
  'Number Bonds': 'Liens numériques',
  'Visual Adding': 'Addition visuelle',
  'Ten-frames & blocks': 'Grilles de 10 et blocs',
  'Visual Subtract': 'Soustraction visuelle',
  '1 through 100': 'De 1 à 100',
  'Visual Multiply': 'Multiplication visuelle',
  '1 through 10': 'De 1 à 10',
  'Visual Divide': 'Division visuelle',
  'Share by 1–10': 'Partager par 1–10',
  'Odd & Even': 'Pair et impair',
  'Buddy pairing': 'Groupement par paires',
  'Prime Numbers': 'Nombres premiers',
  'Tens & Ones': 'Dizaines et unités',
  'Base-10 blocks': 'Blocs base 10',
  'Counting': 'Compter',
  '1 to 20': 'De 1 à 20',
  'Word Problems': 'Problèmes écrits',
  'Bigger or Smaller': 'Plus grand ou plus petit',
  'Number Patterns': 'Suites numériques',
  'Skip counting': 'Compter par bonds',
  'Shapes': 'Formes géométriques',
  'Names & sides': 'Noms et côtés',
  'Telling Time': 'Lire l’heure',
  'Analog clocks': 'Horloges à aiguilles',
  'Fractions': 'Fractions',
  'Decimals': 'Nombres décimaux',
  'Area & Perimeter': 'Aire et périmètre',
  'Percentages': 'Pourcentages',
  'Multi-Digit × & ÷': '× et ÷ multi-chiffres',
  'Order of Operations': 'Ordre des opérations',
  'Angles': 'Angles',
  'Pre-Algebra (x)': 'Pré-algèbre (x)',

  // Science, Reading, Geography, History
  '6 Scientific Disciplines (200 Lessons & Quizzes Each!)': '6 disciplines scientifiques (200 leçons et quiz chacune !)',
  '200 lessons': '200 leçons',
  'Biology': 'Biologie',
  'Chemistry': 'Chimie',
  'Physics': 'Physique',
  'Astronomy': 'Astronomie',
  'Earth Science': 'Sciences de la Terre',
  'Robotics': 'Robotique',
  'Phonics': 'Phonétique',
  'Sight Words': 'Mots fréquents',
  'Rhyming': 'Rimes',
  'Spelling': 'Orthographe',
  'Short Stories': 'Histoires courtes',
  'Vocabulary': 'Vocabulaire',
  'Grammar': 'Grammaire',
  'Geography Explorer': 'Explorateur de Géographie',
  'Explore Geography Topics': 'Explorer les thèmes de Géographie',
  'The Universe': 'L’Univers',
  'Solar System': 'Système solaire',
  'Planet Earth': 'Planète Terre',
  'Countries & Capitals': 'Pays et capitales',
  'Economic Cities': 'Villes économiques',
  'World History & Heritage': 'Histoire mondiale et patrimoine',
  'Explore History Topics': 'Explorer les thèmes d’Histoire',
  'History of Humanity': 'Histoire de l’humanité',
  'Nations & Civilizations': 'Nations et civilisations',
  'Culture & Traditions': 'Culture et traditions',
  'Diversity & Perspectives': 'Diversité et perspectives',
  'Population & Cities': 'Population et villes',
  'World Heritage': 'Patrimoine mondial',
  'Quiz This Topic': 'Tester ce sujet',
  'World Population Growth Timeline': 'Chronologie de la population mondiale',
  'Major Megacities Around the Globe': 'Grandes mégapoles du monde',
  'Africa': 'Afrique',
  'Americas': 'Amériques',
  'Asia': 'Asie',
  'Europe': 'Europe',
  'Oceania': 'Océanie',
  'All': 'Tout',

  // Guides, Voices & Language Studio
  'Choose Your Guide (20 Age 18+ Mentors)': 'Choisissez votre guide (20 mentors 18+)',
  'All Guides (20)': 'Tous les guides (20)',
  'Female (10)': 'Femmes (10)',
  'Male (10)': 'Hommes (10)',
  'Switch to SVG': 'Passer en SVG',
  'Switch to Photos': 'Passer en photos',
  'Language Mastery Studio': 'Studio de Maîtrise des Langues',
  'Weekly Practice Matrix (Suggested Split)': 'Matrice d’entraînement hebdomadaire',
  'Skill Area': 'Compétence',
  'Split': 'Répartition',
  'Core Exercise': 'Exercice principal',
  'Action': 'Action',
  'Open →': 'Ouvrir →',
  'Which language?': 'Quelle langue ?',
  'Pick a word group!': 'Choisis une catégorie de mots !',
  'Learn Words': 'Apprendre les mots',
  'Play Quiz': 'Lancer le quiz',
  'Dictation & Listening': 'Dictée et écoute',
  'Conjugation & Tenses': 'Conjugaison et temps',
  'Speaking': 'Expression orale',
  'Writing': 'Expression écrite',
  'Reasoning': 'Raisonnement',
  'Check Dictation': 'Vérifier la dictée',
  'Next Drill': 'Exercice suivant',
  'Next Verb': 'Verbe suivant',
  'Hear Answer': 'Écouter la réponse',
  'Shadow (Normal)': 'Répéter (normal)',
  'Shadow (Slow)': 'Répéter (lent)',
  'Random Prompt': 'Sujet aléatoire',
  'Start Monologue': 'Démarrer le monologue',
  'Pause Timer': 'Pause',
  'Record Self': 'S’enregistrer',
  'Stop Recording': 'Arrêter l’enregistrement',
  'New Writing Prompt': 'Nouveau sujet écrit',
  'Draft written': 'Brouillon rédigé',
  'Verb conjugations & tenses checked': 'Conjugaisons et temps vérifiés',
  'Spelling & accents checked': 'Orthographe et accents vérifiés',
  'Word choice & connectors refined': 'Vocabulaire et connecteurs améliorés',
};

const I18N_ES = {
  // Branding, Hero & Licensing
  'Little Learners · Plans & Access': 'Little Learners · Planes y acceso',
  'Little Learners · Academy & Licensing': 'Little Learners · Academia y licencias',
  'Little Learners · Learner Profiles': 'Little Learners · Perfiles de estudiantes',
  'Little Learners Academy': 'Academia Little Learners',
  'Curated Lessons & Exercises': 'Lecciones y ejercicios seleccionados',
  'Core K–12 Mastery': 'Dominio escolar integral',
  'Interactive Atlas & Planets': 'Atlas y planetas interactivos',
  'Multilingual & Offline-Ready': 'Multilingüe y sin conexión',
  '(incl. the 18,000-item Language Mastery Studio).': '(incluye el Estudio de Idiomas de 18,000 elementos).',
  '“Little Learners” Academy · Powered by Google Antigravity · Parents & Educators: open': 'Academia «Little Learners» · Impulsado por Google Antigravity · Padres y educadores: abran',
  '(18+) for coaching, schedules & analytics.': '(18+) para guía, agenda y análisis.',
  'Powered by Google Antigravity': 'Impulsado por Google Antigravity',
  '“Little Learners” · Powered by Google Antigravity · Offline-Ready Learning Suite': '«Little Learners» · Impulsado por Google Antigravity · Suite educativa sin conexión',
  '“Little Learners” Powered by Google Antigravity · Grown-ups: tap': '«Little Learners» Impulsado por Google Antigravity · Adultos: toquen',
  '(18+) for coaching & tracking.': '(18+) para guía y seguimiento.',
  'Default mode is': 'El modo predeterminado es',
  '20 lessons': '20 lecciones',
  '20 exercises/quizzes': '20 ejercicios/cuestionarios',
  '). Choose a Subscription or One-Time Plan, or enter your Activation Key below to unlock all': '). Elige una suscripción o pago único, o ingresa tu clave de activación abajo para desbloquear las',
  '61,200 lessons & exercises': '61,200 lecciones y ejercicios',
  '(incl. the 18,000-item Language Mastery Studio)!': '(¡incluye el Estudio de Idiomas de 18,000 elementos)!',
  'Free Trial': 'Prueba gratuita',
  'Monthly Single': 'Mensual Individual',
  'Annual Family': 'Anual Familiar',
  'One-Time Single': 'Pago único Individual',
  'One-Time Family': 'Pago único Familiar',
  'One-Time Classroom': 'Pago único Aula',
  'DEFAULT': 'PREDETERMINADO',
  'BEST VALUE': 'MEJOR OPCIÓN',
  'POPULAR': 'POPULAR',
  'SCHOOLS': 'ESCUELAS',
  'Default access': 'Acceso predeterminado',
  'per month': 'al mes',
  'per year': 'al año',
  'one-time': 'pago único',
  'subscription': 'suscripción',
  '1 device': '1 dispositivo',
  'Up to 5 devices': 'Hasta 5 dispositivos',
  'Up to 100 devices': 'Hasta 100 dispositivos',
  'Max 20 lessons unlocked': 'Máximo 20 lecciones desbloqueadas',
  'Max 20 exercises & quizzes': 'Máximo 20 ejercicios y cuestionarios',
  '20 Age 18+ Guides & voices': '20 guías (18+) y voces',
  'Preview all 6 subjects': 'Vista previa de las 6 materias',
  'Full 43,200 lessons & quizzes': '43,200 lecciones y cuestionarios completos',
  'Math, Science, Reading, Languages, Geo & History': 'Matemáticas, Ciencias, Lectura, Idiomas, Geo e Historia',
  'Age 12+ Algebra & Parent Portal': 'Álgebra 12+ y Portal de Padres',
  'Cancel anytime': 'Cancela cuando quieras',
  '5 activation slots for family': '5 espacios de activación familiar',
  'Saves 40% vs monthly billing': 'Ahorra 40% vs pago mensual',
  'All future updates included': 'Todas las actualizaciones futuras incluidas',
  'Pay once — own forever': 'Paga una vez, úsalo para siempre',
  'No recurring subscription': 'Sin suscripción recurrente',
  'Full 43,200-item library unlocked': 'Biblioteca completa de 43,200 elementos',
  'Offline Windows / Mobile support': 'Sin conexión en Windows y móviles',
  '5 device activation slots': '5 espacios de activación',
  'Great for siblings & tablets': 'Ideal para hermanos y tabletas',
  '100 device activation slots': '100 espacios de activación',
  'Built for schools & districts': 'Diseñado para escuelas y distritos',
  'All grades 1–6 + Age 12+ Math': 'Grados 1–6 + Matemáticas 12+',
  'Select Subscription': 'Elegir suscripción',
  'Select One-Time Plan': 'Elegir pago único',
  'Continue to Learner Profiles →': 'Continuar a los perfiles →',
  'Preview 20 Age 18+ Guides': 'Ver los 20 guías (18+)',
  'Subscription & One-Time Payment Plans': 'Planes de suscripción y pago único',
  'Activate Full Access with a License Key': 'Activar acceso completo con clave',
  'Supports': 'Admite',
  'codes (no spaces)': 'códigos (sin espacios)',
  'Computer-ID signed keys (': 'claves firmadas por ID del equipo (',
  ') from the private Admin Key Generator.': ') del generador privado.',
  'Activate': 'Activar',
  'Copy Computer ID': 'Copiar ID del equipo',
  'This Computer ID:': 'ID de este equipo:',
  'Pay with PayPal': 'Pagar con PayPal',
  'Verified PayPal Checkout / Subscription': 'Pago / suscripción verificada de PayPal',
  'Card / Apple Pay / Google Pay': 'Tarjeta / Apple Pay / Google Pay',
  'Powered by Stripe Checkout (PCI-DSS)': 'Protegido por Stripe Checkout (PCI-DSS)',
  'App Store / Google Play': 'App Store / Google Play',
  'Use native store IAP on signed mobile releases': 'Compras nativas dentro de la app en tiendas móviles',
  'Zero card data stored in this app': 'No se guardan datos bancarios en la app',
  'HTTPS verified payment hosts only': 'Solo dominios de pago HTTPS verificados',
  'Unlocks instantly with license key': 'Se desbloquea al instante con clave',
  'Copy Order Info + Computer ID': 'Copiar pedido + ID del equipo',
  'Email Receipt for Key': 'Enviar comprobante por correo',
  'Configure Merchant Links': 'Configurar enlaces comerciales',
  'Hide Merchant Setup': 'Ocultar configuración',
  'Enter Activation Key ↓': 'Ingresar clave de activación ↓',
  'Live Checkout Ready': 'Pago en línea listo',
  'Merchant Setup Mode': 'Modo de configuración comercial',
  'Deactivate License': 'Desactivar licencia',
  'Full Access Active': 'Acceso completo activo',
  'Unlock Full Access ›': 'Desbloquear acceso completo ›',
  'Unlock Full Access →': 'Desbloquear acceso completo →',
  'Manage ›': 'Administrar ›',
  'Order Ref:': 'Ref. pedido:',
  'Computer ID:': 'ID equipo:',
  'Billing:': 'Facturación:',
  'Free Trial:': 'Prueba gratuita:',

  // Profiles, Home & Common UI
  'Who is learning today?': '¿Quién aprende hoy?',
  'Add Learner': 'Agregar estudiante',
  'Parent Portal': 'Portal de Padres',
  '18+ Full Access': 'Acceso completo 18+',
  '18+ Coaching & Tracker': 'Guía y seguimiento 18+',
  'Plans & License': 'Planes y licencia',
  'Upgrade / Enter Key': 'Mejorar / Ingresar clave',
  'What do you want to learn?': '¿Qué quieres aprender hoy?',
  'lessons & quizzes across all 6 subjects!': 'lecciones y cuestionarios en las 6 materias!',
  '3,600 lessons + 3,600 quizzes': '3,600 lecciones + 3,600 cuestionarios',
  'Math': 'Matemáticas',
  'Science': 'Ciencias',
  'Reading': 'Lectura',
  'Languages': 'Idiomas',
  'Geography': 'Geografía',
  'History': 'Historia',
  'My Stickers': 'Mis calcomanías',
  'Difficulty:': 'Dificultad:',
  'Easy': 'Fácil',
  'Medium': 'Medio',
  'Difficult': 'Difícil',
  'All Grades (1–6)': 'Todos los grados (1–6)',
  'Grades 1–2': 'Grados 1–2',
  'Grades 3–6': 'Grados 3–6',
  'Grades 3–6+': 'Grados 3–6+',
  'Grades 1–6': 'Grados 1–6',
  'Age 12+ (Algebra & Analysis)': '12+ años (Álgebra y análisis)',
  'Why learn this?': '¿Por qué aprender esto?',
  'Real-life examples & easy explanations for every concept →': 'Ejemplos de la vida real y explicaciones claras para cada tema →',
  '1,200 Lessons & 1,200 Quizzes per Level': '1,200 lecciones y 1,200 cuestionarios por nivel',
  'Next': 'Siguiente',
  'Next →': 'Siguiente →',
  '← Prev': '← Anterior',
  'Try Again': 'Intentar de nuevo',
  'Back': 'Atrás',
  'Home': 'Inicio',
  'Listen': 'Escuchar',
  'Listen (Normal)': 'Escuchar (normal)',
  'Listen (Slow)': 'Escuchar (lento)',
  'Slow': 'Lento',
  'Check': 'Comprobar',
  'Read': 'Leer',
  'Flip Back': 'Voltear',
  'Click to flip for full classroom lesson & examples →': 'Haz clic para voltear y ver la lección completa con ejemplos →',
  'Detailed Explanation': 'Explicación detallada',
  'Why It Matters (Real-World Benefit)': 'Por qué importa (beneficio real)',
  'Concrete Examples': 'Ejemplos concretos',
  'Watch Out / Common Mistake': 'Atención / Error común',
  'Classroom & Family Discussion Prompt': 'Pregunta de debate (aula y familia)',
  'Property': 'Propiedad',
  'Value': 'Valor',
  'Classification': 'Clasificación',
  'Distance from Sun': 'Distancia al Sol',
  'Diameter / Tilt': 'Diámetro / Inclinación',
  'Moons': 'Lunas',
  'Orbital Period': 'Período orbital',
  'Region': 'Región',
  'Capital City': 'Capital',
  'Economic Hub': 'Centro económico',
  'Famous Landmark': 'Monumento famoso',
  'Location': 'Ubicación',
  'Period / Type': 'Período / Tipo',
  'Significance': 'Importancia',
  'Tense / Mood': 'Tiempo / Modo',
  'Usage': 'Uso',
  'Present': 'Presente',
  'Past': 'Pasado',
  'Future': 'Futuro',
  'Conditional': 'Condicional',
  'Subjunctive / Imperative': 'Subjuntivo / Imperativo',

  // Math Hub & Tools
  'Interactive Tools & Lessons': 'Herramientas interactivas y lecciones',
  '×100 & ÷300 Tables': 'Tablas ×100 y ÷300',
  'Range tabs + Division!': 'Rangos + División!',
  'Odd & Even Lesson': 'Lección Par e Impar',
  'Buddy pairing lab': 'Laboratorio de parejas',
  'Prime Numbers Lesson': 'Lección Números primos',
  'Factor rectangles': 'Rectángulos de factores',
  '210 Exercises': '210 ejercicios',
  'Number Bonds': 'Vínculos numéricos',
  'Visual Adding': 'Suma visual',
  'Ten-frames & blocks': 'Marcos de 10 y bloques',
  'Visual Subtract': 'Resta visual',
  '1 through 100': 'Del 1 al 100',
  'Visual Multiply': 'Multiplicación visual',
  '1 through 10': 'Del 1 al 10',
  'Visual Divide': 'División visual',
  'Share by 1–10': 'Repartir entre 1–10',
  'Odd & Even': 'Par e impar',
  'Buddy pairing': 'Emparejamiento',
  'Prime Numbers': 'Números primos',
  'Tens & Ones': 'Decenas y unidades',
  'Base-10 blocks': 'Bloques base 10',
  'Counting': 'Conteo',
  '1 to 20': 'Del 1 al 20',
  'Word Problems': 'Problemas verbales',
  'Bigger or Smaller': 'Mayor o menor',
  'Number Patterns': 'Patrones numéricos',
  'Skip counting': 'Conteo por saltos',
  'Shapes': 'Figuras geométricas',
  'Names & sides': 'Nombres y lados',
  'Telling Time': 'Leer la hora',
  'Analog clocks': 'Relojes analógicos',
  'Fractions': 'Fracciones',
  'Decimals': 'Decimales',
  'Area & Perimeter': 'Área y perímetro',
  'Percentages': 'Porcentajes',
  'Multi-Digit × & ÷': '× y ÷ varios dígitos',
  'Order of Operations': 'Orden de operaciones',
  'Angles': 'Ángulos',
  'Pre-Algebra (x)': 'Preálgebra (x)',

  // Science, Reading, Geography, History
  '6 Scientific Disciplines (200 Lessons & Quizzes Each!)': '6 disciplinas científicas (¡200 lecciones y cuestionarios cada una!)',
  '200 lessons': '200 lecciones',
  'Biology': 'Biología',
  'Chemistry': 'Química',
  'Physics': 'Física',
  'Astronomy': 'Astronomía',
  'Earth Science': 'Ciencias de la Tierra',
  'Robotics': 'Robótica',
  'Phonics': 'Fonética',
  'Sight Words': 'Palabras frecuentes',
  'Rhyming': 'Rimas',
  'Spelling': 'Ortografía',
  'Short Stories': 'Cuentos cortos',
  'Vocabulary': 'Vocabulario',
  'Grammar': 'Gramática',
  'Geography Explorer': 'Explorador de Geografía',
  'Explore Geography Topics': 'Explorar temas de Geografía',
  'The Universe': 'El Universo',
  'Solar System': 'Sistema Solar',
  'Planet Earth': 'Planeta Tierra',
  'Countries & Capitals': 'Países y capitales',
  'Economic Cities': 'Ciudades económicas',
  'World History & Heritage': 'Historia mundial y patrimonio',
  'Explore History Topics': 'Explorar temas de Historia',
  'History of Humanity': 'Historia de la humanidad',
  'Nations & Civilizations': 'Naciones y civilizaciones',
  'Culture & Traditions': 'Cultura y tradiciones',
  'Diversity & Perspectives': 'Diversidad y perspectivas',
  'Population & Cities': 'Población y ciudades',
  'World Heritage': 'Patrimonio mundial',
  'Quiz This Topic': 'Evaluar este tema',
  'World Population Growth Timeline': 'Línea de tiempo de la población mundial',
  'Major Megacities Around the Globe': 'Grandes megaciudades del mundo',
  'Africa': 'África',
  'Americas': 'Américas',
  'Asia': 'Asia',
  'Europe': 'Europa',
  'Oceania': 'Oceanía',
  'All': 'Todo',

  // Guides, Voices & Language Studio
  'Choose Your Guide (20 Age 18+ Mentors)': 'Elige tu guía (20 mentores 18+)',
  'All Guides (20)': 'Todos los guías (20)',
  'Female (10)': 'Mujeres (10)',
  'Male (10)': 'Hombres (10)',
  'Switch to SVG': 'Cambiar a SVG',
  'Switch to Photos': 'Cambiar a fotos',
  'Language Mastery Studio': 'Estudio de Dominio de Idiomas',
  'Weekly Practice Matrix (Suggested Split)': 'Matriz semanal de práctica',
  'Skill Area': 'Habilidad',
  'Split': 'Porcentaje',
  'Core Exercise': 'Ejercicio principal',
  'Action': 'Acción',
  'Open →': 'Abrir →',
  'Which language?': '¿Qué idioma?',
  'Pick a word group!': '¡Elige un grupo de palabras!',
  'Learn Words': 'Aprender palabras',
  'Play Quiz': 'Jugar cuestionario',
  'Dictation & Listening': 'Dictado y escucha',
  'Conjugation & Tenses': 'Conjugación y tiempos',
  'Speaking': 'Expresión oral',
  'Writing': 'Escritura',
  'Reasoning': 'Razonamiento',
  'Check Dictation': 'Comprobar dictado',
  'Next Drill': 'Siguiente ejercicio',
  'Next Verb': 'Siguiente verbo',
  'Hear Answer': 'Escuchar respuesta',
  'Shadow (Normal)': 'Repetir (normal)',
  'Shadow (Slow)': 'Repetir (lento)',
  'Random Prompt': 'Tema aleatorio',
  'Start Monologue': 'Iniciar monólogo',
  'Pause Timer': 'Pausar',
  'Record Self': 'Grabarse',
  'Stop Recording': 'Detener grabación',
  'New Writing Prompt': 'Nuevo tema de escritura',
  'Draft written': 'Borrador escrito',
  'Verb conjugations & tenses checked': 'Conjugaciones y tiempos revisados',
  'Spelling & accents checked': 'Ortografía y acentos revisados',
  'Word choice & connectors refined': 'Vocabulario y conectores mejorados',
};

// ALL 28 guide intros professionally translated into natural French & Spanish
const AVATAR_INTROS_I18N = {
  fr: {
    licensingView: 'Bienvenue sur Little Learners ! Choisissez votre formule ou saisissez votre clé d’activation pour débloquer les 61 200 leçons et exercices.',
    profiles: 'Bonjour ! Je suis {name}, ton guide d’apprentissage. Choisis ton profil ou ajoute un élève pour commencer !',
    home: 'Bon retour ! Aujourd’hui, explorons les Mathématiques, les Sciences, la Lecture, les Langues, la Géographie ou l’Histoire.',
    mathTopics: 'Bienvenue en Mathématiques ! Découvre les tables jusqu’à 100, la division jusqu’à 300, les nombres pairs, impairs et premiers.',
    mathPacks: 'Voici les 210 exercices de mathématiques ! Tu peux choisir une réponse ou taper la tienne directement.',
    multTable: 'Explore la table de multiplication jusqu’à 100 par 100 et la table de division juste en dessous !',
    oddEvenLesson: 'Regroupons par paires ! Si chaque pion a un partenaire, le nombre est pair ; s’il en reste un seul, il est impair.',
    primeLesson: 'Un nombre premier ne forme qu’un seul rectangle allongé. Touche un nombre pour le tester !',
    scienceTopics: 'Bienvenue en Sciences ! Explore six disciplines — biologie, chimie, physique, astronomie, sciences de la Terre et robotique.',
    sciDiscipline: 'Clique sur n’importe quelle carte pour ouvrir la leçon complète, puis lance un quiz chronométré !',
    readingTopics: 'Bienvenue en Lecture ! Pratique la phonétique, les mots fréquents, les rimes, l’orthographe, la grammaire et les histoires.',
    sightPick: 'Choisis le niveau 1 ou 2 pour lire les mots fréquents avec fluidité et confiance !',
    sightCards: 'Touche la carte pour écouter le mot et la phrase, puis répète à haute voix avec moi.',
    storyPick: 'Choisis une histoire à lire ensemble ! Touche Lire à haute voix si tu veux que je te la raconte.',
    storyRead: 'Bonne lecture ! Quand tu as fini, réponds aux questions de compréhension.',
    langPick: 'Bonjour ! Hola ! Ciao ! Hallo ! Choisis une langue ou ouvre le Studio de Maîtrise de 18 000 exercices.',
    langTopics: 'Choisis un groupe de mots pour écouter à vitesse normale ou lente et pratiquer à ton rythme.',
    langMode: 'Commence par Apprendre les mots ou lance directement le quiz pour gagner des étoiles !',
    flashcards: 'Écoute attentivement la prononciation et observe l’aide phonétique juste en dessous.',
    languageStudio: 'Bienvenue dans le Studio de Maîtrise des Langues ! Suis la matrice hebdomadaire pour progresser à l’oral et à l’écrit.',
    languageStudioMod: 'Clique sur une carte pour ouvrir la règle complète, la conjugaison et les exemples, puis teste l’exercice en haut !',
    geographyTopics: 'Bienvenue en Géographie ! Explore l’Univers, le Système solaire, la Terre, 62 pays et capitales et 20 villes économiques.',
    geoModule: 'Clique sur chaque carte pour retourner la fiche complète avec exemples concrets et question de classe !',
    historyTopics: 'Bienvenue en Histoire ! Découvre l’histoire de l’humanité, les nations, les cultures, la diversité et le patrimoine mondial.',
    histModule: 'Retourne chaque carte pour lire les explications complètes, les chiffres clés et les pistes de réflexion !',
    conceptsView: 'Comprendre pourquoi une notion est utile la rend facile à retenir ! Découvre ces exemples de la vie réelle.',
    stickers: 'Bravo pour ta collection d’autocollants ! Chaque dixième étoile en débloque un nouveau.',
    results: 'Bravo ! Tu as terminé le quiz ! Continue ainsi chaque jour pour progresser.',
    editProfile: 'Les adultes peuvent mettre à jour les profils, choisir une voix naturelle et suivre les progrès ici.',
    parentPortal: 'Bienvenue dans l’Espace Parents ! Accès complet 18+, guides d’accompagnement, planification et suivi.',
  },
  es: {
    licensingView: '¡Bienvenido a Little Learners! Elige tu plan o ingresa tu clave de activación para desbloquear las 61,200 lecciones y ejercicios.',
    profiles: '¡Hola! Soy {name}, tu guía de aprendizaje. Elige tu perfil o agrega un estudiante para empezar.',
    home: '¡Bienvenido de nuevo! Hoy podemos explorar Matemáticas, Ciencias, Lectura, Idiomas, Geografía o Historia.',
    mathTopics: '¡Bienvenido a Matemáticas! Explora las tablas hasta 100, la división hasta 300, números pares, impares y primos.',
    mathPacks: '¡Aquí tienes los 210 ejercicios de matemáticas! Puedes elegir una opción o escribir tu propia respuesta.',
    multTable: '¡Explora la tabla de multiplicar hasta 100 por 100 y la tabla de dividir justo debajo!',
    oddEvenLesson: '¡Hagamos parejas! Si todos tienen pareja el número es par; si sobra uno solo, es impar.',
    primeLesson: 'Un número primo solo puede formar un rectángulo delgado. ¡Toca cualquier número para probarlo!',
    scienceTopics: '¡Bienvenido a Ciencias! Explora seis disciplinas: biología, química, física, astronomía, ciencias de la Tierra y robótica.',
    sciDiscipline: '¡Toca cualquier tarjeta para ver la lección completa y luego inicia un cuestionario cronometrado!',
    readingTopics: '¡Bienvenido a Lectura! Practica fonética, palabras frecuentes, rimas, ortografía, gramática e historias.',
    sightPick: 'Elige grado 1 o 2 para practicar la lectura fluida y con confianza.',
    sightCards: 'Toca la tarjeta para escuchar la palabra y la oración, luego repítela en voz alta conmigo.',
    storyPick: 'Elige un cuento para leer juntos. Toca Leer en voz alta si quieres que lo narre.',
    storyRead: '¡Disfruta la historia! Al terminar, responde las preguntas de comprensión.',
    langPick: '¡Hola! Bonjour! Ciao! Hallo! Elige un idioma o abre el Estudio de Dominio de 18,000 ejercicios.',
    langTopics: 'Elige un grupo de palabras para escuchar a velocidad normal o lenta y practicar.',
    langMode: 'Empieza con Aprender palabras o juega directamente el cuestionario para ganar estrellas.',
    flashcards: 'Escucha con atención la pronunciación y revisa la guía fonética debajo.',
    languageStudio: '¡Bienvenido al Estudio de Dominio de Idiomas! Sigue la matriz semanal para dominar escucha, gramática, habla y escritura.',
    languageStudioMod: '¡Haz clic en cualquier tarjeta para abrir la regla completa, la conjugación y los ejemplos prácticos!',
    geographyTopics: '¡Bienvenido a Geografía! Explora el Universo, el Sistema Solar, el planeta Tierra, 62 países y capitales y 20 ciudades económicas.',
    geoModule: '¡Haz clic en cada tarjeta para voltearla y leer la lección detallada con ejemplos y preguntas de clase!',
    historyTopics: '¡Bienvenido a Historia! Descubre la historia de la humanidad, las naciones, las culturas, la diversidad y el patrimonio mundial.',
    histModule: '¡Voltea cada tarjeta para explorar explicaciones completas, datos clave y temas de reflexión!',
    conceptsView: 'Entender por qué algo es útil facilita recordarlo. ¡Lee estos ejemplos reales conmigo!',
    stickers: '¡Mira tu colección de calcomanías! Desbloqueas una nueva por cada diez estrellas.',
    results: '¡Excelente trabajo! Terminaste el cuestionario. Sigue practicando cada día.',
    editProfile: 'Los adultos pueden editar perfiles, elegir voces naturales y revisar el progreso aquí.',
    parentPortal: '¡Bienvenido al Portal de Padres! Acceso total 18+, guías de acompañamiento, agenda y seguimiento.',
  },
};

function _translatePatterns(s, lang) {
  let out = s;
  if (lang === 'fr') {
    out = out
      .replace(/Continue to Learner Profiles \(Free: (\d+\/20L) · (\d+\/20Q)\) →/g, 'Continuer vers les profils (Essai : $1 · $2) →')
      .replace(/Try Free Trial \((\d+\/20L) · (\d+\/20Q)\) →/g, 'Essayer gratuitement ($1 · $2) →')
      .replace(/(\d+)\/(\d+) lessons · (\d+)\/(\d+) exercises & quizzes/g, '$1/$2 leçons · $3/$4 exercices et quiz')
      .replace(/Free: (\d+)\/(\d+) used/g, 'Gratuit : $1/$2 utilisés')
      .replace(/(\d+) collected/g, '$1 obtenus')
      .replace(/Age (\d+)/g, '$1 ans')
      .replace(/Hi, ([^!]+)!/g, 'Bonjour, $1 !')
      .replace(/(\d+) \/ (\d+) completed!/g, '$1 / $2 terminés !')
      .replace(/Showing (\d+)[–-](\d+) of ([\d,]+)/g, 'Affichage $1–$2 sur $3')
      .replace(/Showing (\d+) of (\d+) featured countries\./g, '$1 sur $2 pays affichés.')
      .replace(/\(3,600 lessons \+ 3,600 quizzes in ([^)]+)\)/g, '(3 600 leçons + 3 600 quiz en $1)')
      .replace(/Playing: (.+)\)/g, 'Niveau : $1)')
      .replace(/Concrete Examples \((\d+)\)/g, 'Exemples concrets ($1)')
      .replace(/Quiz This Topic/g, 'Tester ce sujet');
  } else if (lang === 'es') {
    out = out
      .replace(/Continue to Learner Profiles \(Free: (\d+\/20L) · (\d+\/20Q)\) →/g, 'Continuar a los perfiles (Gratis: $1 · $2) →')
      .replace(/Try Free Trial \((\d+\/20L) · (\d+\/20Q)\) →/g, 'Prueba gratuita ($1 · $2) →')
      .replace(/(\d+)\/(\d+) lessons · (\d+)\/(\d+) exercises & quizzes/g, '$1/$2 lecciones · $3/$4 ejercicios y cuestionarios')
      .replace(/Free: (\d+)\/(\d+) used/g, 'Gratis: $1/$2 usados')
      .replace(/(\d+) collected/g, '$1 obtenidas')
      .replace(/Age (\d+)/g, '$1 años')
      .replace(/Hi, ([^!]+)!/g, '¡Hola, $1!')
      .replace(/(\d+) \/ (\d+) completed!/g, '$1 / $2 completados!')
      .replace(/Showing (\d+)[–-](\d+) of ([\d,]+)/g, 'Mostrando $1–$2 de $3')
      .replace(/Showing (\d+) of (\d+) featured countries\./g, 'Mostrando $1 de $2 países destacados.')
      .replace(/\(3,600 lessons \+ 3,600 quizzes in ([^)]+)\)/g, '(3,600 lecciones + 3,600 cuestionarios en $1)')
      .replace(/Playing: (.+)\)/g, 'Nivel: $1)')
      .replace(/Concrete Examples \((\d+)\)/g, 'Ejemplos concretos ($1)')
      .replace(/Quiz This Topic/g, 'Evaluar este tema');
  }
  return out;
}

const I18n = {
  _observer: null,
  _applying: false,

  lang() {
    const l = (typeof state !== 'undefined' && state && state.uiLang) || 'en';
    return (l === 'fr' || l === 'es') ? l : 'en';
  },

  speechLang() {
    return (UI_LANGS.find(x => x.code === this.lang()) || UI_LANGS[0]).speech;
  },

  dict() {
    const l = this.lang();
    return l === 'fr' ? I18N_FR : l === 'es' ? I18N_ES : null;
  },

  t(text) {
    const d = this.dict();
    const l = this.lang();
    if (!d || !text) return text;
    if (d[text]) return d[text];
    // Preserve leading/trailing emoji/symbols/bullets when translating labels like "🔢 Math" or "✓ Cancel anytime"
    const m = String(text).match(/^([\s\u2000-\u3300\uD83C-\uDBFF\uDC00-\uDFFF✓★⭐⚠️🔒🔓🎉💡🧩🏫👥💳🔑📋✉️⚙️🔄↩🔊🐢🎯🚀🌱🌿🔥🧭🗺️🏺🎓📚🧰🌐🛡️🔐]+)?([\s\S]*?)([\s→›!.:]*)$/);
    if (m && m[2]) {
      const core = m[2].trim();
      if (d[core]) return (m[1] || '') + d[core] + (m[3] || '');
    }
    return _translatePatterns(text, l);
  },

  introFor(screenName, guideName) {
    const l = this.lang();
    if (l === 'en') return null;
    const raw = AVATAR_INTROS_I18N[l] && AVATAR_INTROS_I18N[l][screenName];
    return raw ? raw.replace('{name}', guideName) : null;
  },

  setLang(code) {
    const valid = (code === 'fr' || code === 'es') ? code : 'en';
    if (typeof state !== 'undefined' && state) {
      state.uiLang = valid;
      if (typeof save === 'function') save();
    }
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = valid;
    }
    this.mountSwitcher();
    if (typeof render === 'function') render();
    if (typeof Avatar !== 'undefined' && typeof screen !== 'undefined') {
      Avatar.lastScreen = null;
      Avatar.introduce(screen.name, true);
    }
  },

  mountSwitcher() {
    if (typeof document === 'undefined' || !document.body) return;
    let bar = document.getElementById('ui-lang-bar');
    const cur = this.lang();
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ui-lang-bar';
      bar.className = 'ui-lang-bar';
      bar.setAttribute('aria-label', 'App language switcher');
      document.body.appendChild(bar);
    }
    bar.innerHTML = `
      <div class="ui-lang-btns" role="group" aria-label="Language">
        ${UI_LANGS.map(l => `<button type="button" class="ui-lang-btn ${cur === l.code ? 'active' : ''}" data-ui-lang="${l.code}" title="${l.label}">${l.flag} ${l.short}</button>`).join('')}
      </div>
      <select id="ui-lang-sel" class="ui-lang-sel" aria-label="Select app language">
        ${UI_LANGS.map(l => `<option value="${l.code}" ${cur === l.code ? 'selected' : ''}>${l.flag} ${l.label}</option>`).join('')}
      </select>`;
    bar.querySelectorAll('[data-ui-lang]').forEach(b => {
      b.onclick = () => this.setLang(b.dataset.uiLang);
    });
    const sel = bar.querySelector('#ui-lang-sel');
    if (sel) sel.onchange = () => this.setLang(sel.value);
  },

  startObserver() {
    if (this._observer || typeof MutationObserver === 'undefined' || typeof document === 'undefined' || !document.body) return;
    this._observer = new MutationObserver(muts => {
      if (this._applying || this.lang() === 'en') return;
      for (const m of muts) {
        m.addedNodes.forEach(n => {
          if (n.nodeType === 1 && n.id !== 'ui-lang-bar') this.applyDom(n);
        });
      }
    });
    this._observer.observe(document.body, { childList: true, subtree: true });
  },

  applyDom(root) {
    const l = this.lang();
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = l;
    }
    this.mountSwitcher();
    this.startObserver();
    const d = this.dict();
    if (!d || !root || !document.createTreeWalker) return;
    this._applying = true;
    try {
      const keys = Object.keys(d).filter(k => k.length >= 6).sort((a, b) => b.length - a.length);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.tagName === 'CODE') continue;
        if (parent.closest && parent.closest('#ui-lang-bar')) continue;
        const orig = node.nodeValue;
        const trimmed = orig.trim();
        if (!trimmed) continue;
        let next = orig;
        const exact = this.t(trimmed);
        if (exact !== trimmed) {
          next = orig.replace(trimmed, exact);
        } else {
          let tmp = _translatePatterns(orig, l);
          for (const k of keys) {
            if (tmp.includes(k)) tmp = tmp.split(k).join(d[k]);
          }
          next = tmp;
        }
        if (next !== orig) node.nodeValue = next;
      }
    } finally {
      this._applying = false;
    }
  }
};
