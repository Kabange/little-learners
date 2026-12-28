// ===== 5-Module Progressive Language Mastery Studio =====
// 5 Modules × 3,600 items each (1,800 lessons + 1,800 interactive exercises) = 18,000 items!
// Full access unlocked for paid subscriptions & one-time licenses; Free Trial capped at 20L / 20Q.
// Supports French (fr), Spanish (es), Italian (it), and German (de) with real TTS audio,
// interactive dictation, rapid-fire tense shifts, shadowing/monologue recorder, writing self-edit & reasoning.

const LANG_STUDIO_PER_MOD = 3600; // 1,800 lessons + 1,800 exercises per module
const LANG_STUDIO_LESSONS_PER_MOD = 1800;
const LANG_STUDIO_EXERCISES_PER_MOD = 1800;

const LANG_STUDIO_MODULES = [
  { id: 'foundations', num: 1, icon: '🔊', name: 'Foundations: Sound, Spelling & Dictation', split: '15%', color: '#0284c7',
    desc: 'Phonetics, minimal pairs, micro & sentence dictation, and core connectors' },
  { id: 'grammar', num: 2, icon: '⚙️', name: 'Grammar: Conjugation & Tenses', split: '20%', color: '#7c3aed',
    desc: 'Regular & irregular verbs, Present/Past/Future/Conditional/Subjunctive & syntax' },
  { id: 'speaking', num: 3, icon: '🎙️', name: 'Speaking & Real-Time Fluency', split: '25%', color: '#059669',
    desc: 'Shadowing cadence, real-world role-play & 1–3 minute monologue recorder' },
  { id: 'writing', num: 4, icon: '✍️', name: 'Writing & Structured Composition', split: '20%', color: '#ea580c',
    desc: 'Controlled tense rewrites, guided emails/journals & 4-step self-editing cycle' },
  { id: 'reasoning', num: 5, icon: '🧠', name: 'Reasoning & Higher-Order Thinking', split: '20%', color: '#be123c',
    desc: 'Cause & effect discourse markers, pros/cons evaluation, paraphrasing & inference' },
];

const WEEKLY_PRACTICE_MATRIX = [
  { mod: 'foundations', skill: 'Dictation & Listening', split: '15%', exercise: 'Transcribe a 1-minute native audio clip, then check against the transcript' },
  { mod: 'grammar', skill: 'Conjugation & Tenses', split: '20%', exercise: 'Rapid-fire verb drills shifting one sentence across Present, Past, and Future' },
  { mod: 'speaking', skill: 'Speaking', split: '25%', exercise: '10-minute shadowing + 5-minute recorded monologue on a daily topic' },
  { mod: 'writing', skill: 'Writing', split: '20%', exercise: 'Short paragraph (100–150 words) using the week’s target tense and connectors' },
  { mod: 'reasoning', skill: 'Reasoning', split: '20%', exercise: 'Summarize an article/video and defend your opinion using because / however / therefore' },
];

const LANG_ACCENTS = {
  fr: ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ô', 'ù', 'û', 'œ'],
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  it: ['à', 'è', 'é', 'ì', 'ò', 'ù'],
  de: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
};

const LANG_DATA = {
  fr: {
    name: 'French', voice: 'fr-FR', flag: '🇫🇷',
    phonetics: [
      ['é vs è', 'Closed /e/ (café) vs open /ɛ/ (père)', 'Le café est près de la mère.'],
      ['u vs ou', 'Rounded front /y/ (tu) vs back /u/ (tout)', 'Tu veux tout goûter ?'],
      ['Nasal an/on/in', 'Air flows through nose (dans, bon, vin)', 'Un bon croissant dans le matin.'],
      ['Silent endings', 'Final s, t, d, x often silent (petit, Paris)', 'Le petit chat dort à Paris.'],
      ['Liaison', 'Link final consonant to next vowel (les amis)', 'Nous avons deux amis ici.'],
    ],
    minimalPairs: [['tu', 'tout', 'you / everything'], ['beau', 'bas', 'handsome / low'], ['rue', 'roue', 'street / wheel'], ['lit', 'lu', 'bed / read'], ['peur', 'pour', 'fear / for'], ['vin', 'vent', 'wine / wind']],
    connectors: ['et (and)', 'mais (but)', 'parce que (because)', 'cependant (however)', 'donc (therefore)', 'bien que (although)', 'par conséquent (consequently)', 'en revanche (in contrast)'],
    sentences: [
      ['Bonjour, je voudrais un café s’il vous plaît.', 'Hello, I would like a coffee please.'],
      ['Nous étudions le français chaque matin.', 'We study French every morning.'],
      ['Hier, elle a fini son projet à temps.', 'Yesterday, she finished her project on time.'],
      ['Demain, ils iront à la bibliothèque.', 'Tomorrow, they will go to the library.'],
      ['Bien qu’il pleuve, nous allons marcher.', 'Although it is raining, we are going to walk.'],
      ['Pouvez-vous répéter plus lentement, s’il vous plaît ?', 'Can you repeat more slowly, please?'],
    ],
    verbs: [
      { inf: 'être (to be)', type: 'Irregular', present: 'je suis', past: 'j’ai été / j’étais', future: 'je serai', cond: 'je serais', subj: 'que je sois' },
      { inf: 'avoir (to have)', type: 'Irregular', present: 'j’ai', past: 'j’ai eu / j’avais', future: 'j’aurai', cond: 'j’aurais', subj: 'que j’aie' },
      { inf: 'aller (to go)', type: 'Irregular', present: 'je vais', past: 'je suis allé(e)', future: 'j’irai', cond: 'j’irais', subj: 'que j’aille' },
      { inf: 'faire (to do/make)', type: 'Irregular', present: 'je fais', past: 'j’ai fait', future: 'je ferai', cond: 'je ferais', subj: 'que je fasse' },
      { inf: 'vouloir (to want)', type: 'Irregular', present: 'je veux', past: 'j’ai voulu', future: 'je voudrai', cond: 'je voudrais', subj: 'que je veuille' },
      { inf: 'parler (to speak)', type: 'Regular -ER', present: 'je parle', past: 'j’ai parlé', future: 'je parlerai', cond: 'je parlerais', subj: 'parle !' },
      { inf: 'finir (to finish)', type: 'Regular -IR', present: 'je finis', past: 'j’ai fini', future: 'je finirai', cond: 'je finirais', subj: 'finis !' },
      { inf: 'vendre (to sell)', type: 'Regular -RE', present: 'je vends', past: 'j’ai vendu', future: 'je vendrai', cond: 'je vendrais', subj: 'vends !' },
    ],
    roleplays: [
      ['Ordering at a Café', 'Bonjour ! Je voudrais un thé vert et un croissant, s’il vous plaît. C’est combien ?'],
      ['Giving Directions', 'Allez tout droit pendant deux rues, puis tournez à gauche près du parc.'],
      ['Troubleshooting Tech', 'Mon ordinateur ne se connecte pas au Wi-Fi. Pouvez-vous vérifier le routeur ?'],
      ['Explaining a Process', 'D’abord, lisez la question. Ensuite, préparez votre idée. Enfin, vérifiez vos verbes.'],
    ],
    monologues: ['Décris ta routine matinale idéale.', 'Explique pourquoi apprendre une langue est utile.', 'Raconte un souvenir de voyage ou d’école.', 'Quel projet aimerais-tu créer cette année ?'],
    writingPrompts: ['Écris 100–150 mots sur ton week-end dernier au passé composé.', 'Rédige un court e-mail pour demander une information poliment.', 'Résume un livre ou une vidéo que tu as aimé récemment.', 'Compare étudier le matin et étudier le soir (avantages et inconvénients).'],
    reasoningMarkers: ['parce que', 'donc', 'cependant', 'bien que', 'par conséquent', 'en revanche'],
  },
  es: {
    name: 'Spanish', voice: 'es-ES', flag: '🇪🇸',
    phonetics: [
      ['r vs rr', 'Single tap (pero) vs trilled rr (perro)', 'Pero mi perro corre rápido.'],
      ['ñ sound', 'Soft /ny/ like "canyon" (niño, mañana)', 'El niño estudia mañana.'],
      ['Pure vowels', 'Always crisp a, e, i, o, u (no gliding)', 'Casa, mesa, libro, solo, luna.'],
      ['Accent stress', 'Tilde marks stressed syllable (café, música)', 'La música del café es rápida.'],
      ['b / v & j / g', 'Soft b/v; breathy j in "rojo", "gente"', 'La gente viaja en el tren rojo.'],
    ],
    minimalPairs: [['pero', 'perro', 'but / dog'], ['caro', 'carro', 'expensive / car'], ['casa', 'caza', 'house / hunt'], ['año', 'ano', 'year / (pair)'], ['pelo', 'pero', 'hair / but'], ['toma', 'tema', 'takes / topic']],
    connectors: ['y (and)', 'pero (but)', 'porque (because)', 'sin embargo (however)', 'por lo tanto (therefore)', 'aunque (although)', 'en consecuencia (consequently)', 'en cambio (in contrast)'],
    sentences: [
      ['Hola, quisiera un vaso de agua por favor.', 'Hello, I would like a glass of water please.'],
      ['Estudiamos español todos los días.', 'We study Spanish every day.'],
      ['Ayer, ella terminó su tarea temprano.', 'Yesterday, she finished her homework early.'],
      ['Mañana, iremos al museo de ciencias.', 'Tomorrow, we will go to the science museum.'],
      ['Aunque llueve, vamos a caminar un poco.', 'Although it is raining, we are going to walk a bit.'],
      ['¿Puede hablar más despacio, por favor?', 'Can you speak more slowly, please?'],
    ],
    verbs: [
      { inf: 'ser (to be — identity)', type: 'Irregular', present: 'yo soy', past: 'yo fui / era', future: 'yo seré', cond: 'yo sería', subj: 'que yo sea' },
      { inf: 'tener (to have)', type: 'Irregular', present: 'yo tengo', past: 'yo tuve / tenía', future: 'yo tendré', cond: 'yo tendría', subj: 'que yo tenga' },
      { inf: 'ir (to go)', type: 'Irregular', present: 'yo voy', past: 'yo fui / iba', future: 'yo iré', cond: 'yo iría', subj: 'que yo vaya' },
      { inf: 'hacer (to do/make)', type: 'Irregular', present: 'yo hago', past: 'yo hice / hacía', future: 'yo haré', cond: 'yo haría', subj: 'que yo haga' },
      { inf: 'querer (to want)', type: 'Irregular', present: 'yo quiero', past: 'yo quise', future: 'yo querré', cond: 'yo querría', subj: 'que yo quiera' },
      { inf: 'hablar (to speak)', type: 'Regular -AR', present: 'yo hablo', past: 'yo hablé', future: 'yo hablaré', cond: 'yo hablaría', subj: '¡habla!' },
      { inf: 'comer (to eat)', type: 'Regular -ER', present: 'yo como', past: 'yo comí', future: 'yo comeré', cond: 'yo comería', subj: '¡come!' },
      { inf: 'vivir (to live)', type: 'Regular -IR', present: 'yo vivo', past: 'yo viví', future: 'yo viviré', cond: 'yo viviría', subj: '¡vive!' },
    ],
    roleplays: [
      ['Ordering Food', '¡Buenas tardes! Quisiera una sopa y una ensalada, por favor. ¿Me trae la cuenta?'],
      ['Giving Directions', 'Sigue derecho dos cuadras y dobla a la derecha frente a la estación.'],
      ['Troubleshooting', 'Mi tableta no carga bien. ¿Podemos probar otro cable?'],
      ['Explaining Steps', 'Primero, escucha el audio. Después, escribe la frase. Finalmente, revisa los acentos.'],
    ],
    monologues: ['Describe tu rutina diaria favorita.', 'Explica por qué la lectura ayuda a pensar mejor.', 'Cuenta una experiencia divertida con tu familia.', '¿Qué invento te gustaría crear para ayudar al planeta?'],
    writingPrompts: ['Escribe 100–150 palabras sobre tu fin de semana en pretérito.', 'Redacta un correo formal pidiendo detalles sobre un curso.', 'Resume un artículo corto usando conectores (sin embargo, por lo tanto).', 'Compara vivir en una ciudad grande vs. un pueblo pequeño.'],
    reasoningMarkers: ['porque', 'por lo tanto', 'sin embargo', 'aunque', 'en consecuencia', 'en cambio'],
  },
  it: {
    name: 'Italian', voice: 'it-IT', flag: '🇮🇹',
    phonetics: [
      ['Double consonants', 'Hold double letters longer (casa vs cassa)', 'La cassa è dentro la casa.'],
      ['c / g before e,i', 'Soft /ch/, /j/ (ciao, gelato)', 'Ciao! Vorrei un gelato alla ciliegia.'],
      ['gn & gl', 'gn like "canyon"; gl like "million" (famiglia)', 'La famiglia mangia gli spaghetti.'],
      ['Open/closed e,o', 'Musical rhythm & penultimate stress', 'Buongiorno, come stai oggi?'],
      ['Crisp vowels', 'Every final vowel is clearly pronounced', 'Uno, due, tre, quattro, cinque.'],
    ],
    minimalPairs: [['casa', 'cassa', 'house / register'], ['note', 'notte', 'notes / night'], ['pala', 'palla', 'shovel / ball'], ['sete', 'sette', 'thirst / seven'], ['caro', 'carro', 'dear / cart'], ['pena', 'penna', 'pity / pen']],
    connectors: ['e (and)', 'ma (but)', 'perché (because)', 'tuttavia (however)', 'quindi (therefore)', 'sebbene (although)', 'di conseguenza (consequently)', 'al contrario (in contrast)'],
    sentences: [
      ['Ciao, vorrei un cappuccino per favore.', 'Hi, I would like a cappuccino please.'],
      ['Studiamo italiano ogni pomeriggio.', 'We study Italian every afternoon.'],
      ['Ieri ha finito tutto il lavoro in tempo.', 'Yesterday she finished all the work on time.'],
      ['Domani andremo alla biblioteca.', 'Tomorrow we will go to the library.'],
      ['Anche se piove, faremo una passeggiata.', 'Even though it is raining, we will take a walk.'],
      ['Può ripetere più lentamente, per favore?', 'Can you repeat more slowly, please?'],
    ],
    verbs: [
      { inf: 'essere (to be)', type: 'Irregular', present: 'io sono', past: 'io sono stato/a', future: 'io sarò', cond: 'io sarei', subj: 'che io sia' },
      { inf: 'avere (to have)', type: 'Irregular', present: 'io ho', past: 'io ho avuto', future: 'io avrò', cond: 'io avrei', subj: 'che io abbia' },
      { inf: 'andare (to go)', type: 'Irregular', present: 'io vado', past: 'io sono andato/a', future: 'io andrò', cond: 'io andrei', subj: 'che io vada' },
      { inf: 'fare (to do/make)', type: 'Irregular', present: 'io faccio', past: 'io ho fatto', future: 'io farò', cond: 'io farei', subj: 'che io faccia' },
      { inf: 'volere (to want)', type: 'Irregular', present: 'io voglio', past: 'io ho voluto', future: 'io vorrò', cond: 'io vorrei', subj: 'che io voglia' },
      { inf: 'parlare (to speak)', type: 'Regular -ARE', present: 'io parlo', past: 'io ho parlato', future: 'io parlerò', cond: 'io parlerei', subj: 'parla!' },
      { inf: 'vendere (to sell)', type: 'Regular -ERE', present: 'io vendo', past: 'io ho venduto', future: 'io venderò', cond: 'io venderei', subj: 'vendi!' },
      { inf: 'dormire (to sleep)', type: 'Regular -IRE', present: 'io dormo', past: 'io ho dormito', future: 'io dormirò', cond: 'io dormirei', subj: 'dormi!' },
    ],
    roleplays: [
      ['At a Gelateria', 'Buongiorno! Vorrei un gelato al cioccolato e fragola, per favore.'],
      ['Asking Directions', 'Vai dritto fino alla piazza e poi gira a sinistra.'],
      ['Troubleshooting', 'L’app non si apre sul telefono. Possiamo riavviarlo?'],
      ['Giving Instructions', 'Prima leggi la frase, poi ripeti ad alta voce e infine scrivi la risposta.'],
    ],
    monologues: ['Descrivi il tuo posto preferito nella tua città.', 'Perché ti piace imparare le lingue?', 'Racconta cosa hai fatto domenica scorsa.', 'Quale materia scolastica trovi più utile e perché?'],
    writingPrompts: ['Scrivi 100–150 parole sulla tua giornata di ieri al passato prossimo.', 'Scrivi un’email breve per ringraziare un insegnante.', 'Riassumi una storia breve usando "quindi" e "tuttavia".', 'Confronta i pro e i contro dello studio online rispetto alla classe.'],
    reasoningMarkers: ['perché', 'quindi', 'tuttavia', 'sebbene', 'di conseguenza', 'al contrario'],
  },
  de: {
    name: 'German', voice: 'de-DE', flag: '🇩🇪',
    phonetics: [
      ['Umlauts ä, ö, ü', 'Rounded lips for ö/ü; ä sounds like "eh"', 'Schöne Bücher sind auf dem Tisch.'],
      ['ch (ich vs ach)', 'Soft palatal "ich" vs throat "ach"', 'Ich mache einen Kuchen in der Küche.'],
      ['ß (Eszett)', 'Sharp double-s after long vowels (Straße)', 'Die Straße ist groß und weiß.'],
      ['Verb-second (V2)', 'Main clause keeps verb in position 2', 'Morgen lerne ich Deutsch.'],
      ['Capitalized Nouns', 'ALL German nouns start with a capital letter', 'Der Hund spielt mit dem Ball.'],
    ],
    minimalPairs: [['Stadt', 'Staat', 'city / state'], ['Mutter', 'Mütter', 'mother / mothers'], ['Ofen', 'offen', 'oven / open'], ['Weg', 'weg', 'path / away'], ['bieten', 'bitten', 'offer / ask'], ['wir', 'vier', 'we / four']],
    connectors: ['und (and)', 'aber (but)', 'weil (because — verb goes last!)', 'jedoch (however)', 'deshalb (therefore)', 'obwohl (although)', 'folglich (consequently)', 'im Gegensatz dazu (in contrast)'],
    sentences: [
      ['Guten Tag, ich hätte gern einen Tee, bitte.', 'Good day, I would like a tea, please.'],
      ['Wir lernen jeden Morgen Deutsch.', 'We learn German every morning.'],
      ['Gestern hat sie ihr Projekt beendet.', 'Yesterday she finished her project.'],
      ['Morgen werden wir die Bibliothek besuchen.', 'Tomorrow we will visit the library.'],
      ['Obwohl es regnet, gehen wir spazieren.', 'Although it is raining, we are going for a walk.'],
      ['Können Sie das bitte langsamer wiederholen?', 'Can you please repeat that more slowly?'],
    ],
    verbs: [
      { inf: 'sein (to be)', type: 'Irregular', present: 'ich bin', past: 'ich war / bin gewesen', future: 'ich werde sein', cond: 'ich wäre', subj: 'sei!' },
      { inf: 'haben (to have)', type: 'Irregular', present: 'ich habe', past: 'ich hatte / habe gehabt', future: 'ich werde haben', cond: 'ich hätte', subj: 'habe!' },
      { inf: 'gehen (to go)', type: 'Irregular', present: 'ich gehe', past: 'ich ging / bin gegangen', future: 'ich werde gehen', cond: 'ich ginge', subj: 'geh!' },
      { inf: 'machen (to do/make)', type: 'Regular', present: 'ich mache', past: 'ich habe gemacht', future: 'ich werde machen', cond: 'ich würde machen', subj: 'mach!' },
      { inf: 'wollen (to want)', type: 'Modal', present: 'ich will', past: 'ich wollte', future: 'ich werde wollen', cond: 'ich wollte', subj: 'wollen wir!' },
      { inf: 'spielen (to play)', type: 'Regular', present: 'ich spiele', past: 'ich habe gespielt', future: 'ich werde spielen', cond: 'ich würde spielen', subj: 'spiel!' },
      { inf: 'lesen (to read)', type: 'Stem-change', present: 'ich lese (du liest)', past: 'ich habe gelesen', future: 'ich werde lesen', cond: 'ich würde lesen', subj: 'lies!' },
      { inf: 'lernen (to learn)', type: 'Regular', present: 'ich lerne', past: 'ich habe gelernt', future: 'ich werde lernen', cond: 'ich würde lernen', subj: 'lern!' },
    ],
    roleplays: [
      ['Ordering at a Bakery', 'Hallo! Ich möchte eine Brezel und einen Apfelsaft, bitte.'],
      ['Giving Directions', 'Gehen Sie geradeaus und dann an der Ampel links.'],
      ['Troubleshooting', 'Mein WLAN funktioniert nicht. Können wir den Router neu starten?'],
      ['Explaining a Process', 'Zuerst hörst du zu, dann sprichst du nach und zuletzt prüfst du die Rechtschreibung.'],
    ],
    monologues: ['Beschreibe deinen typischen Morgen.', 'Warum ist es hilfreich, mehrere Sprachen zu sprechen?', 'Erzähle von deinem letzten Wochenende.', 'Welches Ziel möchtest du dieses Jahr erreichen?'],
    writingPrompts: ['Schreibe 100–150 Wörter über gestern im Perfekt.', 'Verfasse eine kurze, höfliche E-Mail mit einer Frage.', 'Fasse einen Artikel mit "deshalb" und "jedoch" zusammen.', 'Vergleiche zwei Lernmethoden (Vorteile und Nachteile).'],
    reasoningMarkers: ['weil', 'deshalb', 'jedoch', 'obwohl', 'folglich', 'im Gegensatz dazu'],
  }
};

function _lsRand(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function _lsShuffle(arr, r) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LanguageStudio = {
  _cache: new Map(),

  getItems(langId, modId, kind = 'lesson') {
    const L = LANG_DATA[langId] || LANG_DATA.fr;
    const mod = LANG_STUDIO_MODULES.find(m => m.id === modId) || LANG_STUDIO_MODULES[0];
    const kd = kind === 'exercise' ? 'exercise' : 'lesson';
    const count = LANG_STUDIO_LESSONS_PER_MOD; // 1,800 lessons + 1,800 exercises = 3,600 per module!
    const key = `${langId}-${mod.id}-${kd}`;
    if (this._cache.has(key)) return this._cache.get(key);

    const seed = (langId.charCodeAt(0) * 7919) + (mod.num * 1013) + (kd === 'exercise' ? 3571 : 613);
    const r = _lsRand(seed);
    const list = new Array(count);

    for (let i = 0; i < count; i++) {
      const id = `ls-${langId}-M${mod.num}-${kd === 'exercise' ? 'E' : 'L'}-${String(i + 1).padStart(4, '0')}`;
      const setNo = i + 1;
      if (mod.id === 'foundations') {
        const sub = i % 3;
        if (sub === 0) {
          const ph = L.phonetics[i % L.phonetics.length];
          list[i] = { id, mod: mod.id, kind: kd, tag: 'Phonetics', title: `${ph[0]} (#${setNo})`,
            body: `Sound rule: ${ph[1]}. Practice phrase: “${ph[2]}”`, audioText: ph[2],
            prompt: `Listen carefully to the ${L.name} sound rule (${ph[0]}), then type the phrase you hear.`, target: ph[2] };
        } else if (sub === 1) {
          const mp = L.minimalPairs[i % L.minimalPairs.length];
          const pickFirst = (Math.floor(i / L.minimalPairs.length) % 2) === 0;
          const target = pickFirst ? mp[0] : mp[1];
          list[i] = { id, mod: mod.id, kind: kd, tag: 'Micro-Dictation', title: `Minimal Pair: ${mp[0]} vs ${mp[1]} (#${setNo})`,
            body: `Meaning contrast: ${mp[2]}. Listen and distinguish the exact sound before typing.`, audioText: target,
            prompt: `Micro-dictation: listen and type either “${mp[0]}” or “${mp[1]}”.`, target };
        } else {
          const sn = L.sentences[i % L.sentences.length];
          list[i] = { id, mod: mod.id, kind: kd, tag: 'Sentence Dictation', title: `Dictation #${setNo}`,
            body: `Meaning: “${sn[1]}”. Focus on spelling, accents & punctuation.`, audioText: sn[0],
            prompt: `Listen at normal speed (or Slow), then transcribe the exact ${L.name} sentence:`, target: sn[0] };
        }
      } else if (mod.id === 'grammar') {
        const v = L.verbs[i % L.verbs.length];
        const tenses = [['Present', v.present], ['Past', v.past], ['Future', v.future], ['Conditional', v.cond], ['Subjunctive / Imperative', v.subj]];
        const t = tenses[Math.floor(i / L.verbs.length) % tenses.length];
        const wrongs = _lsShuffle(tenses.filter(x => x[0] !== t[0]).map(x => x[1]), r).slice(0, 3);
        list[i] = { id, mod: mod.id, kind: kd, tag: `${v.type} · ${t[0]}`, title: `${v.inf} — ${t[0]} (#${setNo})`,
          body: `Pattern: Present “${v.present}” → Past “${v.past}” → Future “${v.future}” → Conditional “${v.cond}” → Subj/Imp “${v.subj}”.`,
          audioText: t[1],
          q: `Shift “${v.inf}” into the ${t[0]} form:`, answer: t[1], choices: _lsShuffle([t[1], ...wrongs], r) };
      } else if (mod.id === 'speaking') {
        const sub = i % 3;
        if (sub === 0) {
          const sn = L.sentences[i % L.sentences.length];
          list[i] = { id, mod: mod.id, kind: kd, tag: 'Shadowing', title: `Shadowing Rhythm #${setNo}`,
            body: `Play “${sn[0]}” and echo immediately behind the speaker to match cadence & stress. (${sn[1]})`, audioText: sn[0] };
        } else if (sub === 1) {
          const rp = L.roleplays[i % L.roleplays.length];
          list[i] = { id, mod: mod.id, kind: kd, tag: 'Role-Play', title: `${rp[0]} (#${setNo})`,
            body: `Say this functional script aloud with natural emotion: “${rp[1]}”`, audioText: rp[1] };
        } else {
          const mn = L.monologues[i % L.monologues.length];
          list[i] = { id, mod: mod.id, kind: kd, tag: 'Monologue (1–3 min)', title: `Speaking Prompt #${setNo}`,
            body: `Speak continuously for 1–3 minutes without translating in your head: “${mn}”`, audioText: mn };
        }
      } else if (mod.id === 'writing') {
        const wp = L.writingPrompts[i % L.writingPrompts.length];
        const mk = L.reasoningMarkers[i % L.reasoningMarkers.length];
        const v = L.verbs[i % L.verbs.length];
        list[i] = { id, mod: mod.id, kind: kd, tag: i % 2 === 0 ? 'Guided Composition' : 'Controlled Rewrite',
          title: `Writing Lab #${setNo}`,
          body: `${wp} Target verb: ${v.inf} (${v.present} → ${v.past}). Include connector: “${mk}”.`,
          prompt: `${wp} (Goal: 100–150 words; include “${mk}”)`, marker: mk, audioText: v.present };
      } else {
        const mk = L.reasoningMarkers[i % L.reasoningMarkers.length];
        const types = ['Cause & Effect (Why?)', 'Pros & Cons Evaluation', 'Paraphrasing & Inference'];
        const tp = types[i % types.length];
        const sn = L.sentences[i % L.sentences.length];
        list[i] = { id, mod: mod.id, kind: kd, tag: tp, title: `${tp} #${setNo}`,
          body: `Anchor statement: “${sn[0]}” (${sn[1]}). Explain, compare, or infer what happens next using “${mk}”.`,
          prompt: `Use “${mk}” in ${L.name} to respond (Why? / What if? / Pros & Cons) about: “${sn[0]}”`,
          marker: mk, audioText: sn[0] };
      }
    }
    this._cache.set(key, list);
    return list;
  },

  summary() {
    return {
      modules: LANG_STUDIO_MODULES.length,
      perModuleLessons: LANG_STUDIO_LESSONS_PER_MOD,
      perModuleExercises: LANG_STUDIO_EXERCISES_PER_MOD,
      perModuleTotal: LANG_STUDIO_PER_MOD,
      grandTotal: LANG_STUDIO_MODULES.length * LANG_STUDIO_PER_MOD,
    };
  }
};

let lsState = { lang: 'fr', mod: 'foundations', kind: 'lesson', page: 0, dictIdx: 0, dictInput: '', dictMsg: '', gramIdx: 0, gramMsg: '', monoSecs: 60, monoRunning: false, monoTimer: null, monoRecState: 'idle', monoAudioUrl: '', writeText: '', editChecks: [false, false, false, false] };
let _monoMediaRec = null;
let _monoChunks = [];

function _lsAccentBar(langId, targetId) {
  const chars = LANG_ACCENTS[langId] || [];
  return `<div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:4px;margin:6px 0">${chars.map(c => `<button type="button" class="gf-btn" style="padding:3px 8px;font-size:.9rem" data-act="lsAccent" data-arg="${c}" data-target="${targetId}">${c}</button>`).join('')}</div>`;
}

function languageStudioView() {
  const L = LANG_DATA[lsState.lang] || LANG_DATA.fr;
  const activeLic = typeof License !== 'undefined' && License.isActive();
  const s = LanguageStudio.summary();
  return `${topbar('🎓 Language Mastery Studio', 'langPick')}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    <div class="card" style="background:linear-gradient(135deg,#e0f2fe,#ede9fe);margin-bottom:14px">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px">
        <div>
          <h2 style="margin:0">5 Progressive Modules · ${s.grandTotal.toLocaleString()} Lessons &amp; Exercises</h2>
          <p class="caption" style="margin:2px 0 0">3,600 items per module (1,800 lessons + 1,800 interactive exercises) · ${activeLic ? '✅ <b>Full Paid Access Unlocked</b>' : '🆓 Free Trial previews 20L / 20Q — upgrade for all 18,000!'}</p>
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          ${Object.entries(LANG_DATA).map(([id, d]) => `<button class="gf-btn ${lsState.lang === id ? 'active' : ''}" data-act="lsLang" data-arg="${id}">${d.flag} ${d.name}</button>`).join('')}
        </div>
      </div>
    </div>

    <h2 class="sec-title">📚 Choose a Module (${L.flag} ${L.name})</h2>
    <div class="grid">${LANG_STUDIO_MODULES.map(m => `
      <button class="topic" style="border-top:5px solid ${m.color}" data-act="openLsMod" data-arg="${m.id}">
        <span class="big">${m.icon}</span>
        <b>Module ${m.num}: ${esc(m.name.split(':')[0])}</b>
        <small>${esc(m.desc)}</small>
        <span class="g-badge" style="position:static;margin-top:4px;background:${m.color}">3,600 items · ${m.split}/wk</span>
      </button>`).join('')}
    </div>

    <div class="card" style="margin-top:16px;overflow-x:auto">
      <h3 style="margin-top:0">📅 Weekly Practice Matrix (Suggested Split)</h3>
      <table class="stats-table" style="width:100%;border-collapse:collapse;font-size:.9rem">
        <thead><tr><th>Skill Area</th><th>Split</th><th>Core Exercise</th><th>Action</th></tr></thead>
        <tbody>${WEEKLY_PRACTICE_MATRIX.map(w => `
          <tr>
            <td><b>${esc(w.skill)}</b></td>
            <td><span class="disc-num">${w.split}</span></td>
            <td>${esc(w.exercise)}</td>
            <td><button class="btn primary" style="padding:4px 10px;font-size:.82rem" data-act="openLsMod" data-arg="${w.mod}">Open →</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function languageStudioModView() {
  const L = LANG_DATA[lsState.lang] || LANG_DATA.fr;
  const mod = LANG_STUDIO_MODULES.find(m => m.id === lsState.mod) || LANG_STUDIO_MODULES[0];
  const activeLic = typeof License !== 'undefined' && License.isActive();
  const items = LanguageStudio.getItems(lsState.lang, mod.id, lsState.kind);
  const perPage = 20;
  const pages = Math.ceil(items.length / perPage);
  const page = Math.min(Math.max(0, lsState.page), pages - 1);
  const slice = items.slice(page * perPage, page * perPage + perPage);

  // Interactive workbench tailored to each module!
  let labHtml = '';
  if (mod.id === 'foundations') {
    const drill = LanguageStudio.getItems(lsState.lang, 'foundations', 'exercise')[lsState.dictIdx % LANG_STUDIO_EXERCISES_PER_MOD];
    labHtml = `<div class="card" style="border-left:5px solid ${mod.color};margin-bottom:14px">
      <h3 style="margin-top:0">🎧 Interactive Dictation Drill (Listen &amp; Write #${(lsState.dictIdx % LANG_STUDIO_EXERCISES_PER_MOD) + 1})</h3>
      <p class="caption"><b>${esc(drill.tag)}:</b> ${esc(drill.prompt)}</p>
      <div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <button class="btn primary" data-act="lsSpeak" data-arg="${esc(drill.audioText)}" data-rate="0.95">🔊 Listen (Normal)</button>
        <button class="btn" data-act="lsSpeak" data-arg="${esc(drill.audioText)}" data-rate="0.62">🐢 Listen (Slow)</button>
        <button class="btn" data-act="lsNextDict">⏭ Next Drill</button>
      </div>
      ${_lsAccentBar(lsState.lang, 'ls-dict-inp')}
      <div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap">
        <input id="ls-dict-inp" class="type-inp" style="flex:1;min-width:220px" placeholder="Type exactly what you heard..." value="${esc(lsState.dictInput)}" />
        <button class="btn primary" data-act="lsCheckDict">Check Dictation ✅</button>
      </div>
      ${lsState.dictMsg ? `<div style="margin-top:8px;font-weight:700">${lsState.dictMsg}</div>` : ''}
    </div>`;
  } else if (mod.id === 'grammar') {
    const gItem = LanguageStudio.getItems(lsState.lang, 'grammar', 'exercise')[lsState.gramIdx % LANG_STUDIO_EXERCISES_PER_MOD];
    labHtml = `<div class="card" style="border-left:5px solid ${mod.color};margin-bottom:14px">
      <h3 style="margin-top:0">⚡ Rapid-Fire Conjugation &amp; Tense Drill (#${(lsState.gramIdx % LANG_STUDIO_EXERCISES_PER_MOD) + 1})</h3>
      <p><b>${esc(gItem.tag)}</b> — ${esc(gItem.q)}</p>
      <div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:8px">
        ${gItem.choices.map(c => `<button class="btn" data-act="lsPickGram" data-arg="${esc(c)}" data-ans="${esc(gItem.answer)}">${esc(c)}</button>`).join('')}
        <button class="btn" data-act="lsSpeak" data-arg="${esc(gItem.answer)}" data-rate="0.9">🔊 Hear Answer</button>
        <button class="btn" data-act="lsNextGram">⏭ Next Verb</button>
      </div>
      ${lsState.gramMsg ? `<div style="margin-top:8px;font-weight:700">${lsState.gramMsg}</div>` : ''}
    </div>`;
  } else if (mod.id === 'speaking') {
    const sp = LanguageStudio.getItems(lsState.lang, 'speaking', 'exercise')[lsState.dictIdx % LANG_STUDIO_EXERCISES_PER_MOD];
    const mm = Math.floor(lsState.monoSecs / 60), ss = String(lsState.monoSecs % 60).padStart(2, '0');
    labHtml = `<div class="card" style="border-left:5px solid ${mod.color};margin-bottom:14px">
      <h3 style="margin-top:0">🎙️ Shadowing &amp; 1–3 Min Monologue Studio</h3>
      <p><b>${esc(sp.tag)}:</b> ${esc(sp.body)}</p>
      <div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <button class="btn primary" data-act="lsSpeak" data-arg="${esc(sp.audioText)}" data-rate="0.95">🔊 Shadow (Normal)</button>
        <button class="btn" data-act="lsSpeak" data-arg="${esc(sp.audioText)}" data-rate="0.7">🐢 Shadow (Slow)</button>
        <button class="btn" data-act="lsNextDict">🎲 Random Prompt</button>
      </div>
      <div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap;align-items:center">
        <span class="disc-num" id="ls-mono-timer">⏱ ${mm}:${ss}</span>
        ${[60, 120, 180].map(sec => `<button class="gf-btn" data-act="lsMonoSet" data-arg="${sec}">${sec / 60} min</button>`).join('')}
        <button class="btn primary" data-act="lsMonoToggle">${lsState.monoRunning ? '⏸ Pause Timer' : '▶ Start Monologue'}</button>
        <button class="btn" data-act="lsRecToggle">${lsState.monoRecState === 'recording' ? '⏹ Stop Recording' : '🔴 Record Self'}</button>
      </div>
      ${lsState.monoAudioUrl ? `<div style="margin-top:8px"><audio controls src="${lsState.monoAudioUrl}" style="width:100%"></audio></div>` : ''}
    </div>`;
  } else if (mod.id === 'writing') {
    const wp = LanguageStudio.getItems(lsState.lang, 'writing', 'exercise')[lsState.dictIdx % LANG_STUDIO_EXERCISES_PER_MOD];
    const words = (lsState.writeText || '').trim().split(/\s+/).filter(Boolean).length;
    const checks = ['Draft written', 'Verb conjugations & tenses checked', 'Spelling & accents checked', 'Word choice & connectors refined'];
    labHtml = `<div class="card" style="border-left:5px solid ${mod.color};margin-bottom:14px">
      <h3 style="margin-top:0">✍️ Guided Writing &amp; Self-Editing Workbench</h3>
      <p><b>Prompt:</b> ${esc(wp.prompt)}</p>
      ${_lsAccentBar(lsState.lang, 'ls-write-box')}
      <textarea id="ls-write-box" rows="5" style="width:100%;padding:10px;border-radius:12px;border:2px solid #cbd5e1;font:inherit" placeholder="Write your 100–150 word paragraph in ${L.name}...">${esc(lsState.writeText)}</textarea>
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:6px">
        <span class="caption">Word count: <b id="ls-word-count">${words}</b> / 100–150 target</span>
        <button class="btn" data-act="lsNextDict">🎲 New Writing Prompt</button>
      </div>
      <div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:10px;margin-top:8px">
        ${checks.map((lbl, idx) => `<label style="font-size:.86rem;display:flex;align-items:center;gap:4px;cursor:pointer"><input type="checkbox" data-act="lsEditChk" data-arg="${idx}" ${lsState.editChecks[idx] ? 'checked' : ''} /> ${lbl}</label>`).join('')}
      </div>
    </div>`;
  } else {
    const rs = LanguageStudio.getItems(lsState.lang, 'reasoning', 'exercise')[lsState.dictIdx % LANG_STUDIO_EXERCISES_PER_MOD];
    labHtml = `<div class="card" style="border-left:5px solid ${mod.color};margin-bottom:14px">
      <h3 style="margin-top:0">🧠 Reasoning &amp; Discourse Marker Lab</h3>
      <p><b>${esc(rs.tag)}:</b> ${esc(rs.prompt)}</p>
      <div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:6px;margin-bottom:8px">
        ${L.reasoningMarkers.map(mk => `<span class="disc-num">${esc(mk)}</span>`).join('')}
        <button class="btn" data-act="lsSpeak" data-arg="${esc(rs.audioText)}" data-rate="0.95">🔊 Hear Statement</button>
        <button class="btn" data-act="lsNextDict">🎲 Next Challenge</button>
      </div>
      ${_lsAccentBar(lsState.lang, 'ls-write-box')}
      <textarea id="ls-write-box" rows="3" style="width:100%;padding:10px;border-radius:12px;border:2px solid #cbd5e1;font:inherit" placeholder="Explain WHY, compare pros/cons, or paraphrase using ${rs.marker}...">${esc(lsState.writeText)}</textarea>
    </div>`;
  }

  // Gate full list beyond Free Trial 20L / 20Q — render unlocked items as FULL Classroom Flip Cards!
  const cardsHtml = slice.map((it, idx) => {
    const absIdx = page * perPage + idx;
    const locked = !activeLic && absIdx >= 20;
    if (locked) {
      return `<div class="card disc-item locked-item"><div class="disc-item-head"><span class="disc-num">#${absIdx + 1}</span><b>🔒 ${esc(it.title)}</b></div><p class="caption">Full 3,600-item module access requires a paid plan. <button class="link-btn" data-act="nav" data-arg="licensingView">Unlock Full Access →</button></p></div>`;
    }
    let tableHtml = '';
    let commonMistake = 'Watch accent marks, gender/number agreement, and natural rhythm — read aloud 3 times slowly, then at normal speed.';
    let examples = [];
    if (mod.id === 'grammar') {
      const vObj = L.verbs[absIdx % L.verbs.length];
      tableHtml = `<table class="fc-table"><thead><tr><th>Tense / Mood</th><th>${esc(L.name)} Form</th><th>Usage</th></tr></thead><tbody>
        <tr><td>Present</td><td><b>${esc(vObj.present)}</b></td><td>Facts, habits, happening now</td></tr>
        <tr><td>Past</td><td><b>${esc(vObj.past)}</b></td><td>Completed or habitual past action</td></tr>
        <tr><td>Future</td><td><b>${esc(vObj.future)}</b></td><td>Upcoming plans &amp; predictions</td></tr>
        <tr><td>Conditional</td><td><b>${esc(vObj.cond)}</b></td><td>Polite requests &amp; “would” ideas</td></tr>
        <tr><td>Subjunctive / Imperative</td><td><b>${esc(vObj.subj)}</b></td><td>Commands, wishes, doubts, emotions</td></tr>
      </tbody></table>`;
      examples = [
        `Present in context: ${vObj.present} … (${L.sentences[0][0]})`,
        `Past shift: ${vObj.past} … (${L.sentences[2][0]})`,
        `Future shift: ${vObj.future} … (${L.sentences[3][0]})`,
        `Quiz Check: ${it.q} → Answer: ${it.answer}`
      ];
      commonMistake = `Do not translate English auxiliary verbs word-for-word when forming ${L.name} past or future tenses — match the subject pronoun and ${vObj.type} verb ending.`;
    } else if (mod.id === 'foundations') {
      const mp = L.minimalPairs[absIdx % L.minimalPairs.length];
      const conn = L.connectors.slice(0, 4).join(' · ');
      tableHtml = `<table class="fc-table"><thead><tr><th>Word A</th><th>Word B</th><th>Meaning Contrast</th></tr></thead><tbody><tr><td><b>${esc(mp[0])}</b></td><td><b>${esc(mp[1])}</b></td><td>${esc(mp[2])}</td></tr></tbody></table>`;
      examples = [
        `Audio target: “${it.audioText}” — listen normal, then slow.`,
        `Core connectors to practice: ${conn}`,
        `Dictation tip: write punctuation and accent marks carefully before checking.`
      ];
    } else if (mod.id === 'speaking') {
      examples = [
        `Shadowing round 1 (0.7× slow): imitate vowel shapes and stress.`,
        `Shadowing round 2 (0.95× normal): match natural cadence and breathing.`,
        `Monologue goal: speak 1–3 minutes continuously without stopping to translate.`
      ];
    } else if (mod.id === 'writing') {
      examples = [
        `Target length: 100–150 words using target connector “${it.marker || L.reasoningMarkers[0]}”.`,
        `Self-Editing Step 1 → Check every verb tense & conjugation.`,
        `Self-Editing Step 2 → Verify accents, capital letters, spelling & punctuation.`,
        `Self-Editing Step 3 → Upgrade repeated words with sharper vocabulary.`
      ];
    } else {
      examples = [
        `Discourse markers: ${L.reasoningMarkers.join(', ')}.`,
        `Cause & Effect frame: state your claim → add “${it.marker || L.reasoningMarkers[0]}” → justify with evidence.`,
        `Paraphrase check: restate the main idea in your own words without copying the exact sentence.`
      ];
    }
    return renderFlipCard({
      id: `fc-ls-${mod.id}-${absIdx}`,
      icon: mod.icon,
      badge: `#${absIdx + 1} · ${it.tag}`,
      title: it.title,
      accent: mod.color,
      hook: it.body.slice(0, 100) + (it.body.length > 100 ? '…' : ''),
      explanation: it.body,
      whyItMatters: `Mastering ${mod.name} in ${L.name} moves learners from passive recognition to confident speaking, accurate writing, and clear reasoning in real classrooms and conversations.`,
      tableHtml,
      examples,
      commonMistake,
      discussionPrompt: `Write or speak ONE original ${L.name} sentence using today's target pattern, then compare it with a partner or parent.`,
      audioText: it.audioText,
      audioLang: L.voice
    });
  }).join('');

  return `${topbar(`${mod.icon} M${mod.num}: ${esc(mod.name.split(':')[0])} (${L.flag})`, 'languageStudio')}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
      <div class="row" style="gap:6px">
        <button class="lvl-btn ${lsState.kind === 'lesson' ? 'active' : ''}" data-act="lsKind" data-arg="lesson">📘 Lessons (1,800)</button>
        <button class="lvl-btn ${lsState.kind === 'exercise' ? 'active' : ''}" data-act="lsKind" data-arg="exercise">🎯 Exercises (1,800)</button>
      </div>
      <div class="row" style="gap:6px">
        ${Object.entries(LANG_DATA).map(([id, d]) => `<button class="gf-btn ${lsState.lang === id ? 'active' : ''}" data-act="lsLang" data-arg="${id}">${d.flag}</button>`).join('')}
      </div>
    </div>
    ${labHtml}
    <div class="row page-bar" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
      <span class="caption">Showing ${page * perPage + 1}–${Math.min(items.length, (page + 1) * perPage)} of <b>${items.length.toLocaleString()}</b> (${mod.id} · ${lsState.kind}s)</span>
      <div class="row" style="gap:6px">
        <button class="btn" ${page === 0 ? 'disabled' : ''} data-act="lsPage" data-arg="${page - 1}">← Prev</button>
        <span class="caption">Page ${page + 1}/${pages}</span>
        <button class="btn" ${page >= pages - 1 ? 'disabled' : ''} data-act="lsPage" data-arg="${page + 1}">Next →</button>
      </div>
    </div>
    <div class="fcard-grid">${cardsHtml}</div>`;
}

function bindLangStudio() {
  const di = document.getElementById('ls-dict-inp');
  if (di) di.oninput = () => { lsState.dictInput = di.value; };
  const wb = document.getElementById('ls-write-box');
  if (wb) wb.oninput = () => {
    lsState.writeText = wb.value;
    const wc = document.getElementById('ls-word-count');
    if (wc) wc.textContent = wb.value.trim().split(/\s+/).filter(Boolean).length;
  };
}

function handleLangStudioAction(act, b) {
  const arg = b.dataset.arg;
  const L = LANG_DATA[lsState.lang] || LANG_DATA.fr;
  switch (act) {
    case 'lsLang': lsState.lang = arg; lsState.dictIdx = 0; lsState.gramIdx = 0; lsState.dictMsg = ''; lsState.gramMsg = ''; lsState.page = 0; render(); return true;
    case 'openLsMod': lsState.mod = arg; lsState.page = 0; lsState.dictMsg = ''; lsState.gramMsg = ''; go('languageStudioMod'); return true;
    case 'lsKind': lsState.kind = arg; lsState.page = 0; render(); return true;
    case 'lsPage': lsState.page = +arg; render(); window.scrollTo(0, 0); return true;
    case 'lsSpeak':
      if (typeof speak === 'function') speak(arg, L.voice, Number(b.dataset.rate) || 0.92);
      return true;
    case 'lsAccent': {
      const target = document.getElementById(b.dataset.target);
      if (target) {
        target.value += arg;
        target.dispatchEvent(new Event('input'));
        target.focus();
      }
      return true;
    }
    case 'lsNextDict':
      if (typeof License !== 'undefined' && !License.isActive() && !License.canStartExercise()) { go('licensingView'); return true; }
      lsState.dictIdx++; lsState.dictInput = ''; lsState.dictMsg = ''; render(); return true;
    case 'lsCheckDict': {
      if (typeof License !== 'undefined' && !License.canStartExercise()) { go('licensingView'); return true; }
      if (typeof License !== 'undefined') License.recordExerciseUse();
      const drill = LanguageStudio.getItems(lsState.lang, 'foundations', 'exercise')[lsState.dictIdx % LANG_STUDIO_EXERCISES_PER_MOD];
      const norm = s => String(s || '').trim().toLowerCase().replace(/[.,!?¿¡;:“”"']/g, '').replace(/\s+/g, ' ');
      const ok = norm(lsState.dictInput) === norm(drill.target);
      lsState.dictMsg = ok
        ? `✅ Exact match! “${drill.target}”`
        : `💡 Compare — You wrote: “${esc(lsState.dictInput || '(empty)')}” · Correct: “<b>${esc(drill.target)}</b>”`;
      render(); return true;
    }
    case 'lsPickGram': {
      if (typeof License !== 'undefined' && !License.canStartExercise()) { go('licensingView'); return true; }
      if (typeof License !== 'undefined') License.recordExerciseUse();
      const ok = arg === b.dataset.ans;
      lsState.gramMsg = ok ? `✅ Correct! “${esc(arg)}”` : `❌ Not quite — Correct form: <b>${esc(b.dataset.ans)}</b>`;
      render(); return true;
    }
    case 'lsNextGram': lsState.gramIdx++; lsState.gramMsg = ''; render(); return true;
    case 'lsMonoSet':
      if (lsState.monoTimer) { clearInterval(lsState.monoTimer); lsState.monoTimer = null; }
      lsState.monoRunning = false; lsState.monoSecs = +arg; render(); return true;
    case 'lsMonoToggle':
      if (lsState.monoRunning) {
        clearInterval(lsState.monoTimer); lsState.monoTimer = null; lsState.monoRunning = false;
      } else {
        lsState.monoRunning = true;
        lsState.monoTimer = setInterval(() => {
          if (lsState.monoSecs > 0) {
            lsState.monoSecs--;
            const el = document.getElementById('ls-mono-timer');
            if (el) el.textContent = `⏱ ${Math.floor(lsState.monoSecs / 60)}:${String(lsState.monoSecs % 60).padStart(2, '0')}`;
          } else {
            clearInterval(lsState.monoTimer); lsState.monoTimer = null; lsState.monoRunning = false;
            if (typeof Avatar !== 'undefined') Avatar.react('cheer', 'Awesome monologue! Stop recording and listen back to spot any tense or pronunciation tips.', true);
          }
        }, 1000);
      }
      render(); return true;
    case 'lsRecToggle':
      if (lsState.monoRecState === 'recording' && _monoMediaRec) {
        _monoMediaRec.stop(); lsState.monoRecState = 'idle'; render(); return true;
      }
      if (typeof navigator !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
          _monoChunks = [];
          _monoMediaRec = new MediaRecorder(stream);
          _monoMediaRec.ondataavailable = ev => { if (ev.data.size > 0) _monoChunks.push(ev.data); };
          _monoMediaRec.onstop = () => {
            const blob = new Blob(_monoChunks, { type: 'audio/webm' });
            lsState.monoAudioUrl = URL.createObjectURL(blob);
            stream.getTracks().forEach(t => t.stop());
            render();
          };
          _monoMediaRec.start(); lsState.monoRecState = 'recording'; render();
        }).catch(() => { alert('Microphone permission was denied. You can still practice aloud with the timer!'); });
      } else {
        alert('Microphone recording is unavailable in this browser. Practice speaking aloud with the countdown timer!');
      }
      return true;
    case 'lsEditChk': lsState.editChecks[+arg] = !!b.checked; return true;
  }
  return false;
}
