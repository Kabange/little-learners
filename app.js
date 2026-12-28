// ===== Little Learners — main app =====
const STORE_KEY = 'littleLearners.v1';
const AVATARS = ['🦁', '🐯', '🐼', '🦊', '🐸', '🐵', '🦄', '🐙', '🐧', '🐨', '🦖', '🐬'];
const PRAISE = ['Awesome!', 'Great job!', 'You got it!', 'Super star!', 'Brilliant!', 'Fantastic!', 'Way to go!', 'Amazing!'];
const ENCOURAGE = ['Oops! Try again!', 'Almost! Have another go!', 'Not quite — you can do it!'];

let state = load();
let screen = { name: 'licensingView' };
let quiz = null;

// Interactive math lab state
let mtState = { r: 3, c: 4, start: 1, end: 10, range: '1-10', hide: false, revealed: new Set() };
let divState = { dividend: 24, divisor: 4, start: 1, end: 30, range: '1-30', exactOnly: false, hide: false, revealed: new Set() };
let sciDiscState = { id: 'biology', page: 0, query: '' };
let oeNum = 7;
let prNum = 12;
let gradeFilter = 'all'; // 'all' | '1–2' | '3–6' | 'age12' (age12 ONLY used inside Math!)
let activeLevel = null; // null = auto per profile, or explicit 1 (Easy) | 2 (Medium) | 3 (Difficult)

function matchesGrade(item) {
  if (gradeFilter === 'all' || gradeFilter === 'age12') return true;
  return (item.grade || '1–2') === gradeFilter;
}
function gradeFilterBar(includeAge12 = false) {
  const showA12 = includeAge12;
  const cur = !showA12 && gradeFilter === 'age12' ? 'all' : gradeFilter;
  return `<div class="grade-filter" role="group" aria-label="Filter by grade">
    <button class="gf-btn ${cur === 'all' ? 'active' : ''}" data-act="setGrade" data-arg="all">All Grades (1–6)</button>
    <button class="gf-btn ${cur === '1–2' ? 'active' : ''}" data-act="setGrade" data-arg="1–2">🌱 Grades 1–2</button>
    <button class="gf-btn ${cur === '3–6' ? 'active' : ''}" data-act="setGrade" data-arg="3–6">🚀 Grades 3–6</button>
    ${showA12 ? `<button class="gf-btn a12-tab ${cur === 'age12' ? 'active' : ''}" data-act="setGrade" data-arg="age12">🎓 Age 12+ (Algebra &amp; Analysis)</button>` : ''}
  </div>`;
}
function levelSelectorBar() {
  const cur = activeLevel || (kid() ? defaultLevel(kid().age) : 2);
  return `<div class="level-bar" role="group" aria-label="Select difficulty level">
    <span class="lvl-lbl">Difficulty:</span>
    <button class="lvl-btn easy ${cur === 1 ? 'active' : ''}" data-act="setDiff" data-arg="1">🌱 Easy</button>
    <button class="lvl-btn med ${cur === 2 ? 'active' : ''}" data-act="setDiff" data-arg="2">🌿 Medium</button>
    <button class="lvl-btn hard ${cur === 3 ? 'active' : ''}" data-act="setDiff" data-arg="3">🔥 Difficult</button>
  </div>`;
}
function gBadge(item) {
  return item.grade === '3–6' ? '<span class="g-badge">Grades 3–6</span>' : '';
}

function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { profiles: [], sound: true }; }
  catch { return { profiles: [], sound: true }; }
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
const kid = () => {
  const real = state.profiles.find(p => p.id === state.current);
  if (real) return real;
  if (typeof isParentVerified === 'function' && isParentVerified()) {
    return { id: '__parent__', name: state.parentSession.id, age: state.parentSession.age, avatar: '👨‍👩‍👧', stars: 0, levels: {}, stats: {}, stickers: [], doneEx: {} };
  }
  return null;
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Speech & sounds (with Chrome/Edge fix & voice fallback) ----------
let voices = [];
let speechTimer = null;
let lastSpeechFallback = false;

function loadVoices() {
  if (!window.speechSynthesis) return [];
  const list = speechSynthesis.getVoices();
  if (list && list.length) voices = list;
  return voices;
}
if (window.speechSynthesis) {
  loadVoices();
  speechSynthesis.onvoiceschanged = () => {
    loadVoices();
    if (screen.name === 'flashcards' || screen.name === 'langTopics') {
      const el = document.getElementById('voice-status');
      if (el && screen.lang) {
        const L = LANGUAGES.find(l => l.id === screen.lang);
        if (L) el.outerHTML = voiceStatusBadge(L);
      }
    }
  };
}

function cleanSpeechText(text) {
  return String(text || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/…/g, '')
    .replace(/\.{2,}/g, '')
    .replace(/’/g, "'")
    .replace(/[“”"]/g, '')
    .replace(/[¿¡]/g, '')
    .replace(/Œ/g, 'Oe')
    .replace(/œ/g, 'oe')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/−/g, ' minus ')
    .replace(/=/g, ' equals ')
    .replace(/→/g, ', then ')
    .replace(/—|–/g, ', ')
    .replace(/·/g, ', ')
    .replace(/&/g, ' and ')
    .replace(/\bQ&A\b/gi, 'questions and answers')
    .replace(/\be\.g\./gi, 'for example')
    .replace(/\bvs\./gi, 'versus')
    .replace(/\betc\./gi, 'and so on')
    .replace(/\s+([?!.,;:])/g, '$1')
    .replace(/,\s*,+/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
}

function isChildGirlVoice(v) {
  if (!v) return false;
  return /\bana\b|maisie|\bkid\b|child|girl|young/i.test(v.name || '');
}

function isChildBoyVoice(v) {
  if (!v) return false;
  return /\bboy\b|young boy|kid boy|junior|youth|tommy|timmy|\bliam\b|\bnoah\b|\btheo\b|\blucas\b|steffan|robbie|alfie|archie/i.test(v.name || '');
}

function isBrightFemaleVoice(v) {
  if (!v) return false;
  return isChildGirlVoice(v) || /aria|emma|ava|jenny|libby|sonia|samantha|karen|moira|tessa|zira|hazel|google us english|female/i.test(v.name || '');
}

function findBestChildGirlVoice() {
  const list = loadVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  if (!list.length) return null;
  const score = v => {
    let s = 0;
    const vl = v.lang.toLowerCase().replace('_', '-');
    const vn = (v.name || '').toLowerCase();
    if (vl === 'en-us') s += 45;
    if (/\bana\b/.test(vn)) s += 260; // Microsoft Ana Natural = real young girl voice
    if (/maisie/.test(vn)) s += 210; // Microsoft Maisie Natural = young British girl voice
    if (/\bkid\b|child|girl|young/.test(vn)) s += 190;
    if (/natural|neural|online|enhanced|premium|siri|wavenet|studio/.test(vn)) s += 140;
    if (/aria|emma|ava|jenny|libby|sonia|samantha|karen|moira|tessa/.test(vn)) s += 65;
    if (/google/.test(vn)) s += 25;
    if (/david|guy|andrew|brian|christopher|eric|daniel|ryan|mark|george|\bmale\b/.test(vn)) s -= 200;
    if (/desktop|espeak|festival/.test(vn)) s -= 30;
    return s;
  };
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}

function findBestChildBoyVoice() {
  const list = loadVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  if (!list.length) return null;
  const score = v => {
    let s = 0;
    const vl = v.lang.toLowerCase().replace('_', '-');
    const vn = (v.name || '').toLowerCase();
    if (vl === 'en-us') s += 45;
    if (isChildBoyVoice(v)) s += 250; // Real young-boy voices first
    if (/natural|neural|online|enhanced|premium|siri|wavenet|studio/.test(vn)) s += 140;
    if (/andrew|brian|guy|eric|christopher|davis|tony|jason|ryan|daniel|sam|ollie|alfie|jacob/.test(vn)) s += 75;
    if (/google uk english male|google/.test(vn)) s += 25;
    if (/\bana\b|maisie|aria|emma|ava|jenny|libby|sonia|samantha|karen|moira|tessa|zira|hazel|female/.test(vn)) s -= 200;
    if (/desktop|espeak|festival/.test(vn)) s -= 30;
    return s;
  };
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}

function findBestYoungAdultFemaleVoice() {
  const list = loadVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  if (!list.length) return null;
  const gPref = (typeof getActiveGuide === 'function' && getActiveGuide() && getActiveGuide().gender === 'girl' && getActiveGuide().voice)
    ? String(getActiveGuide().voice.prefer || '').toLowerCase() : '';
  const score = v => {
    let s = 0;
    const vl = v.lang.toLowerCase().replace('_', '-');
    const vn = (v.name || '').toLowerCase();
    if (vl === 'en-us') s += 45;
    if (/natural|neural|online|enhanced|premium|wavenet|studio|siri/.test(vn)) s += 260;
    if (gPref && vn.includes(gPref)) s += 140;
    if (/aria|ava|emma|jenny|libby|sonia|samantha|karen|moira|tessa|serena|michelle|nancy|sara/.test(vn)) s += 95;
    if (/google us english|google uk english female/.test(vn)) s += 60;
    if (/david|mark|guy|andrew|brian|christopher|eric|daniel|ryan|george|davis|tony|jason|\bmale\b/.test(vn)) s -= 300;
    if (/\bana\b|maisie|kid|child/.test(vn)) s -= 90;
    if (/desktop|sapi|espeak|festival|pico|rhvoice/.test(vn)) s -= 250;
    return s;
  };
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}

function findBestYoungAdultMaleVoice() {
  const list = loadVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  if (!list.length) return null;
  const gPref = (typeof getActiveGuide === 'function' && getActiveGuide() && getActiveGuide().gender === 'boy' && getActiveGuide().voice)
    ? String(getActiveGuide().voice.prefer || '').toLowerCase() : '';
  const score = v => {
    let s = 0;
    const vl = v.lang.toLowerCase().replace('_', '-');
    const vn = (v.name || '').toLowerCase();
    if (vl === 'en-us') s += 45;
    if (/natural|neural|online|enhanced|premium|wavenet|studio|siri/.test(vn)) s += 260;
    if (gPref && vn.includes(gPref)) s += 140;
    if (/andrew|brian|guy|eric|christopher|davis|tony|jason|ryan|daniel|roger|steffan|sam/.test(vn)) s += 95;
    if (/google uk english male|google us english male/.test(vn)) s += 60;
    if (/\bana\b|maisie|aria|emma|ava|jenny|libby|sonia|samantha|karen|moira|tessa|zira|hazel|female/.test(vn)) s -= 300;
    if (/kid|child|young boy/.test(vn)) s -= 90;
    if (/desktop|sapi|espeak|festival|pico|rhvoice/.test(vn)) s -= 250;
    return s;
  };
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}

function getGirl18yoSettings(v) {
  // Always keep natural 1.00 pitch to eliminate robotic distortion on all engines.
  return { rate: (v && isNaturalVoice(v)) ? 0.94 : 0.92, pitch: 1.00 };
}

function getBoy18yoSettings(v) {
  return { rate: (v && isNaturalVoice(v)) ? 0.94 : 0.92, pitch: 1.00 };
}

function findVoiceFor(lang, preferBoy) {
  const list = loadVoices();
  if (!list.length) return null;
  const lc = (lang || 'en-US').toLowerCase().replace('_', '-');
  const base = lc.slice(0, 2);

  // Respect saved custom guide voice for English
  if (base === 'en' && state) {
    const savedName = preferBoy ? state.voiceBoy : state.voiceGirl;
    if (savedName) {
      const custom = list.find(v => v.name === savedName);
      if (custom) return custom;
    }
    if (preferBoy === false) {
      const f = findBestYoungAdultFemaleVoice();
      if (f) return f;
    }
    if (preferBoy === true) {
      const m = findBestYoungAdultMaleVoice();
      if (m) return m;
    }
  }

  const matching = list.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(base));
  if (!matching.length) return null;

  const femNames = /denise|eloise|julie|hortense|celine|vivienne|amélie|amelie|elvira|dalia|paloma|helena|sabina|lucia|paulina|elsa|isabella|alice|katja|amala|hedda|vicki|anna|aria|ava|emma|jenny|samantha|karen|moira|tessa|female/;
  const maleNames = /henri|remy|alain|paul|thomas|alvaro|jorge|pablo|diego|giuseppe|cosimo|luca|conrad|killian|stefan|markus|florian|andrew|brian|guy|eric|christopher|davis|tony|jason|ryan|daniel|male/;

  const score = v => {
    let s = 0;
    const vl = v.lang.toLowerCase().replace('_', '-');
    const vn = (v.name || '').toLowerCase();
    if (vl === lc) s += 45;
    if (/natural|neural|online|enhanced|premium|wavenet|studio|siri/.test(vn)) s += 260;
    if (/google/.test(vn)) s += 70;
    if (/desktop|sapi|espeak|festival|pico|rhvoice/.test(vn)) s -= 250;
    if (preferBoy === true) {
      if (maleNames.test(vn)) s += 120;
      if (femNames.test(vn)) s -= 180;
    } else if (preferBoy === false) {
      if (femNames.test(vn)) s += 120;
      if (maleNames.test(vn)) s -= 180;
    }
    return s;
  };
  return matching.slice().sort((a, b) => score(b) - score(a))[0];
}

function isNaturalVoice(v) {
  if (!v) return false;
  return /natural|neural|online|enhanced|premium|siri|wavenet|studio|google/i.test(v.name || '');
}

function openVoiceModal() {
  const existing = document.getElementById('voice-modal');
  if (existing) existing.remove();
  const list = loadVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  const isBoy = state.guide === 'boy';
  const curVoice = findVoiceFor('en-US', isBoy);
  const savedName = isBoy ? state.voiceBoy : state.voiceGirl;
  const boyTune = getBoy18yoSettings(curVoice);
  const girlTune = getGirl18yoSettings(curVoice);
  const activeTune = isBoy ? boyTune : girlTune;
  const curRate = Number(isBoy ? (state.voiceRateBoy || state.voiceRate || boyTune.rate) : (state.voiceRateGirl || girlTune.rate));
  const curPitch = Number(isBoy ? (state.voicePitchBoy || state.voicePitch || boyTune.pitch) : (state.voicePitchGirl || girlTune.pitch));
  const hasNatural = list.some(isNaturalVoice);

  const opts = list
    .slice()
    .sort((a, b) => (isNaturalVoice(b) ? 1 : 0) - (isNaturalVoice(a) ? 1 : 0) || a.name.localeCompare(b.name))
    .map(v => {
      const sel = (savedName ? v.name === savedName : (curVoice && v.name === curVoice.name)) ? 'selected' : '';
      const badge = isNaturalVoice(v) ? '⭐ ' : '';
      return `<option value="${esc(v.name)}" ${sel}>${badge}${esc(v.name)} (${esc(v.lang)})</option>`;
    }).join('');

  const m = document.createElement('div');
  m.id = 'voice-modal';
  m.className = 'vm-backdrop';
  m.innerHTML = `<div class="vm-card vm-wide" role="dialog" aria-label="Guide Voice Settings">
    <div class="vm-head">
      <h2>🎙️ Guide Voice Studio</h2>
      <button class="icon-btn mini-say" id="vm-close" aria-label="Close">✕</button>
    </div>
    <p class="vm-sub">Active Guide: <b>${isBoy ? '🧑' : '👩'} ${esc((typeof getActiveGuide === 'function' ? getActiveGuide().name : (isBoy ? 'Leo' : 'Maya')))} (Age ${(typeof getActiveGuide === 'function' ? getActiveGuide().age : 18)})</b></p>
    <div class="vm-presets">
      <button class="btn vm-preset-btn vm-preset-boy" id="vm-boy18" type="button">
        🧑 Male 18+ Guides (10)
      </button>
      <button class="btn vm-preset-btn" id="vm-girl18" type="button">
        👩 Female 18+ Guides (10)
      </button>
    </div>
    <button class="btn" id="vm-open-gallery" type="button" style="width:100%;margin-bottom:8px">👥 Browse All 20 Guide Portraits (5W+5B Girls · 5W+5B Boys)</button>
    <details class="vs-voice-grid-wrap" style="margin:6px 0 8px">
      <summary style="cursor:pointer;font-weight:800;font-size:.9rem;color:#475569">🎧 Quick Voice Profiles (10 Women + 10 Men, Age 18+)</summary>
      <div class="vp-grid">${(typeof VOICE_PRESETS !== 'undefined' ? VOICE_PRESETS : []).map(vp => `<button type="button" class="vp-chip ${vp.gender === 'boy' ? 'm' : 'f'}" data-vp-id="${vp.id}">${vp.gender === 'boy' ? '🧑' : '👩'} <b>${esc(vp.prefer)}</b><small>${esc(vp.tone)} · ${vp.rate}×</small></button>`).join('')}</div>
    </details>
    <div id="vs-panel" class="vs-panel"></div>
    <details class="vs-fallback-details" style="margin-top:12px" open>
      <summary style="cursor:pointer;font-weight:800;font-size:.9rem;color:#475569">⚙️ Browser / OS Voice Settings (Natural Young Adult)</summary>
      ${hasNatural
        ? `<div class="voice-status ok" style="margin-top:8px">⭐ Natural young-adult voices detected — matched cleanly to Age 18!</div>`
        : `<div class="voice-status ok" style="margin-top:8px">🔊 Using installed desktop voice (${esc(curVoice ? curVoice.name : 'Default')}) at natural Age 18 pitch. Open in <b>Microsoft Edge</b> for even smoother Neural voices (<i>Andrew / Aria / Ava</i>)!</div>`}
      <label class="vm-field">Voice
        <select id="vm-select">${opts || '<option>Default browser voice</option>'}</select>
      </label>
      <label class="vm-field">Speed: <b id="vm-rate-val">${curRate.toFixed(2)}×</b>
        <input id="vm-rate" type="range" min="0.80" max="1.15" step="0.02" value="${curRate}">
      </label>
      <label class="vm-field">Pitch (keep near ${activeTune.pitch.toFixed(2)} for natural Age 18 voice): <b id="vm-pitch-val">${curPitch.toFixed(2)}</b>
        <input id="vm-pitch" type="range" min="0.85" max="1.25" step="0.01" value="${curPitch}">
      </label>
      <div class="row">
        <button class="btn" id="vm-test">▶ Test Voice</button>
        <button class="btn primary" id="vm-save">Save ✅</button>
      </div>
    </details>
  </div>`;
  document.body.appendChild(m);

  const studioEl = m.querySelector('#vs-panel');
  if (typeof VoiceStudio !== 'undefined') VoiceStudio.renderStudioSection(isBoy ? 'boy' : 'girl', studioEl);

  const closeModal = () => {
    if (typeof VoiceStudio !== 'undefined') { VoiceStudio.stopRecording(); VoiceStudio.stopAudio(); }
    m.remove();
  };
  const galBtn = m.querySelector('#vm-open-gallery');
  if (galBtn) galBtn.onclick = () => { closeModal(); if (typeof openGuidePickerModal === 'function') openGuidePickerModal('all'); };
  m.querySelectorAll('[data-vp-id]').forEach(btn => {
    btn.onclick = () => {
      const vp = (typeof VOICE_PRESETS !== 'undefined' ? VOICE_PRESETS : []).find(x => x.id === btn.dataset.vpId);
      if (!vp) return;
      const allV = loadVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      const matched = allV.find(v => v.name.toLowerCase().includes(vp.prefer.toLowerCase())) || (vp.gender === 'boy' ? findBestYoungAdultMaleVoice() : findBestYoungAdultFemaleVoice());
      state.guide = vp.gender;
      state.guideId = vp.guideId;
      if (vp.gender === 'boy') { state.voiceBoy = matched ? matched.name : ''; state.voiceRateBoy = vp.rate; state.voicePitchBoy = vp.pitch; }
      else { state.voiceGirl = matched ? matched.name : ''; state.voiceRateGirl = vp.rate; state.voicePitchGirl = vp.pitch; }
      if (matched) m.querySelector('#vm-select').value = matched.name;
      m.querySelector('#vm-rate').value = vp.rate;
      m.querySelector('#vm-rate-val').textContent = vp.rate.toFixed(2) + '×';
      m.querySelector('#vm-pitch').value = vp.pitch;
      m.querySelector('#vm-pitch-val').textContent = vp.pitch.toFixed(2);
      save();
      if (typeof Avatar !== 'undefined') Avatar.renderDock();
      speak(`Hi! I am ${vp.guideName}, your ${vp.tone} learning guide. Let us explore together!`, 'en-US', vp.rate, undefined, { gesture: 'wave', voiceName: matched ? matched.name : '', pitch: vp.pitch, isBoy: vp.gender === 'boy' });
    };
  });
  m.querySelector('#vm-close').onclick = closeModal;
  m.onclick = e => { if (e.target === m) closeModal(); };
  m.querySelector('#vm-rate').oninput = e => { m.querySelector('#vm-rate-val').textContent = Number(e.target.value).toFixed(2) + '×'; };
  m.querySelector('#vm-pitch').oninput = e => { m.querySelector('#vm-pitch-val').textContent = Number(e.target.value).toFixed(2); };
  m.querySelector('#vm-boy18').onclick = () => {
    const best = findBestYoungAdultMaleVoice();
    const tune = getBoy18yoSettings(best);
    if (best) m.querySelector('#vm-select').value = best.name;
    m.querySelector('#vm-rate').value = tune.rate;
    m.querySelector('#vm-rate-val').textContent = tune.rate.toFixed(2) + '×';
    m.querySelector('#vm-pitch').value = tune.pitch;
    m.querySelector('#vm-pitch-val').textContent = tune.pitch.toFixed(2);
    state.guide = 'boy';
    state.voiceBoy = best ? best.name : '';
    state.voiceRateBoy = tune.rate;
    state.voicePitchBoy = tune.pitch;
    save();
    if (typeof Avatar !== 'undefined') Avatar.renderDock();
    if (typeof VoiceStudio !== 'undefined') {
      VoiceStudio.renderStudioSection('boy', studioEl);
      VoiceStudio.tryPlayForScreen('boy', (typeof screen !== 'undefined' && screen.name) || 'home', 'wave').then(src => {
        if (!src) speak("Hey! I am Leo, your 18-year-old learning guide! Ready to explore Math, Science, Reading, and Languages together?", 'en-US', tune.rate, undefined, { gesture: 'wave', voiceName: best ? best.name : '', pitch: tune.pitch, isBoy: true });
      });
    }
  };
  m.querySelector('#vm-girl18').onclick = () => {
    const best = findBestYoungAdultFemaleVoice();
    const tune = getGirl18yoSettings(best);
    if (best) m.querySelector('#vm-select').value = best.name;
    m.querySelector('#vm-rate').value = tune.rate;
    m.querySelector('#vm-rate-val').textContent = tune.rate.toFixed(2) + '×';
    m.querySelector('#vm-pitch').value = tune.pitch;
    m.querySelector('#vm-pitch-val').textContent = tune.pitch.toFixed(2);
    state.guide = 'girl';
    state.voiceGirl = best ? best.name : '';
    state.voiceRateGirl = tune.rate;
    state.voicePitchGirl = tune.pitch;
    save();
    if (typeof Avatar !== 'undefined') Avatar.renderDock();
    if (typeof VoiceStudio !== 'undefined') {
      VoiceStudio.renderStudioSection('girl', studioEl);
      VoiceStudio.tryPlayForScreen('girl', (typeof screen !== 'undefined' && screen.name) || 'home', 'wave').then(src => {
        if (!src) speak("Hi! I am Maya, your 18-year-old learning guide! Let us explore Math, Science, Reading, and Languages together!", 'en-US', tune.rate, undefined, { gesture: 'wave', voiceName: best ? best.name : '', pitch: tune.pitch, isBoy: false });
      });
    }
  };
  m.querySelector('#vm-test').onclick = () => {
    const selName = m.querySelector('#vm-select').value;
    const testRate = Number(m.querySelector('#vm-rate').value);
    const testPitch = Number(m.querySelector('#vm-pitch').value);
    const curIsBoy = state.guide === 'boy';
    const line = curIsBoy
      ? 'Hey! I am Leo, your 18-year-old learning guide! Ready to explore Math, Science, Reading, and Languages together?'
      : 'Hi! I am Maya, your 18-year-old learning guide! Let us explore Math, Science, Reading, and Languages together!';
    speak(line, 'en-US', testRate, undefined, {
      gesture: 'wave',
      voiceName: selName,
      pitch: testPitch,
      isBoy: curIsBoy
    });
  };
  m.querySelector('#vm-save').onclick = () => {
    const selName = m.querySelector('#vm-select').value;
    const r = Number(m.querySelector('#vm-rate').value);
    const p = Number(m.querySelector('#vm-pitch').value);
    if (state.guide === 'boy') {
      state.voiceBoy = selName;
      state.voiceRateBoy = r;
      state.voicePitchBoy = p;
    } else {
      state.voiceGirl = selName;
      state.voiceRateGirl = r;
      state.voicePitchGirl = p;
    }
    save();
    m.remove();
    if (typeof Avatar !== 'undefined') Avatar.renderDock();
  };
}

function splitSentences(text) {
  const clean = cleanSpeechText(text);
  if (clean.length <= 160) return clean ? [clean] : [];
  const parts = clean.match(/[^.!?]+[.!?]*/g) || [clean];
  return parts.map(p => p.trim()).filter(Boolean);
}

function voiceStatusBadge(L) {
  if (!window.speechSynthesis) return `<div id="voice-status" class="voice-status warn">🔇 Audio speech is not supported in this browser — use the phonetic hints below.</div>`;
  const v = findVoiceFor(L.voice);
  if (v) return `<div id="voice-status" class="voice-status ok">🔊 ${esc(L.name)} voice ready (${esc(v.name.slice(0, 32))})</div>`;
  return `<div id="voice-status" class="voice-status warn">ℹ️ No ${esc(L.name)} voice pack installed on this device — speaking fallback audio &amp; showing pronunciation guide.</div>`;
}

// Helpful phonetic hints for tricky words & phrases when a native voice is missing
const PHONETIC_HINTS = {
  // French
  'Bonjour': 'bohn-ZHOOR', 'Au revoir': 'oh ruh-VWAHR', 'S’il te plaît': 'seel tuh PLEH',
  'Merci': 'mehr-SEE', 'Oui': 'WEE', 'Non': 'NOHN', 'Bonne nuit': 'bohn NWEE',
  'Pardon': 'par-DOHN', 'Je t’aime': 'zhuh TEHM', 'Œuf': 'UHF', 'Éléphant': 'ay-lay-FAHN',
  'Sœur': 'SUHR', 'Cœur': 'KUHR', 'Chien': 'shee-EHN', 'Chat': 'SHAH', 'Oiseau': 'wah-ZOH',
  'Poisson': 'pwah-SOHN', 'Cheval': 'shuh-VAHL', 'Pomme': 'POHM', 'Eau': 'OH',
  'Fromage': 'froh-MAHZH', 'Glace': 'GLAHS', 'École': 'ay-KOHL', 'Étoile': 'ay-TWAHL',
  'Aéroport': 'ah-ay-roh-POR', 'Bibliothèque': 'bee-blee-oh-TEHK', 'Hôpital': 'oh-pee-TAHL',
  'Comment ça va ?': 'koh-mahn sah VAH?', 'Je m’appelle…': 'zhuh mah-PEHL',
  'Quelle heure est-il ?': 'kehl uhr eh-TEEL?', 'De l’eau, s’il vous plaît': 'duh LOH seel voo PLEH',
  'Je ne comprends pas': 'zhuh nuh kohm-prahn PAH', 'Enchanté': 'ahn-shahn-TAY',
  'Où est le parc ?': 'oo eh luh PARK?', 'À demain !': 'ah duh-MEHN!',
  // Spanish
  'Hola': 'OH-lah', 'Adiós': 'ah-DYOHS', 'Por favor': 'por fah-VOR', 'Gracias': 'GRAH-syahs',
  'Sí': 'SEE', 'Buenos días': 'BWEH-nohs DEE-ahs', 'Buenas noches': 'BWEH-nahs NOH-chehs',
  'Lo siento': 'loh SYEHN-toh', 'Te quiero': 'teh KYEH-roh', 'Pájaro': 'PAH-hah-roh',
  'Corazón': 'koh-rah-SOHN', 'Lápiz': 'LAH-pees', '¿Cómo estás?': 'KOH-moh ehs-TAHS?',
  'Me llamo…': 'meh YAH-moh', '¿Qué hora es?': 'keh OH-rah ehs?',
  'No entiendo': 'noh ehn-TYEHN-doh', 'Mucho gusto': 'MOO-choh GOOS-toh',
  '¿Dónde está el parque?': 'DOHN-deh ehs-TAH ehl PAR-keh?', '¡Hasta mañana!': 'AHS-tah mahn-YAH-nah!',
  // Italian
  'Ciao': 'CHOW', 'Arrivederci': 'ah-ree-veh-DEHR-chee', 'Per favore': 'pehr fah-VOH-reh',
  'Grazie': 'GRAHT-syeh', 'Sì': 'SEE', 'Buongiorno': 'bwohn-JOR-noh', 'Buonanotte': 'bwoh-nah-NOHT-teh',
  'Scusa': 'SKOO-zah', 'Ti amo': 'tee AH-moh', 'Uccello': 'oo-CHEHL-loh', 'Pesce': 'PEH-sheh',
  'Formaggio': 'for-MAHD-joh', 'Gelato': 'jeh-LAH-toh', 'Come stai?': 'KOH-meh STY?',
  'Mi chiamo…': 'mee KYAH-moh', 'Che ore sono?': 'keh OH-reh SOH-noh?',
  'Non capisco': 'nohn kah-PEES-koh', 'Dov’è il parco?': 'doh-VEH eel PAR-koh?', 'A domani!': 'ah doh-MAH-nee!',
  // German
  'Hallo': 'HAH-loh', 'Tschüss': 'CHOOS', 'Bitte': 'BIT-tuh', 'Danke': 'DAHN-kuh',
  'Ja': 'YAH', 'Nein': 'NINE', 'Guten Morgen': 'GOO-ten MOR-gen', 'Gute Nacht': 'GOO-tuh NAHKT',
  'Entschuldigung': 'ehnt-SHOOL-dee-goong', 'Ich hab dich lieb': 'ikh hahp dikh LEEP',
  'Fünf': 'FUENF', 'Grün': 'GRUEN', 'Weiß': 'VICE', 'Löwe': 'LUH-vuh', 'Käse': 'KEH-zuh',
  'Wie geht es dir?': 'vee GAYT ehs deer?', 'Ich heiße…': 'ikh HY-suh',
  'Wie spät ist es?': 'vee SHPAYT ist ehs?', 'Ich verstehe nicht': 'ikh fehr-SHTAY-uh nikht',
  'Freut mich': 'FROYT mikh', 'Wo ist der Park?': 'voh ist dehr PARK?', 'Bis morgen!': 'bis MOR-gen!'
};

function getPhonetic(word) {
  return PHONETIC_HINTS[word] || '';
}

let speechQueueId = 0;

function cancelSpeech() {
  speechQueueId++;
  if (speechTimer) { clearTimeout(speechTimer); speechTimer = null; }
  try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch { /* ignore */ }
  if (typeof Avatar !== 'undefined') Avatar.stopTalking();
}

function speak(text, lang = 'en-US', rate, fallbackText, opts = {}) {
  if (!state.sound || !window.speechSynthesis || !text) return;
  const cleaned = cleanSpeechText(text);
  if (!cleaned) return;

  cancelSpeech();
  const myId = speechQueueId;
  const isBoy = (state && state.guide === 'boy');
  const chunks = splitSentences(cleaned);
  if (!chunks.length) return;

  // Short delay avoids Chrome/Edge silently dropping speak() right after cancel()
  speechTimer = setTimeout(() => {
    if (myId !== speechQueueId) return;
    try { if (speechSynthesis.paused) speechSynthesis.resume(); } catch { /* ignore */ }

    const base = (lang || 'en-US').toLowerCase().slice(0, 2);
    const useBoy = opts.isBoy !== undefined ? opts.isBoy : isBoy;
    const allVoices = loadVoices();
    const overrideVoice = opts.voiceName ? allVoices.find(x => x.name === opts.voiceName) : null;
    const v = overrideVoice || findVoiceFor(lang, useBoy);
    const useFallback = !v && base !== 'en' && !!fallbackText;
    const queue = useFallback ? [fallbackText] : chunks;
    lastSpeechFallback = useFallback;

    // Natural pitch=1.00 across all engines removes robotic harmonic artifacts!
    let pitch = 1.00;
    let chosenRate = rate || (useFallback ? 0.90 : (v && isNaturalVoice(v) ? 0.94 : 0.90));
    if (base === 'en') {
      if (useBoy) {
        const boyTune = getBoy18yoSettings(v);
        pitch = Number(opts.pitch !== undefined ? opts.pitch : (state.voicePitchBoy || boyTune.pitch));
        chosenRate = rate || Number(state.voiceRateBoy || boyTune.rate);
      } else {
        const girlTune = getGirl18yoSettings(v);
        pitch = Number(opts.pitch !== undefined ? opts.pitch : (state.voicePitchGirl || girlTune.pitch));
        chosenRate = rate || Number(state.voiceRateGirl || girlTune.rate);
      }
    }

    const speakChunk = idx => {
      if (myId !== speechQueueId || idx >= queue.length) {
        if (myId === speechQueueId && typeof Avatar !== 'undefined') Avatar.stopTalking();
        return;
      }
      const u = new SpeechSynthesisUtterance(queue[idx]);
      u.lang = useFallback ? 'en-US' : lang;
      if (v && !useFallback) u.voice = v;
      u.rate = chosenRate;
      u.pitch = pitch;
      u.volume = 1;

      u.onstart = () => {
        if (myId === speechQueueId && typeof Avatar !== 'undefined') {
          Avatar.startTalking(opts.gesture || (base === 'en' ? null : 'wave'));
        }
      };
      u.onend = () => {
        if (myId !== speechQueueId) return;
        // Brief natural breathing pause between sentences (eliminates rushed robotic cadence)
        if (idx + 1 < queue.length) {
          speechTimer = setTimeout(() => speakChunk(idx + 1), 140);
        } else if (typeof Avatar !== 'undefined') {
          Avatar.stopTalking();
        }
      };
      let retried = false;
      u.onerror = e => {
        if (myId !== speechQueueId) return;
        if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
        if (!retried) {
          retried = true;
          try {
            const fb = new SpeechSynthesisUtterance(fallbackText || queue[idx]);
            fb.lang = 'en-US';
            fb.rate = 0.88;
            fb.volume = 1;
            fb.onend = () => { if (myId === speechQueueId) speakChunk(idx + 1); };
            speechSynthesis.speak(fb);
            return;
          } catch { /* ignore */ }
        }
        speakChunk(idx + 1);
      };

      try {
        speechSynthesis.speak(u);
      } catch {
        speakChunk(idx + 1);
      }
    };
    speakChunk(0);
  }, 60);
}

let audioCtx;
function beep(type) {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = type === 'good' ? [523, 659, 784] : type === 'win' ? [523, 659, 784, 1047] : [220, 180];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type === 'bad' ? 'triangle' : 'sine';
      o.frequency.value = f;
      const t = audioCtx.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      o.connect(g).connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.26);
    });
  } catch { /* audio not available */ }
}

function confetti(x, y) {
  const bits = ['⭐', '✨', '🎉', '💫', '🌟'];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('div');
    s.className = 'confetti';
    s.textContent = pick(bits);
    s.style.left = x + 'px'; s.style.top = y + 'px';
    s.style.setProperty('--dx', (Math.random() * 300 - 150) + 'px');
    s.style.setProperty('--dy', (Math.random() * -250 - 50) + 'px');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1100);
  }
}
function rain(emoji) {
  for (let i = 0; i < 24; i++) {
    const s = document.createElement('div');
    s.className = 'rain'; s.textContent = emoji || pick(['⭐', '🎉', '🌟', '🎈']);
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDelay = Math.random() * 1.2 + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4000);
  }
}

// ---------- Levels & progress ----------
function defaultLevel(age) { return age <= 6 ? 1 : age <= 8 ? 2 : 3; }
function getLevel(key) { const k = kid(); return (k.levels && k.levels[key]) || defaultLevel(k.age); }
function setLevel(key, lvl) { const k = kid(); k.levels = k.levels || {}; k.levels[key] = lvl; }
function recordStat(key, right) {
  const k = kid(); k.stats = k.stats || {};
  const s = k.stats[key] = k.stats[key] || { right: 0, total: 0 };
  s.total++; if (right) s.right++;
  if (typeof License !== 'undefined') License.recordExerciseUse();
}
function countDoneBank() {
  const k = kid();
  if (!k || !k.doneEx) return 0;
  return Object.keys(k.doneEx).length;
}
function countPackDone(pack) {
  const k = kid();
  if (!k || !k.doneEx) return 0;
  return pack.exIds.filter(id => k.doneEx[id]).length;
}
const levelName = l => ['', '🌱 Easy', '🌿 Medium', '🌳 Hard'][l];

// ---------- Rendering ----------
const app = document.getElementById('app');
const QUIZ_TIME_LIMIT = 30;
let quizTimer = null;
let quizTimeLeft = QUIZ_TIME_LIMIT;

function stopQuizTimer() {
  if (quizTimer) { clearInterval(quizTimer); quizTimer = null; }
}

function updateTimerUI() {
  const pill = document.getElementById('q-timer');
  const bar = document.getElementById('q-timer-bar');
  if (pill) {
    pill.textContent = `⏱️ ${quizTimeLeft}s`;
    pill.classList.toggle('warn', quizTimeLeft <= 10 && quizTimeLeft > 5);
    pill.classList.toggle('danger', quizTimeLeft <= 5);
  }
  if (bar) {
    bar.style.width = `${Math.max(0, Math.round(100 * quizTimeLeft / QUIZ_TIME_LIMIT))}%`;
    bar.classList.toggle('warn', quizTimeLeft <= 10 && quizTimeLeft > 5);
    bar.classList.toggle('danger', quizTimeLeft <= 5);
  }
}

function startQuizTimer() {
  stopQuizTimer();
  quizTimeLeft = QUIZ_TIME_LIMIT;
  updateTimerUI();
  quizTimer = setInterval(() => {
    if (!quiz || quiz.done || screen.name !== 'quizView') { stopQuizTimer(); return; }
    quizTimeLeft--;
    updateTimerUI();
    if (quizTimeLeft <= 0) timeUp();
  }, 1000);
}

function timeUp() {
  stopQuizTimer();
  if (!quiz || quiz.done) return;
  quiz.done = true;
  quiz.streak = 0;
  quiz.misses++;
  if (!quiz.fixed && quiz.misses >= 2 && quiz.level > 1) { quiz.level--; quiz.misses = 0; }
  recordStat(quiz.key, false);
  save();

  const q = quiz.q;
  document.querySelectorAll('.choice').forEach(b => {
    if (b.dataset.arg === q.answer) b.classList.add('right');
    else b.classList.add('timeout-dim');
    b.disabled = true;
  });
  const ti = document.getElementById('typed-ans'), tb = document.getElementById('typed-btn');
  if (ti) ti.disabled = true;
  if (tb) tb.disabled = true;

  const fb = document.getElementById('fb');
  const explain = q.explain || `The correct answer is ${q.answer}.`;
  if (fb) {
    fb.innerHTML = `<div class="fact timeout-box">⏰ <b>Time’s up!</b> The correct answer is <b>${esc(q.answer)}</b>.<br>💡 ${esc(explain)}${q.fact ? `<br><span>${esc(q.fact)}</span>` : ''}${q.stepsHtml ? `<div class="a12-demo" style="text-align:left;margin-top:8px"><div class="a12-demo-title">📘 Step-by-Step Solution:</div>${q.stepsHtml}</div>` : ''}</div>
      <div class="row"><button class="btn primary" data-act="next">${quiz.i + 1 >= quiz.total ? 'Finish 🏁' : 'Next ➡️'}</button></div>`;
  }
  beep('bad');
  if (typeof Avatar !== 'undefined') Avatar.react('think', `Time's up! The answer is ${q.answer}. Read the tip and click Next!`);
  speak(`Time is up! The correct answer is ${q.answer}. ${explain}`);
}

function go(name, data = {}) {
  stopQuizTimer();
  if (typeof lsState !== 'undefined' && lsState.monoTimer) { clearInterval(lsState.monoTimer); lsState.monoTimer = null; lsState.monoRunning = false; }
  cancelSpeech();
  if (typeof VoiceStudio !== 'undefined') VoiceStudio.stopAudio();
  screen = { lang: screen.lang, vocab: screen.vocab, sightLvl: screen.sightLvl, storyId: screen.storyId, name, ...data };
  render();
  window.scrollTo(0, 0);
}

function topbar(title, back) {
  const k = kid();
  return `<div class="topbar">
    ${back ? `<button class="icon-btn" data-act="back" data-arg="${back}" aria-label="Back">⬅️</button>` : '<span class="spacer"></span>'}
    <h1>${title}</h1>
    <div class="topbar-right">
      ${k ? `<span class="star-count" id="stars">⭐ ${k.stars || 0}</span>` : ''}
      <button class="icon-btn" data-act="sound" aria-label="Sound">${state.sound ? '🔊' : '🔇'}</button>
    </div></div>`;
}

let bankState = { cat: 'math', lvl: 1, kind: 'lesson', page: 0, query: '' };

function bankBannerHtml(cat, back) {
  return `<button class="bank-banner" data-act="openBank" data-arg="${cat}" data-back="${back}">
    <span>📚</span>
    <span><b>1,200 Lessons &amp; 1,200 Quizzes per Level</b> (3,600 lessons + 3,600 quizzes in ${esc(cat[0].toUpperCase() + cat.slice(1))}) →</span>
  </button>`;
}

function curriculumBankView() {
  const meta = BANK_CATS.find(c => c.id === bankState.cat) || BANK_CATS[0];
  const all = CurriculumBank.getItems(meta.id, bankState.lvl, bankState.kind);
  const q = (bankState.query || '').trim().toLowerCase();
  const filtered = q ? all.filter(it => (it.title + ' ' + it.tag + ' ' + it.lesson + ' ' + it.q + ' ' + it.answer).toLowerCase().includes(q)) : all;
  const perPage = 25;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.min(Math.max(0, bankState.page), pages - 1);
  const slice = filtered.slice(page * perPage, page * perPage + perPage);
  const back = meta.id === 'math' ? 'mathTopics'
    : meta.id === 'science' ? 'scienceTopics'
    : meta.id === 'reading' ? 'readingTopics'
    : meta.id === 'geography' ? 'geographyTopics'
    : meta.id === 'history' ? 'historyTopics'
    : 'langPick';

  return `${topbar(`${meta.icon} ${meta.name} — 1,200/Level Bank`, back)}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    <div class="card bank-hero" style="border-top:5px solid ${meta.color}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <div class="row" style="margin:0;gap:6px">
          ${[1, 2, 3].map(l => `<button class="lvl-btn ${bankState.lvl === l ? 'active' : ''}" data-act="bankLvl" data-arg="${l}">${levelName(l)}</button>`).join('')}
        </div>
        <div class="row" style="margin:0;gap:6px">
          <button class="btn ${bankState.kind === 'lesson' ? 'primary' : ''}" data-act="bankKind" data-arg="lesson">📘 Lessons (1,200)</button>
          <button class="btn ${bankState.kind === 'quiz' ? 'primary' : ''}" data-act="bankKind" data-arg="quiz">🎯 Quizzes (1,200)</button>
        </div>
      </div>
      <div class="row" style="margin-top:10px;justify-content:space-between;flex-wrap:wrap;gap:8px">
        <input id="bank-search" type="search" value="${esc(bankState.query || '')}" placeholder="Search ${all.length.toLocaleString()} ${bankState.kind}s..." class="lic-input" style="flex:1;min-width:190px">
        <button class="btn primary" data-act="startBankQuiz" data-arg="${meta.id}:${bankState.lvl}">🎯 Timed Quiz (10 Qs)</button>
      </div>
      <div class="caption" style="margin-top:6px">Showing <b>${filtered.length.toLocaleString()}</b> of <b>1,200</b> ${levelName(bankState.lvl)} ${bankState.kind}s · Page <b>${page + 1}</b> / <b>${pages}</b></div>
    </div>
    <div class="disc-list">${slice.map((it, idx) => {
      const isLesson = bankState.kind === 'lesson';
      const unlocked = !isLesson || typeof License === 'undefined' || License.canViewLesson(it.id);
      if (isLesson && unlocked && typeof License !== 'undefined' && !License.isActive() && idx < 20 && page === 0) {
        License.recordLessonView(it.id);
      }
      return `<div class="card disc-item ${unlocked ? '' : 'locked-item'}">
        <div class="disc-item-head"><span class="disc-num">#${page * perPage + idx + 1}</span><b>${esc(it.title)}</b><span class="g-badge" style="position:static;margin-left:auto">${unlocked ? esc(it.tag) : '🔒 Locked'}</span></div>
        ${isLesson
          ? (unlocked
              ? `<p style="margin:6px 0 4px">${esc(it.lesson)}</p>
                 <div class="caption"><b>Why useful:</b> ${esc(it.why)}</div>
                 <div class="caption"><b>Example:</b> ${esc(it.example)}</div>`
              : `<p style="margin:6px 0" class="caption">🔒 Free Trial allows a maximum of <b>20 lessons</b>. <button class="link-btn" data-act="nav" data-arg="licensingView">Select a Plan or Enter License Key →</button></p>`)
          : `<p style="margin:6px 0"><b>Q:</b> ${esc(it.q)}</p>
             ${(typeof License === 'undefined' || License.canStartExercise())
               ? `<details class="step-peek"><summary>✅ Reveal Answer &amp; Explanation</summary>
                    <div class="step-body"><b>Answer: ${esc(it.answer)}</b><br>${esc(it.explain)}</div>
                  </details>`
               : `<div class="caption">🔒 Free Trial allows a maximum of <b>20 exercises &amp; quizzes</b>. <button class="link-btn" data-act="nav" data-arg="licensingView">Unlock Full Access →</button></div>`}`}
      </div>`;
    }).join('')}</div>
    <div class="row" style="margin-top:14px">
      <button class="btn" data-act="bankPage" data-arg="${Math.max(0, page - 1)}" ${page === 0 ? 'disabled' : ''}>⬅️ Prev</button>
      <span class="count">Page ${page + 1} / ${pages}</span>
      <button class="btn primary" data-act="bankPage" data-arg="${Math.min(pages - 1, page + 1)}" ${page >= pages - 1 ? 'disabled' : ''}>Next ➡️</button>
    </div>`;
}

function bindBankSearch() {
  const inp = document.getElementById('bank-search');
  if (!inp) return;
  inp.oninput = () => {
    bankState.query = inp.value;
    bankState.page = 0;
    const val = inp.value;
    render();
    const next = document.getElementById('bank-search');
    if (next) { next.focus(); try { next.setSelectionRange(val.length, val.length); } catch { } }
  };
}

function render() {
  const views = {
    profiles, editProfile, home,
    mathTopics, mathPacks, multTable, oddEvenLesson, primeLesson,
    scienceTopics, sciDiscipline,
    readingTopics, sightPick, sightCards, storyPick, storyRead,
    langPick, langTopics, langMode, flashcards,
    languageStudio: languageStudioView, languageStudioMod: languageStudioModView,
    geographyTopics, geoModule: geoModuleView,
    historyTopics, histModule: histModuleView,
    parentPortal: parentPortalView,
    curriculumBank: curriculumBankView,
    licensingView,
    conceptsView, quizView, results, stickers
  };
  app.innerHTML = views[screen.name]();
  if (screen.name === 'quizView') afterQuizRender();
  if (screen.name === 'editProfile') bindForm();
  if (screen.name === 'sciDiscipline') bindSciSearch();
  if (screen.name === 'geoModule') bindGeoSearch();
  if (screen.name === 'histModule') bindHistSearch();
  if (screen.name === 'languageStudioMod') bindLangStudio();
  if (screen.name === 'parentPortal') bindParentForms();
  if (screen.name === 'curriculumBank') bindBankSearch();
  if (screen.name === 'licensingView') bindLicensingForms();
  if (typeof I18n !== 'undefined') I18n.applyDom(app);
  if (typeof Avatar !== 'undefined') {
    Avatar.ensureDock();
    if (screen.name !== 'quizView') Avatar.introduce(screen.name, false);
    else {
      Avatar.setGesture('think');
      Avatar.setBubble(`You’ve got this! Take your time and read carefully — 30 seconds on the clock!`);
    }
  }
}

// ---------- Concept Guide Banner & Dedicated Screen ----------
function guideBanner(cat, back) {
  return `<button class="guide-banner" data-act="openGuide" data-arg="${cat}" data-back="${back}">
    <span>💡</span>
    <span><b>Why learn this?</b> Real-life examples &amp; easy explanations for every concept →</span>
  </button>`;
}

function conceptBox(cat, id) {
  const g = (CONCEPT_GUIDES[cat] || []).find(x => x.id === id);
  if (!g) return '';
  return `<div class="concept-inline">
    <div><b>💡 What is it?</b> ${esc(g.what)}</div>
    <div><b>🌟 Why it’s useful:</b> ${esc(g.why)}</div>
    <div><b>🏡 Real-life example:</b> ${esc(g.example)}</div>
  </div>`;
}

function conceptsView() {
  const cat = screen.guideCat || 'math';
  const titles = {
    math: '🔢 Math Concepts & Real-Life Uses',
    science: '🔬 Science Concepts & Real-Life Uses',
    reading: '📖 Reading Concepts & Real-Life Uses',
    languages: '🌍 Language Concepts & Real-Life Uses',
    geography: '🗺️ Geography Concepts & Real-Life Uses',
    history: '🏺 History Concepts & Real-Life Uses'
  };
  const back = screen.guideBack || (cat === 'math' ? 'mathTopics' : cat === 'science' ? 'scienceTopics' : cat === 'reading' ? 'readingTopics' : cat === 'geography' ? 'geographyTopics' : cat === 'history' ? 'historyTopics' : 'langPick');
  const list = CONCEPT_GUIDES[cat] || [];
  return `${topbar(titles[cat] || 'Concept Guide', back)}
    <p class="subtitle">Understand <b>what</b> each skill is, <b>why</b> it matters, and <b>how</b> you use it in real life!</p>
    ${gradeFilterBar()}
    <div class="guide-list">${list.filter(matchesGrade).map(g => `
      <div class="card concept-card">
        <div class="concept-head"><span class="concept-icon">${g.icon}</span><h3>${esc(g.title)}</h3>${gBadge(g)}</div>
        <div class="concept-row"><span class="c-tag what">What is it?</span><p>${esc(g.what)}</p></div>
        <div class="concept-row"><span class="c-tag why">Why useful?</span><p>${esc(g.why)}</p></div>
        <div class="concept-row"><span class="c-tag life">Real-life example</span><p>${esc(g.example)}</p></div>
      </div>`).join('')}</div>`;
}

function profiles() {
  const cards = state.profiles.map(p => `
    <div class="profile-card">
      <button class="profile-main" data-act="choose" data-arg="${p.id}">
        <div class="avatar">${p.avatar}</div><div class="pname">${esc(p.name)}</div><div class="pmeta">Age ${p.age} · ⭐ ${p.stars || 0}</div>
      </button>
      <button class="edit-btn" data-act="edit" data-arg="${p.id}" aria-label="Edit">⚙️</button>
    </div>`).join('');
  return `${topbar('Little Learners · Learner Profiles', 'licensingView')}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    <p class="subtitle">Who is learning today?</p>
    <div class="grid">${cards}
      <button class="add-card" data-act="edit" data-arg="new"><div class="avatar">➕</div><div class="pname">Add Learner</div></button>
      <button class="add-card parent-entry" data-act="nav" data-arg="parentPortal">
        <div class="avatar">👨‍👩‍👧</div>
        <div class="pname">Parent Portal</div>
        <div class="pmeta">${isParentVerified() ? '✅ Unlocked (18+)' : '🔒 18+ Full Access'}</div>
      </button>
      <button class="add-card" data-act="nav" data-arg="licensingView">
        <div class="avatar">🔑</div>
        <div class="pname">Plans &amp; License</div>
        <div class="pmeta">${typeof License !== 'undefined' && License.isActive() ? esc(License.info().plan) : 'Upgrade / Enter Key'}</div>
      </button>
    </div>
    <p class="footnote">“Little Learners” Academy · Powered by Google Antigravity · Parents &amp; Educators: open <b>Parent Portal</b> (18+) for coaching, schedules &amp; analytics.</p>`;
}

function editProfile() {
  const p = screen.id === 'new' ? { name: '', age: 6, avatar: pick(AVATARS) } : state.profiles.find(x => x.id === screen.id);
  const doneCnt = p.doneEx ? Object.keys(p.doneEx).length : 0;
  const stats = p.stats ? Object.entries(p.stats).map(([k, s]) => {
    const pct = Math.round(100 * s.right / s.total);
    return `<tr><td>${esc(prettyKey(k))}</td><td>${s.right}/${s.total}</td><td>${pct}%</td><td>${levelName((p.levels || {})[k] || defaultLevel(p.age))}</td></tr>`;
  }).join('') : '';
  return `${topbar(screen.id === 'new' ? 'New Learner' : 'Edit Learner', 'profiles')}
    <form class="card form" id="pform">
      <label>Name <input name="name" maxlength="20" required value="${esc(p.name)}" placeholder="Type a name"></label>
      <label>Age <select name="age">${[4, 5, 6, 7, 8, 9, 10, 11, 12].map(a => `<option ${a == p.age ? 'selected' : ''}>${a}</option>`).join('')}</select></label>
      <div class="label">Pick an animal friend</div>
      <div class="avatar-pick">${AVATARS.map(a => `<button type="button" class="av ${a === p.avatar ? 'sel' : ''}" data-av="${a}">${a}</button>`).join('')}</div>
      <input type="hidden" name="avatar" value="${p.avatar}">
      <div class="row"><button class="btn primary" type="submit">Save ✅</button>
      ${screen.id !== 'new' ? '<button class="btn danger" type="button" id="del">Delete</button>' : ''}</div>
    </form>
    ${screen.id !== 'new' ? `<div class="card"><h2>📊 Progress</h2>
      <p><b>Math Exercise Bank:</b> ${doneCnt} / ${TOTAL_BANK_EXERCISES} completed</p>
      ${stats ? `<table class="stats"><tr><th>Activity</th><th>Correct</th><th>Score</th><th>Level</th></tr>${stats}</table>` : '<p class="footnote">Complete a quiz to see stats here!</p>'}
    </div>` : ''}`;
}

function prettyKey(k) {
  const [sub, id, lang] = k.split(':');
  if (sub === 'math') return '🔢 Math – ' + ((MATH_TOPICS.find(t => t.id === id) || {}).name || id);
  if (sub === 'age12') return '🎓 Age 12+ Algebra & Analysis';
  if (sub === 'disc') return '🏛️ Science – ' + ((SCIENCE_DISCIPLINES.find(d => d.id === id) || {}).name || id);
  if (sub === 'pack') return '📚 Math Pack – ' + ((MATH_PACKS.find(p => p.id === id) || {}).title || id);
  if (sub === 'sci') return '🔬 Science – ' + ((SCIENCE_TOPICS.find(t => t.id === id) || {}).name || id);
  if (sub === 'read') return '📖 Reading – ' + ((READING_TOPICS.find(t => t.id === id) || {}).name || id);
  if (sub === 'story') return '📖 Story – ' + ((SHORT_STORIES.find(s => s.id === id) || {}).title || id);
  if (sub === 'lang') return '🌍 ' + ((LANGUAGES.find(l => l.id === lang) || {}).name || lang) + ' – ' + ((VOCAB.find(v => v.id === id) || {}).name || id);
  return k;
}

function bindForm() {
  const f = document.getElementById('pform');
  f.querySelectorAll('.av').forEach(b => b.onclick = () => {
    f.querySelectorAll('.av').forEach(x => x.classList.remove('sel'));
    b.classList.add('sel'); f.avatar.value = b.dataset.av;
  });
  f.onsubmit = e => {
    e.preventDefault();
    const name = f.name.value.trim(); if (!name) return;
    const age = +f.age.value, avatar = f.avatar.value;
    if (screen.id === 'new') state.profiles.push({ id: 'k' + Date.now(), name, age, avatar, stars: 0, levels: {}, stats: {}, stickers: [], doneEx: {} });
    else Object.assign(state.profiles.find(x => x.id === screen.id), { name, age, avatar });
    save(); go('profiles');
  };
  const del = document.getElementById('del');
  if (del) del.onclick = () => {
    if (confirm('Delete this learner and all their stars?')) {
      state.profiles = state.profiles.filter(x => x.id !== screen.id); save(); go('profiles');
    }
  };
}

// ---------- Home (Order: Math → Science → Reading → Languages) ----------
function home() {
  const k = kid();
  const bankDone = countDoneBank();
  const licActive = typeof License !== 'undefined' && License.isActive();
  return `${topbar(`${k.avatar} Hi, ${esc(k.name)}!`, 'profiles')}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    <p class="subtitle">What do you want to learn? <b>43,200</b> lessons &amp; quizzes across all 6 subjects!</p>
    <div class="grid subjects">
      <button class="subject math" data-act="nav" data-arg="mathTopics"><span class="big">🔢</span>Math<small>3,600 lessons + 3,600 quizzes (${bankDone}/${TOTAL_BANK_EXERCISES} pack)</small></button>
      <button class="subject science" data-act="nav" data-arg="scienceTopics"><span class="big">🔬</span>Science<small>3,600 lessons + 3,600 quizzes</small></button>
      <button class="subject reading" data-act="nav" data-arg="readingTopics"><span class="big">📖</span>Reading<small>3,600 lessons + 3,600 quizzes</small></button>
      <button class="subject lang" data-act="nav" data-arg="langPick"><span class="big">🌍</span>Languages<small>3,600 lessons + 3,600 quizzes</small></button>
      <button class="subject geo" data-act="nav" data-arg="geographyTopics"><span class="big">🗺️</span>Geography<small>3,600 lessons + 3,600 quizzes</small></button>
      <button class="subject hist" data-act="nav" data-arg="historyTopics"><span class="big">🏺</span>History<small>3,600 lessons + 3,600 quizzes</small></button>
      <button class="subject stickers" data-act="nav" data-arg="stickers"><span class="big">🏅</span>My Stickers<small>${(k.stickers || []).length} collected</small></button>
      <button class="subject parent-sub" data-act="nav" data-arg="parentPortal"><span class="big">👨‍👩‍👧</span>Parent Portal<small>${isParentVerified() ? '✅ 18+ Full Access' : '🔒 18+ Coaching &amp; Tracker'}</small></button>
      <button class="subject lic-sub" data-act="nav" data-arg="licensingView"><span class="big">${licActive ? '✅' : '🔑'}</span>Plans &amp; License<small>${licActive ? esc(License.info().plan) : `Free: ${License.freeUsed()}/${FREE_EXERCISE_LIMIT} used`}</small></button>
    </div>`;
}

// ---------- Math Hub (includes Math-ONLY Age 12+ Algebra & Analysis Tab!) ----------
function mathTopics() {
  const bankDone = countDoneBank();
  const curLvl = activeLevel || (kid() ? defaultLevel(kid().age) : 2);
  const age12Mode = gradeFilter === 'age12';

  let age12Html = '';
  if (age12Mode) {
    const filteredEx = AGE12_EXERCISES.filter(e => e.lvl === curLvl);
    age12Html = `
      <div class="card a12-hero">
        <h2>🎓 Age 12+ — Algebra, Analysis &amp; Step-by-Step Solutions</h2>
        <p class="caption">Use the <b>Easy / Medium / Difficult</b> buttons above to load matching lessons &amp; exercises — complete with worked step-by-step demonstrations!</p>
        <div class="row">
          <button class="btn primary" data-act="startAge12" data-arg="${curLvl}">🎯 Start ${levelName(curLvl)} Quiz (${filteredEx.length} Qs)</button>
          <button class="btn" data-act="startAge12" data-arg="all">🔥 Mixed All Levels (${AGE12_EXERCISES.length} Qs)</button>
        </div>
      </div>
      <h2 class="sec-title">📘 Worked Lessons &amp; Step-by-Step Demonstrations</h2>
      <div class="guide-list">${AGE12_LESSONS.filter(l => curLvl === 3 ? true : l.lvl <= curLvl).map(l => `
        <div class="card concept-card">
          <div class="concept-head"><span class="concept-icon">${l.icon}</span><h3>${esc(l.title)}</h3><span class="g-badge" style="position:static;margin-left:auto">${levelName(l.lvl)}</span></div>
          <p style="margin:0 0 6px"><b>Concept:</b> ${esc(l.concept)}</p>
          <p style="margin:0 0 8px" class="caption"><b>Why useful:</b> ${esc(l.why)}</p>
          <div class="a12-demo">
            <div class="a12-demo-title">✍️ Worked Example: <b>${esc(l.demoProblem)}</b></div>
            <ol class="step-demo">${l.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
          </div>
        </div>`).join('')}</div>
      <h2 class="sec-title">🧪 ${levelName(curLvl)} Practice Exercises (${filteredEx.length})</h2>
      <div class="disc-list">${filteredEx.map((ex, i) => `
        <div class="card disc-item">
          <div class="disc-item-head"><span class="disc-num">#${i + 1}</span><b>${esc(ex.tag)}: ${esc(ex.q)}</b></div>
          <details class="step-peek"><summary>✅ Reveal Answer &amp; Step-by-Step Demonstration</summary>
            <div class="step-body"><b>Answer: ${esc(ex.c[0])}</b><ol class="step-demo">${ex.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
          </details>
        </div>`).join('')}</div>`;
  }

  return `${topbar('🔢 Math', 'home')}
    ${guideBanner('math', 'mathTopics')}
    ${bankBannerHtml('math', 'mathTopics')}
    ${gradeFilterBar(true)}
    ${levelSelectorBar()}
    ${age12Mode ? age12Html : `
      <h2 class="sec-title">🧰 Interactive Tools &amp; Lessons</h2>
      <div class="grid tools-grid">
        <button class="tool-card mult" data-act="nav" data-arg="multTable">
          <span class="big">🧮</span>
          <b>×100 &amp; ÷300 Tables</b>
          <small>Range tabs + Division!</small>
        </button>
        <button class="tool-card oe" data-act="nav" data-arg="oddEvenLesson">
          <span class="big">👯</span>
          <b>Odd &amp; Even Lesson</b>
          <small>Buddy pairing lab</small>
        </button>
        <button class="tool-card prime" data-act="nav" data-arg="primeLesson">
          <span class="big">💎</span>
          <b>Prime Numbers Lesson</b>
          <small>Factor rectangles</small>
        </button>
        <button class="tool-card bank" data-act="nav" data-arg="mathPacks">
          <span class="big">📚</span>
          <b>${TOTAL_BANK_EXERCISES} Exercises</b>
          <small>${bankDone} / ${TOTAL_BANK_EXERCISES} completed!</small>
        </button>
      </div>
      <h2 class="sec-title">🎯 Endless Practice Games (Playing: ${levelName(curLvl)})</h2>
      <div class="grid">${MATH_TOPICS.filter(matchesGrade).map(t => `<button class="topic" data-act="startMath" data-arg="${t.id}">
        ${gBadge(t)}<span class="big">${t.icon}</span>${t.name}<span class="tag-sub">${t.ages}</span><small>${levelName(curLvl)}</small>
      </button>`).join('')}</div>`}`;
}

function mathPacks() {
  const doneTotal = countDoneBank();
  const pct = Math.round(100 * doneTotal / TOTAL_BANK_EXERCISES);
  return `${topbar(`📚 ${TOTAL_BANK_EXERCISES} Math Exercises`, 'mathTopics')}
    <div class="card pack-summary">
      <div><b>Progress:</b> ${doneTotal} of ${TOTAL_BANK_EXERCISES} exercises completed (${pct}%)</div>
      <div class="progress slim"><div style="width:${pct}%"></div></div>
    </div>
    ${gradeFilterBar()}
    <div class="grid">${MATH_PACKS.map((p, idx) => ({ p, idx })).filter(({ p }) => matchesGrade(p)).map(({ p, idx }) => {
      const done = countPackDone(p);
      const complete = done === p.items.length;
      return `<button class="topic pack-card ${complete ? 'complete' : ''}" data-act="startPack" data-arg="${idx}">
        <span class="pack-badge">${complete ? '✅ Done' : `${done}/${p.items.length}`}</span>
        ${gBadge(p)}
        <span class="big">${p.icon}</span>
        <span>${p.title}</span>
        <span class="tag-sub">${p.tag}</span>
      </button>`;
    }).join('')}</div>`;
}

// ----- Expandable Clickable Multiplication Table (up to 100×100) + Interactive Division Table (up to 300) -----
function multBreakdown(r, c) {
  const p = r * c;
  if (r <= 10 && c <= 10) return arrayHtml(r, c, '⭐');
  const rt = Math.floor(r / 10) * 10, ro = r % 10;
  const ct = Math.floor(c / 10) * 10, co = c % 10;
  const parts = [];
  if (rt && ct) parts.push(`${rt}×${ct}=${(rt * ct).toLocaleString()}`);
  if (rt && co) parts.push(`${rt}×${co}=${(rt * co).toLocaleString()}`);
  if (ro && ct) parts.push(`${ro}×${ct}=${(ro * ct).toLocaleString()}`);
  if (ro && co) parts.push(`${ro}×${co}=${(ro * co).toLocaleString()}`);
  return `<div class="big-breakdown"><b>Area-model split:</b> (${rt}+${ro}) × (${ct}+${co}) = ${parts.join(' + ')} = <b>${p.toLocaleString()}</b></div>`;
}

function multTable() {
  const { r: selR, c: selC, start, end, range, hide, revealed } = mtState;
  const prod = selR * selC;
  const ranges = [['1-10', 1, 10], ['11-20', 11, 20], ['21-50', 21, 50], ['51-100', 51, 100], ['All 1–100', 1, 100]];
  const count = end - start + 1;
  const isDense = count > 12;

  let table = `<div class="mt-scroll big-table-scroll"><table class="mt-table ${isDense ? 'dense' : ''}" aria-label="Multiplication Table ${start} to ${end}"><thead><tr><th class="mt-corner sticky-corner">×</th>`;
  for (let c = start; c <= end; c++) {
    table += `<th class="mt-head sticky-top ${c === selC ? 'hl-head' : ''}" data-act="mtCol" data-arg="${c}">${c}</th>`;
  }
  table += '</tr></thead><tbody>';
  for (let r = start; r <= end; r++) {
    table += `<tr><th class="mt-head sticky-left ${r === selR ? 'hl-head' : ''}" data-act="mtRow" data-arg="${r}">${r}</th>`;
    for (let c = start; c <= end; c++) {
      const key = `${r}x${c}`;
      const isSel = r === selR && c === selC;
      const isHL = r === selR || c === selC;
      const showVal = !hide || revealed.has(key);
      table += `<td class="${isSel ? 'mt-sel' : isHL ? 'mt-hl' : ''} ${r === c ? 'mt-sq' : ''}" data-act="mtCell" data-arg="${key}">${showVal ? (r * c).toLocaleString() : '?'}</td>`;
    }
    table += '</tr>';
  }
  table += '</tbody></table></div>';

  // ---- Interactive Division Table (up to 300) right beneath ----
  const dRanges = [['1-30', 1, 30], ['31-60', 31, 60], ['61-120', 61, 120], ['121-200', 121, 200], ['201-300', 201, 300], ['All 1–100', 1, 100]];
  const { dividend: selD, divisor: selV, start: dStart, end: dEnd, range: dRange, exactOnly, hide: dHide, revealed: dRev } = divState;
  const qVal = Math.floor(selD / selV), rem = selD % selV;
  const dShowMain = !dHide || dRev.has(`${selD}/${selV}`);
  const dAnsText = rem === 0 ? `${qVal}` : `${qVal} R${rem}`;
  let dTable = `<div class="mt-scroll big-table-scroll"><table class="mt-table div-table" aria-label="Division Table ${dStart} to ${dEnd}"><thead><tr><th class="mt-corner sticky-corner">÷</th>`;
  for (let v = 1; v <= 12; v++) {
    dTable += `<th class="mt-head sticky-top ${v === selV ? 'hl-head' : ''}" data-act="dvCol" data-arg="${v}">${v}</th>`;
  }
  dTable += '</tr></thead><tbody>';
  for (let d = dStart; d <= dEnd; d++) {
    dTable += `<tr><th class="mt-head sticky-left ${d === selD ? 'hl-head' : ''}" data-act="dvRow" data-arg="${d}">${d}</th>`;
    for (let v = 1; v <= 12; v++) {
      const k = `${d}/${v}`;
      const qv = Math.floor(d / v), rm = d % v;
      const isSel = d === selD && v === selV;
      const isHL = d === selD || v === selV;
      const exact = rm === 0;
      const cellTxt = exactOnly && !exact ? '·' : (!dHide || dRev.has(k) ? (exact ? `${qv}` : `${qv}r${rm}`) : '?');
      dTable += `<td class="${isSel ? 'mt-sel' : isHL ? 'mt-hl' : ''} ${exact ? 'dv-exact' : 'dv-rem'}" data-act="dvCell" data-arg="${k}">${cellTxt}</td>`;
    }
    dTable += '</tr>';
  }
  dTable += '</tbody></table></div>';

  return `${topbar('🧮 Multiplication (100×100) &amp; Division (to 300)', 'mathTopics')}
    <h2 class="sec-title">✖️ Expandable Multiplication Table (up to 100×100)</h2>
    <div class="row mt-controls">
      ${ranges.map(([lbl, a, b]) => `<button class="gf-btn ${range === `${a}-${b}` ? 'active' : ''}" data-act="mtRange" data-arg="${a}-${b}">${lbl}</button>`).join('')}
      <button class="btn ${!hide ? 'primary' : ''}" data-act="mtMode" data-arg="show">👀 Show</button>
      <button class="btn ${hide ? 'primary' : ''}" data-act="mtMode" data-arg="hide">🙈 Quiz</button>
    </div>
    <div class="card mt-preview">
      <div class="mt-eq">${selR} × ${selC} = <span>${!hide || revealed.has(`${selR}x${selC}`) ? prod.toLocaleString() : '?'}</span>
        <button class="icon-btn mini-say" data-act="mtSay" aria-label="Say equation">🔊</button>
      </div>
      ${multBreakdown(selR, selC)}
      <div class="caption">Skip count by ${selR}s: ${Array.from({ length: 8 }, (_, i) => ((i + 1) * selR).toLocaleString()).join(', ')}…</div>
    </div>
    <div class="card mt-card">${count === 100 ? '<div class="caption" style="margin-bottom:6px">Showing all <b>1 to 100 × 1 to 100</b> (10,000 facts) — scroll ↔ and ↕ to explore!</div>' : ''}${table}</div>

    <h2 class="sec-title">➗ Interactive Division Table (up to 300)</h2>
    <div class="row mt-controls">
      ${dRanges.map(([lbl, a, b]) => `<button class="gf-btn ${dRange === `${a}-${b}` ? 'active' : ''}" data-act="dvRange" data-arg="${a}-${b}">${lbl}</button>`).join('')}
      <button class="btn ${exactOnly ? 'primary' : ''}" data-act="dvExact">${exactOnly ? '✅ Exact Only' : 'Show Remainders'}</button>
      <button class="btn ${dHide ? 'primary' : ''}" data-act="dvMode">${dHide ? '👀 Show' : '🙈 Quiz'}</button>
    </div>
    <div class="card mt-preview">
      <div class="mt-eq">${selD} ÷ ${selV} = <span>${dShowMain ? dAnsText : '?'}</span>
        <button class="icon-btn mini-say" data-act="dvSay" aria-label="Say division">🔊</button>
      </div>
      <div class="caption"><b>Check:</b> ${qVal} × ${selV}${rem ? ` + ${rem}` : ''} = ${selD} ${rem ? `(remainder ${rem})` : '(exact equal share!)'}</div>
      ${selD <= 36 && selV <= 8 && rem === 0 ? divisionHtml(selD, selV, '🍪', true) : ''}
    </div>
    <div class="card mt-card">${dStart === 1 && dEnd === 100 ? '<div class="caption" style="margin-bottom:6px">Showing all <b>1 to 100 ÷ 1 to 12</b> (1,200 facts) — scroll ↕ to explore!</div>' : ''}${dTable}</div>
    ${conceptBox('math', 'multiplication')}
    ${conceptBox('math', 'division')}`;
}

// ----- Interactive Odd & Even Lesson -----
function oddEvenLesson() {
  const isEven = oeNum % 2 === 0;
  const nums = Array.from({ length: 20 }, (_, i) => i + 1);
  return `${topbar('👯 Odd & Even Numbers', 'mathTopics')}
    <div class="card lesson-card">
      <div class="lesson-badge ${isEven ? 'even' : 'odd'}">${oeNum} is <b>${isEven ? 'EVEN!' : 'ODD!'}</b></div>
      <p class="lesson-text">${isEven
        ? `Every buddy has a partner! Nothing is left over. Even numbers end in <b>0, 2, 4, 6, or 8</b>.`
        : `One buddy is left alone! Odd numbers end in <b>1, 3, 5, 7, or 9</b>.`}</p>
      ${pairUpHtml(oeNum)}
      <div class="row">
        <button class="btn" data-act="oeSet" data-arg="${Math.max(1, oeNum - 1)}" ${oeNum <= 1 ? 'disabled' : ''}>➖ Less</button>
        <button class="btn primary" data-act="oeSay">🔊 Hear it</button>
        <button class="btn" data-act="oeSet" data-arg="${Math.min(20, oeNum + 1)}" ${oeNum >= 20 ? 'disabled' : ''}>➕ More</button>
      </div>
    </div>
    <div class="card">
      <div class="label-center">Tap any number from 1 to 20:</div>
      <div class="num-strip">${nums.map(n => `<button class="num-pill ${n % 2 === 0 ? 'even' : 'odd'} ${n === oeNum ? 'active' : ''}" data-act="oeSet" data-arg="${n}">${n}</button>`).join('')}</div>
      <div class="legend"><span class="dot-leg even"></span> Even (pairs!) &nbsp; <span class="dot-leg odd"></span> Odd (1 left over!)</div>
      <div class="row"><button class="btn primary" data-act="startMath" data-arg="oddEven">🎯 Practice Odd &amp; Even!</button></div>
    </div>
    ${conceptBox('math', 'oddEven')}`;
}

// ----- Interactive Prime Numbers Lesson -----
function primeLesson() {
  const prime = isPrime(prNum);
  const pairs = factorPairs(prNum);
  const colors = ['#4d96ff', '#2fbf84', '#ff8c42', '#9b72f2'];
  const nums = Array.from({ length: 29 }, (_, i) => i + 2);
  return `${topbar('💎 Prime Numbers', 'mathTopics')}
    <div class="card lesson-card">
      <div class="lesson-badge ${prime ? 'prime' : 'comp'}">${prNum} is <b>${prime ? 'PRIME! 💎' : 'COMPOSITE!'}</b></div>
      <p class="lesson-text">${prime
        ? `<b>${prNum}</b> can only make <b>ONE</b> rectangle: <b>1 × ${prNum}</b>. That makes it a <b>Prime Number</b>!`
        : `<b>${prNum}</b> can make <b>${pairs.length}</b> rectangles: ${pairs.map(([r, c]) => `<b>${r}×${c}</b>`).join(', ')}. Extra rectangles make it <b>Composite</b>!`}</p>
      <div class="factor-wrap">${pairs.map(([r, c], idx) => rectGridHtml(r, c, colors[idx % colors.length])).join('')}</div>
      <div class="row">
        <button class="btn" data-act="prSet" data-arg="${Math.max(2, prNum - 1)}" ${prNum <= 2 ? 'disabled' : ''}>⬅️ Prev</button>
        <button class="btn primary" data-act="prSay">🔊 Explain ${prNum}</button>
        <button class="btn" data-act="prSet" data-arg="${Math.min(30, prNum + 1)}" ${prNum >= 30 ? 'disabled' : ''}>Next ➡️</button>
      </div>
    </div>
    <div class="card">
      <div class="label-center">Tap a number (2–30) to test if it's Prime:</div>
      <div class="num-strip">${nums.map(n => `<button class="num-pill ${isPrime(n) ? 'prime' : 'comp'} ${n === prNum ? 'active' : ''}" data-act="prSet" data-arg="${n}">${n}</button>`).join('')}</div>
      <div class="legend"><span class="dot-leg prime"></span> Prime (only 1×itself) &nbsp; <span class="dot-leg comp"></span> Composite (extra rectangles!)</div>
      <p class="caption center-txt">⭐ Fun fact: <b>2</b> is the ONLY even prime number! (And 1 is neither prime nor composite.)</p>
      <div class="row"><button class="btn primary" data-act="startMath" data-arg="prime">🎯 Practice Prime Numbers!</button></div>
    </div>
    ${conceptBox('math', 'prime')}`;
}

// ---------- Science ----------
function topicGrid(list, prefix, act) {
  return `<div class="grid">${list.filter(matchesGrade).map(t => `<button class="topic" data-act="${act}" data-arg="${t.id}">${gBadge(t)}<span class="big">${t.icon}</span>${t.name}<small>${levelName(getLevel(prefix + t.id))}</small></button>`).join('')}</div>`;
}
function scienceTopics() {
  const discs = (typeof SCIENCE_DISCIPLINES !== 'undefined' ? SCIENCE_DISCIPLINES : []);
  return `${topbar('🔬 Science', 'home')}${guideBanner('science', 'scienceTopics')}${bankBannerHtml('science', 'scienceTopics')}
    <h2 class="sec-title">🏛️ 6 Scientific Disciplines (200 Lessons &amp; Quizzes Each!)</h2>
    <div class="grid disc-grid">${discs.map(d => `<button class="topic disc-card" style="border-top:6px solid ${d.color}" data-act="openDisc" data-arg="${d.id}">
      <span class="g-badge">${d.items.length} lessons</span>
      <span class="big">${d.icon}</span>
      <b>${d.name}</b>
      <span class="tag-sub">${esc(d.desc)}</span>
      <small>Browse &amp; Quiz →</small>
    </button>`).join('')}</div>
    <h2 class="sec-title">⚡ Quick Topic Quizzes (Grades 1–6)</h2>
    ${gradeFilterBar()}${levelSelectorBar()}${topicGrid(SCIENCE_TOPICS, 'sci:', 'startSci')}`;
}

function sciDiscipline() {
  const d = SCIENCE_DISCIPLINES.find(x => x.id === sciDiscState.id) || SCIENCE_DISCIPLINES[0];
  const q = (sciDiscState.query || '').trim().toLowerCase();
  const filtered = q ? d.items.filter(it => (it.title + ' ' + it.lesson + ' ' + it.q + ' ' + it.c[0]).toLowerCase().includes(q)) : d.items;
  const perPage = 20;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.min(sciDiscState.page, pages - 1);
  const slice = filtered.slice(page * perPage, page * perPage + perPage);

  return `${topbar(`${d.icon} ${d.name} (${d.items.length} Lessons)`, 'scienceTopics')}
    <p class="subtitle">${esc(d.desc)}</p>
    <div class="row disc-actions">
      <button class="btn primary" data-act="startDiscQuiz" data-arg="${d.id}:rand">🎯 Quiz: 10 Random</button>
      <button class="btn" data-act="startDiscQuiz" data-arg="${d.id}:page">📝 Quiz: This Page (${slice.length})</button>
      <input type="search" id="sci-search" class="sci-search" value="${esc(sciDiscState.query)}" placeholder="Search ${d.name} lessons…">
    </div>
    <div class="row page-bar">
      <button class="btn" data-act="discPage" data-arg="${page - 1}" ${page <= 0 ? 'disabled' : ''}>⬅️ Prev</button>
      <span class="count">Page ${page + 1} / ${pages} (${filtered.length} items)</span>
      <button class="btn" data-act="discPage" data-arg="${page + 1}" ${page >= pages - 1 ? 'disabled' : ''}>Next ➡️</button>
    </div>
    <div class="disc-list">${slice.map(it => `
      <div class="card disc-item">
        <div class="disc-item-head">
          <span class="disc-num">#${it.n}</span>
          <b>${it.icon} ${esc(it.title)}</b>
          <button class="icon-btn mini-say" data-act="sayDiscItem" data-arg="${d.id}:${it.n - 1}" aria-label="Read lesson">🔊</button>
        </div>
        <p class="disc-lesson">${esc(it.lesson)}</p>
        <div class="disc-qa"><b>Quiz check:</b> ${esc(it.q)} <span class="disc-ans">Answer: ${esc(it.c[0])}</span></div>
      </div>`).join('') || '<div class="card"><p>No matching lessons found.</p></div>'}</div>
    ${conceptBox('science', d.id)}`;
}

function bindSciSearch() {
  const inp = document.getElementById('sci-search');
  if (!inp) return;
  inp.oninput = () => {
    sciDiscState.query = inp.value;
    sciDiscState.page = 0;
    const pos = inp.selectionStart;
    render();
    const again = document.getElementById('sci-search');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  };
}

// ---------- Reading ----------
function readingTopics() {
  return `${topbar('📖 Reading', 'home')}${guideBanner('reading', 'readingTopics')}${bankBannerHtml('reading', 'readingTopics')}<p class="subtitle">Read, listen &amp; play with words!</p>${gradeFilterBar()}${levelSelectorBar()}
    <div class="grid">${READING_TOPICS.filter(matchesGrade).map(t => `<button class="topic" data-act="openRead" data-arg="${t.id}">
      ${gBadge(t)}<span class="big">${t.icon}</span>${t.name}<span class="tag-sub">${t.ages}</span>
    </button>`).join('')}</div>`;
}

function sightPick() {
  return `${topbar('👀 Sight Words', 'readingTopics')}<p class="subtitle">Pick your word list:</p>
    <div class="grid subjects">
      <button class="subject reading" data-act="sightOpen" data-arg="1"><span class="big">🌱</span>Grade 1 Words<small>Age 6 · ${SIGHT_WORDS[1].length} words</small></button>
      <button class="subject lang" data-act="sightOpen" data-arg="2"><span class="big">🌳</span>Grade 2 Words<small>Age 8 · ${SIGHT_WORDS[2].length} words</small></button>
    </div>`;
}

function sightCards() {
  const lvl = screen.sightLvl || 1;
  const list = SIGHT_WORDS[lvl];
  const i = screen.i || 0;
  const [word, sentence] = list[i];
  return `${topbar(`👀 Sight Words (Grade ${lvl})`, 'sightPick')}
    <div class="card question">
      <button class="flashcard" data-act="saySight" aria-label="Hear sight word">
        <div class="foreign sight-word">${esc(word)}</div>
        <div class="english">“${esc(sentence)}”</div>
        <div class="hint">🔊 Tap to hear the word and sentence!</div>
      </button>
    </div>
    <div class="row">
      <button class="btn" data-act="sightNav" data-arg="${i - 1}" ${i === 0 ? 'disabled' : ''}>⬅️ Back</button>
      <span class="count">${i + 1} / ${list.length}</span>
      ${i < list.length - 1
        ? `<button class="btn primary" data-act="sightNav" data-arg="${i + 1}">Next ➡️</button>`
        : `<button class="btn primary" data-act="startSightQuiz" data-arg="${lvl}">Quiz time! 🎯</button>`}
    </div>`;
}

function storyPick() {
  return `${topbar('📖 Short Stories', 'readingTopics')}<p class="subtitle">Pick a story to read:</p>${gradeFilterBar()}
    <div class="grid">${SHORT_STORIES.filter(matchesGrade).map(s => `<button class="topic" data-act="openStory" data-arg="${s.id}">
      ${gBadge(s)}<span class="big">${s.icon}</span>${s.title}<span class="tag-sub">${s.lvl === 1 ? '🌱 Grade 1 (Age 6)' : s.lvl === 2 ? '🌿 Grade 2 (Age 8)' : '🚀 Grades 3–6'}</span>
    </button>`).join('')}</div>`;
}

function storyRead() {
  const s = SHORT_STORIES.find(x => x.id === screen.storyId) || SHORT_STORIES[0];
  return `${topbar(`${s.icon} ${s.title}`, 'storyPick')}
    <div class="card story-card">
      <div class="story-icon">${s.icon}</div>
      <p class="story-text">${esc(s.text)}</p>
      <div class="row">
        <button class="btn" data-act="sayStory" data-arg="${s.id}">🔊 Read Aloud</button>
        <button class="btn primary" data-act="startStoryQuiz" data-arg="${s.id}">Answer Questions 🎯</button>
      </div>
    </div>`;
}

// ---------- Languages ----------
function langPick() {
  return `${topbar('🌍 Languages', 'home')}${guideBanner('languages', 'langPick')}${bankBannerHtml('languages', 'langPick')}
    <button class="guide-banner bank-banner" style="background:linear-gradient(135deg,#0284c7,#7c3aed);color:#fff" data-act="nav" data-arg="languageStudio">
      <span>🎓</span>
      <span><b>5-Module Language Mastery Studio (18,000 items · Full Paid Access):</b> Dictation, Conjugation &amp; Tenses, Speaking Recorder, Writing Self-Edit, Reasoning &amp; Weekly Matrix →</span>
    </button>
    <p class="subtitle">Which language?</p>
    <div class="grid">${LANGUAGES.map(l => `<button class="topic" data-act="pickLang" data-arg="${l.id}"><div class="flag ${l.flag}"></div>${l.name}<span class="greet">${l.hello}</span></button>`).join('')}</div>`;
}
function langTopics() {
  const L = LANGUAGES.find(l => l.id === screen.lang);
  return `${topbar(`<span class="flag ${L.flag} mini"></span> ${L.name}`, 'langPick')}${voiceStatusBadge(L)}
    <button class="guide-banner bank-banner" style="background:linear-gradient(135deg,#0284c7,#7c3aed);color:#fff" data-act="lsLangOpen" data-arg="${L.id}">
      <span>🎓</span>
      <span><b>Open ${L.name} Mastery Studio</b> — 5 Modules × 3,600 items (Dictation, Conjugation, Speaking, Writing &amp; Reasoning) →</span>
    </button>
    <p class="subtitle">Pick a word group!</p>${gradeFilterBar()}${levelSelectorBar()}
    <div class="grid">${VOCAB.filter(matchesGrade).map(v => `<button class="topic" data-act="pickVocab" data-arg="${v.id}">${gBadge(v)}<span class="big">${v.icon}</span>${v.name}<small>${v.words.length} words</small></button>`).join('')}</div>`;
}
function langMode() {
  const L = LANGUAGES.find(l => l.id === screen.lang), V = VOCAB.find(v => v.id === screen.vocab);
  return `${topbar(`${V.icon} ${V.name}`, 'langTopics')}<p class="subtitle">${L.name}: how do you want to play?</p>
    <div class="grid subjects">
      <button class="subject lang" data-act="flash"><span class="big">🃏</span>Learn Words<small>Look, listen &amp; repeat</small></button>
      <button class="subject math" data-act="startLang"><span class="big">🎯</span>Play Quiz<small>Earn stars!</small></button>
    </div>`;
}

function flashcards() {
  const L = LANGUAGES.find(l => l.id === screen.lang), V = VOCAB.find(v => v.id === screen.vocab);
  const i = screen.i || 0, w = V.words[i], word = w[LANG_INDEX[L.id]];
  const phon = getPhonetic(word);
  return `${topbar(`${V.icon} ${V.name}`, 'langMode')}
    ${voiceStatusBadge(L)}
    <div class="card question">
      <button class="flashcard" data-act="sayWord" aria-label="Hear it">
        <div class="big-emoji">${w[0]}</div>
        <div class="foreign">${esc(word)}</div>
        ${phon ? `<div class="phonetic-pill">Say it: <b>${esc(phon)}</b></div>` : ''}
        <div class="english">${esc(w[1])}</div>
      </button>
      <div class="row listen-row">
        <button class="btn primary" data-act="sayWord">🔊 Listen</button>
        <button class="btn" data-act="sayWordSlow">🐢 Slow</button>
      </div>
    </div>
    <div class="row">
      <button class="btn" data-act="card" data-arg="${i - 1}" ${i === 0 ? 'disabled' : ''}>⬅️ Back</button>
      <span class="count">${i + 1} / ${V.words.length}</span>
      ${i < V.words.length - 1 ? `<button class="btn primary" data-act="card" data-arg="${i + 1}">Next ➡️</button>` : `<button class="btn primary" data-act="startLang">Quiz time! 🎯</button>`}
    </div>`;
}

function stickers() {
  const k = kid(), have = k.stickers || [];
  const next = 10 - ((k.stars || 0) % 10);
  return `${topbar('🏅 My Stickers', 'home')}
    <p class="subtitle">Earn a new sticker every 10 stars! Only <b>${next}</b> more ⭐ to go!</p>
    <div class="sticker-book">${STICKERS.map(s => {
      const n = have.filter(x => x === s).length;
      return `<div class="sticker ${n ? '' : 'locked'}">${n ? s : '❔'}${n > 1 ? `<small>×${n}</small>` : ''}</div>`;
    }).join('')}</div>`;
}

// ---------- Quiz engine ----------
function startQuiz(cfg) {
  if (typeof License !== 'undefined' && !License.canStartExercise()) {
    go('licensingView');
    return;
  }
  const k = kid();
  quiz = {
    ...cfg,
    i: 0,
    total: cfg.total || (k.age <= 6 ? 8 : 10),
    stars: 0, streak: 0, misses: 0, tries: 0, done: false,
    level: cfg.forceLevel || activeLevel || getLevel(cfg.key),
    q: null,
    used: new Set()
  };
  nextQuestion();
  go('quizView');
}

function nextQuestion() {
  quiz.tries = 0; quiz.done = false;
  let q, guard = 0;
  do { q = quiz.make(quiz.level, quiz); } while (guard++ < 20 && quiz.used.has(q.html) && !quiz.fixed);
  quiz.used.add(q.html);
  quiz.q = q;
}

function normalizeAns(s) {
  return String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[¿¡!?.,;:“”"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkTypedMatch(raw, q) {
  const u = normalizeAns(raw);
  if (!u) return false;
  const targets = [q.answer, ...(q.accept || [])];
  for (const t of targets) {
    const nt = normalizeAns(t);
    if (u === nt) return true;
    // Allow plain number match for answers with units like "24 cm²", "5 m/s", "50%", "100°C", "36 N"
    const numMatch = nt.match(/^(-?\d+(?:\.\d+)?)/);
    if (numMatch && u === numMatch[1]) return true;
  }
  return false;
}

function quizView() {
  const q = quiz.q;
  const pct = Math.round(100 * quiz.i / quiz.total);
  const label = quiz.exIds ? `Exercise ${quiz.exIds[quiz.i].replace('ex-', '')} of ${TOTAL_BANK_EXERCISES}` : `${quiz.i + 1} / ${quiz.total}`;
  const typePlaceholder = q.pictures ? 'Or type the English/foreign word…' : 'Or type your answer here…';
  return `${topbar(quiz.title, quiz.back)}
    <div class="progress-row">
      <div class="progress"><div style="width:${pct}%"></div></div>
      <span class="timer-pill" id="q-timer" aria-label="Time left">⏱️ ${QUIZ_TIME_LIMIT}s</span>
      <span class="q-counter">${label}</span>
    </div>
    <div class="timer-track"><div class="timer-fill" id="q-timer-bar" style="width:100%"></div></div>
    <div class="card question">
      <button class="icon-btn say" data-act="sayQ" aria-label="Read to me">🔊</button>
      ${q.html}
    </div>
    <form class="typed-row" id="typed-form" autocomplete="off">
      <input type="text" id="typed-ans" placeholder="${typePlaceholder}" aria-label="Type your answer">
      <button type="submit" class="btn primary" id="typed-btn">Check ✅</button>
    </form>
    <div class="or-divider"><span>OR choose an answer below</span></div>
    <div class="choices ${q.pictures ? 'pictures' : ''}">
      ${q.choices.map(c => `<button class="choice" data-act="answer" data-arg="${esc(c)}">${esc(c)}</button>`).join('')}
    </div>
    <div class="feedback" id="fb"></div>
    ${quiz.guide ? conceptBox(quiz.guide[0], quiz.guide[1]) : ''}`;
}

function afterQuizRender() {
  startQuizTimer();
  const tf = document.getElementById('typed-form');
  if (tf) {
    tf.onsubmit = e => {
      e.preventDefault();
      if (quiz.done) return;
      const inp = document.getElementById('typed-ans');
      const val = (inp ? inp.value : '').trim();
      if (!val) return;
      if (checkTypedMatch(val, quiz.q)) {
        const matchBtn = [...document.querySelectorAll('.choice')].find(b => b.dataset.arg === quiz.q.answer);
        answer(matchBtn || tf, quiz.q.answer, true);
      } else {
        inp.classList.remove('shake-it'); void inp.offsetWidth; inp.classList.add('shake-it');
        answer(inp, '__typed_wrong__', true);
      }
    };
  }
  const k = kid();
  if (quiz.q.autoSpeak) quiz.q.autoSpeak();
  else if (k.age <= 7 && quiz.q.speak) speak(quiz.q.speak);
}

function answer(btn, choice, fromInput = false) {
  if (quiz.done || (!fromInput && btn.classList.contains('wrong'))) return;
  const q = quiz.q, fb = document.getElementById('fb');
  quiz.tries++;
  if (choice === q.answer) {
    stopQuizTimer();
    quiz.done = true;
    const rightBtn = [...document.querySelectorAll('.choice')].find(b => b.dataset.arg === q.answer);
    if (rightBtn) rightBtn.classList.add('right');
    const ti = document.getElementById('typed-ans'), tb = document.getElementById('typed-btn');
    if (ti) ti.disabled = true; if (tb) tb.disabled = true;
    const first = quiz.tries === 1;
    recordStat(quiz.key, first);
    if (quiz.exIds && quiz.exIds[quiz.i]) {
      const k = kid(); k.doneEx = k.doneEx || {}; k.doneEx[quiz.exIds[quiz.i]] = true;
    }
    if (first) {
      quiz.stars++; quiz.streak++; quiz.misses = 0; addStar();
      if (!quiz.fixed && quiz.streak >= 3 && quiz.level < 3) { quiz.level++; quiz.streak = 0; quiz.levelUp = true; }
    } else {
      quiz.streak = 0;
      save();
    }
    const targetEl = rightBtn || btn;
    const r = targetEl.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2);
    beep('good');
    const praise = pick(PRAISE);
    fb.innerHTML = `${q.fact ? `<div class="fact">💡 ${esc(q.fact)}</div>` : ''}${q.stepsHtml ? `<div class="a12-demo" style="text-align:left;margin-bottom:10px"><div class="a12-demo-title">📘 Step-by-Step Solution:</div>${q.stepsHtml}</div>` : ''}<span class="praise">${first ? '⭐ ' : ''}${praise}</span>
      <div class="row"><button class="btn primary" data-act="next">${quiz.i + 1 >= quiz.total ? 'Finish 🏁' : 'Next ➡️'}</button></div>`;
    if (q.onRight) q.onRight(); else speak(praise + (q.fact ? ' ' + q.fact : ''));
    if (typeof Avatar !== 'undefined') Avatar.react('cheer', `${praise} You nailed it!`);
  } else {
    if (!fromInput) btn.classList.add('wrong');
    beep('bad');
    quiz.streak = 0;
    if (quiz.tries >= 2) {
      quiz.misses++;
      if (!quiz.fixed && quiz.misses >= 2 && quiz.level > 1) { quiz.level--; quiz.misses = 0; }
      fb.innerHTML = `<span class="tryagain">💡 Hint: ${esc(q.explain || 'Look carefully and try again!')}</span>`;
      if (typeof Avatar !== 'undefined') Avatar.react('think', q.explain || 'Look carefully and try again!');
      speak(q.explain || 'Try again!');
    } else {
      const m = pick(ENCOURAGE);
      fb.innerHTML = `<span class="tryagain">${m}</span>`;
      if (typeof Avatar !== 'undefined') Avatar.react('think', m);
      speak(m);
    }
  }
}

function addStar() {
  const k = kid();
  k.stars = (k.stars || 0) + 1;
  if (k.stars % 10 === 0) {
    k.stickers = k.stickers || [];
    const locked = STICKERS.filter(s => !k.stickers.includes(s));
    const s = locked.length ? pick(locked) : pick(STICKERS);
    k.stickers.push(s); quiz.newSticker = s;
  }
  save();
  const el = document.getElementById('stars');
  if (el) { el.textContent = '⭐ ' + k.stars; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); }
}

function next() {
  stopQuizTimer();
  quiz.i++;
  if (quiz.i >= quiz.total) {
    if (!quiz.fixed) setLevel(quiz.key, quiz.level);
    save();
    go('results');
    beep('win'); rain(quiz.newSticker);
    return;
  }
  nextQuestion();
  render();
}

function results() {
  const n = quiz.stars, t = quiz.total, ratio = n / t;
  const msg = ratio === 1 ? 'PERFECT! You are a superstar! 🏆' : ratio >= 0.7 ? 'Wonderful work! 🎉' : ratio >= 0.4 ? 'Good job! Keep practicing! 💪' : 'Nice try! Practice makes perfect! 🌱';
  setTimeout(() => speak(`You earned ${n} stars! ${msg.replace(/[^\w\s!.,']/g, '')}`), 300);
  return `${topbar('Finished!', quiz.back)}
    <div class="card results">
      <div class="stars-row">${'⭐'.repeat(n)}${'☆'.repeat(t - n)}</div>
      <h2>You earned ${n} star${n === 1 ? '' : 's'}!</h2>
      <p class="subtitle">${msg}</p>
      ${quiz.newSticker ? `<div class="new-sticker"><span>${quiz.newSticker}</span><p><b>New sticker unlocked!</b></p></div>` : ''}
      ${quiz.levelUp ? `<p>🚀 Level up! Now playing: <b>${levelName(quiz.level)}</b></p>` : ''}
      <div class="row">
        <button class="btn primary" data-act="again">Play again 🔁</button>
        <button class="btn" data-act="back" data-arg="${quiz.back}">Pick another 📚</button>
      </div>
    </div>`;
}

// ---------- Quiz builders ----------
function startMath(id) {
  const t = MATH_TOPICS.find(x => x.id === id);
  startQuiz({ key: 'math:' + id, guide: ['math', id], title: `${t.icon} ${t.name}`, back: 'mathTopics', restart: () => startMath(id), make: lvl => MathGen[id](lvl) });
}

function startPack(idx) {
  const p = MATH_PACKS[idx];
  const guideMap = {
    'p1-bonds10': 'bonds', 'p2-bonds20': 'bonds', 'p3-add': 'addition',
    'p4-sub20': 'subtraction', 'p5-sub100': 'subtraction',
    'p6-mult-a': 'multiplication', 'p7-mult-b': 'multiplication',
    'p8-div-a': 'division', 'p9-div-b': 'division',
    'p10-oddeven': 'oddEven', 'p11-prime': 'prime',
    'p12-mixed': 'placeValue', 'p13-words': 'wordProblems',
    'p14-patcomp': 'patterns', 'p15-shapetime': 'shapes',
    'p16-fractions': 'fractions', 'p17-decimals': 'decimals',
    'p18-areaperim': 'areaPerimeter', 'p19-percent': 'percentages',
    'p20-pemdas': 'pemdas', 'p21-angalg': 'angles',
  };
  startQuiz({
    key: 'pack:' + p.id, guide: ['math', guideMap[p.id] || 'addition'],
    title: `${p.icon} ${p.title}`, back: 'mathPacks',
    fixed: true, total: p.items.length, exIds: p.exIds,
    restart: () => startPack(idx),
    make: (_, qz) => p.items[qz.i]()
  });
}

function startSci(id) {
  const t = SCIENCE_TOPICS.find(x => x.id === id);
  const bag = { list: [] };
  startQuiz({
    key: 'sci:' + id, guide: ['science', id], title: `${t.icon} ${t.name}`, back: 'scienceTopics', restart: () => startSci(id),
    make: lvl => {
      if (!bag.list.length) {
        const pool = t.questions.filter(q => lvl >= 2 || q.lvl === 1);
        bag.list = shuffle(pool.length >= 4 ? pool : t.questions);
      }
      const q = bag.list.pop();
      return {
        html: `<div class="big-emoji">${q.e}</div><div class="prompt long">${esc(q.q)}</div>`,
        speak: q.q + ' Is it: ' + q.c.join(', or ') + '?',
        choices: shuffle(q.c), answer: q.c[0], fact: q.fact,
        explain: `The answer is: ${q.c[0]}.`
      };
    }
  });
}

function startReading(id) {
  if (id === 'phonics') {
    const bag = { list: [] };
    startQuiz({
      key: 'read:phonics', guide: ['reading', 'phonics'], title: '🔤 Phonics & Sounds', back: 'readingTopics', restart: () => startReading('phonics'),
      make: lvl => {
        if (!bag.list.length) {
          const pool = PHONICS_Q.filter(q => lvl >= 2 || q.lvl === 1);
          bag.list = shuffle(pool.length >= 4 ? pool : PHONICS_Q);
        }
        const q = bag.list.pop();
        return {
          html: `<div class="big-emoji">${q.e}</div><div class="prompt long">${esc(q.q)}</div>`,
          speak: q.q, choices: shuffle(q.c), answer: q.c[0], explain: q.hint
        };
      }
    });
  } else if (id === 'rhyme') {
    const bag = { list: [] };
    startQuiz({
      key: 'read:rhyme', guide: ['reading', 'rhyme'], title: '🎵 Rhyming Words', back: 'readingTopics', restart: () => startReading('rhyme'),
      make: lvl => {
        if (!bag.list.length) {
          const pool = RHYME_Q.filter(q => lvl >= 2 || q.lvl === 1);
          bag.list = shuffle(pool.length >= 4 ? pool : RHYME_Q);
        }
        const q = bag.list.pop();
        return {
          html: `<div class="big-emoji">${q.e}</div><div class="prompt">Which word rhymes with <b class="hl-word">${esc(q.w)}</b>?</div>`,
          speak: `Which word rhymes with ${q.w}?`,
          choices: shuffle(q.c), answer: q.c[0], explain: q.hint
        };
      }
    });
  } else if (id === 'vocab36') {
    const bag = { list: [] };
    startQuiz({
      key: 'read:vocab36', guide: ['reading', 'vocab36'], title: '📚 Vocabulary & Clues', back: 'readingTopics', restart: () => startReading('vocab36'),
      make: () => {
        if (!bag.list.length) bag.list = shuffle(VOCAB_36_Q);
        const q = bag.list.pop();
        return {
          html: `<div class="big-emoji">${q.e}</div><div class="prompt long">${esc(q.q)}</div>`,
          speak: q.q, choices: shuffle(q.c), answer: q.c[0], explain: q.hint
        };
      }
    });
  } else if (id === 'grammar36') {
    const bag = { list: [] };
    startQuiz({
      key: 'read:grammar36', guide: ['reading', 'grammar36'], title: '📝 Grammar & Sentences', back: 'readingTopics', restart: () => startReading('grammar36'),
      make: () => {
        if (!bag.list.length) bag.list = shuffle(GRAMMAR_36_Q);
        const q = bag.list.pop();
        return {
          html: `<div class="big-emoji">${q.e}</div><div class="prompt long">${esc(q.q)}</div>`,
          speak: q.q, choices: shuffle(q.c), answer: q.c[0], explain: q.hint
        };
      }
    });
  } else if (id === 'spell') {
    const bag = { list: [] };
    startQuiz({
      key: 'read:spell', guide: ['reading', 'spell'], title: '✏️ Build a Word', back: 'readingTopics', restart: () => startReading('spell'),
      make: lvl => {
        if (!bag.list.length) {
          const pool = SPELL_Q.filter(q => lvl >= 2 || q.lvl === 1);
          bag.list = shuffle(pool.length >= 4 ? pool : SPELL_Q);
        }
        const q = bag.list.pop();
        return {
          html: `<div class="big-emoji">${q.e}</div><div class="prompt spell-word">${esc(q.word)}</div><div class="caption">Tap the missing letter${q.missing.length > 1 ? 's' : ''} to spell 🔊</div>`,
          speak: `Spell the word ${q.full}! What is missing?`,
          choices: shuffle(q.c), answer: q.missing, explain: `${q.full} is spelled ${q.full.toUpperCase()}!`
        };
      }
    });
  }
}

function startSightQuiz(lvl) {
  const list = SIGHT_WORDS[lvl];
  const bag = { list: [] };
  startQuiz({
    key: 'read:sight', guide: ['reading', 'sight'], title: `👀 Sight Words (G${lvl})`, back: 'sightPick', restart: () => startSightQuiz(lvl),
    make: () => {
      if (!bag.list.length) bag.list = shuffle(list);
      const [word, sent] = bag.list.pop();
      const others = shuffle(list.filter(x => x[0] !== word)).slice(0, 3).map(x => x[0]);
      return {
        html: `<div class="prompt">Listen and tap the word you hear!</div><div class="big-emoji">👂</div>`,
        autoSpeak: () => speak(word, 'en-US', 0.85),
        speakAgain: () => speak(`${word}. ${sent}`, 'en-US', 0.85),
        choices: shuffle([word, ...others]), answer: word,
        explain: `The word is “${word}” — ${sent}`
      };
    }
  });
}

function startStoryQuiz(id) {
  const s = SHORT_STORIES.find(x => x.id === id);
  startQuiz({
    key: 'story:' + id, guide: ['reading', 'stories'], title: `${s.icon} ${s.title}`, back: 'storyRead',
    fixed: true, total: s.questions.length,
    restart: () => startStoryQuiz(id),
    make: (_, qz) => {
      const q = s.questions[qz.i];
      return {
        html: `<div class="big-emoji">${s.icon}</div><div class="prompt long">${esc(q.q)}</div>`,
        speak: q.q, choices: shuffle(q.c), answer: q.c[0],
        explain: `In the story, the answer is: ${q.c[0]}.`
      };
    }
  });
}

function startLang() {
  const L = LANGUAGES.find(l => l.id === screen.lang), V = VOCAB.find(v => v.id === screen.vocab);
  const li = LANG_INDEX[L.id];
  const bag = { list: [] };
  const langScreen = { lang: L.id, vocab: V.id };
  startQuiz({
    key: `lang:${V.id}:${L.id}`, guide: ['languages', L.id], title: `<span class="flag ${L.flag} mini"></span> ${V.name}`, back: 'langMode', restart: () => { screen = { ...screen, ...langScreen }; startLang(); },
    make: lvl => {
      if (!bag.list.length) bag.list = shuffle(V.words);
      const w = bag.list.pop();
      const seen = new Set([w[li]]);
      const others = shuffle(V.words).filter(x => x[0] !== w[0] && !seen.has(x[li]) && seen.add(x[li])).slice(0, 3);
      const mode = lvl === 1 ? 'listen' : pick(lvl === 2 ? ['listen', 'say'] : ['listen', 'say', 'say']);
      if (mode === 'listen') {
        const phon = getPhonetic(w[li]);
        return {
          html: `<div class="prompt">Which picture is…</div><div class="foreign">“${esc(w[li])}”</div>${phon ? `<div class="phonetic-pill">Say it: <b>${esc(phon)}</b></div>` : ''}`,
          autoSpeak: () => speak(w[li], L.voice, 0.82, phon || w[1]),
          speakAgain: () => speak(w[li], L.voice, 0.72, phon || w[1]),
          pictures: true,
          accept: [w[1], w[li]],
          choices: shuffle([w[0], ...others.map(o => o[0])]), answer: w[0],
          explain: `“${w[li]}” means ${w[1]} ${w[0]}`,
          onRight: () => speak(w[li], L.voice, 0.82, phon || w[1])
        };
      }
      const phon = getPhonetic(w[li]);
      return {
        html: `<div class="big-emoji">${w[0]}</div><div class="prompt">How do you say <b>${esc(w[1])}</b> in ${L.name}?</div>`,
        autoSpeak: () => { if (kid().age <= 7) speak(`How do you say ${w[1]} in ${L.name}?`); },
        speakAgain: () => speak(`How do you say ${w[1]} in ${L.name}?`),
        choices: shuffle([w[li], ...others.map(o => o[li])]), answer: w[li],
        explain: `${w[1]} is “${w[li]}”${phon ? ` (${phon})` : ''}.`,
        onRight: () => speak(w[li], L.voice, 0.82, phon || w[1])
      };
    }
  });
  screen = { ...screen, ...langScreen };
}

// ---------- Events ----------
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const a = b.dataset.act, arg = b.dataset.arg;
  if (a === 'lsLangOpen') { lsState.lang = arg; lsState.page = 0; go('languageStudio'); return; }
  if (typeof handleLangStudioAction === 'function' && handleLangStudioAction(a, b)) return;
  switch (a) {
    case 'choose': state.current = arg; save(); go('home'); break;
    case 'edit': go('editProfile', { id: arg }); break;
    case 'back': {
      if (arg === 'profiles') state.current = null;
      go(arg); break;
    }
    case 'openGuidePicker':
      if (typeof openGuidePickerModal === 'function') openGuidePickerModal('all');
      break;
    case 'nav': go(arg); break;
    case 'openBank':
      bankState = { cat: arg, lvl: activeLevel || 1, kind: 'lesson', page: 0, query: '' };
      go('curriculumBank');
      break;
    case 'bankLvl': bankState.lvl = +arg; bankState.page = 0; render(); break;
    case 'bankKind': bankState.kind = arg; bankState.page = 0; render(); break;
    case 'bankPage': bankState.page = +arg; render(); window.scrollTo(0, 0); break;
    case 'openGeo': geoState.mod = arg; geoState.query = ''; go('geoModule'); break;
    case 'openPlanet360': if (typeof openPlanet360Modal === 'function') openPlanet360Modal(arg); break;
    case 'openCountryMap': if (typeof openCountryMapModal === 'function') openCountryMapModal(arg); break;
    case 'geoRegion': geoState.region = arg; render(); break;
    case 'startGeoQuiz': {
      const lv = activeLevel || (kid() ? defaultLevel(kid().age) : 2);
      startQuiz({
        key: `geo:${arg}`,
        guide: ['geography', 'geo-solar'],
        title: `🗺️ Geography Quiz (${arg === 'mixed' ? 'All Topics' : arg})`,
        back: arg === 'mixed' ? 'geographyTopics' : 'geoModule',
        forceLevel: lv,
        total: 10,
        restart: () => go(arg === 'mixed' ? 'geographyTopics' : 'geoModule'),
        make: () => makeGeoQuestion(arg, lv)
      });
      break;
    }
    case 'openHist': histState.mod = arg; histState.query = ''; go('histModule'); break;
    case 'startHistQuiz': {
      const lv = activeLevel || (kid() ? defaultLevel(kid().age) : 2);
      startQuiz({
        key: `hist:${arg}`,
        guide: ['history', 'hist-humanity'],
        title: `🏺 History Quiz (${arg === 'mixed' ? 'All Topics' : arg})`,
        back: arg === 'mixed' ? 'historyTopics' : 'histModule',
        forceLevel: lv,
        total: 10,
        restart: () => go(arg === 'mixed' ? 'historyTopics' : 'histModule'),
        make: () => makeHistQuestion(arg, lv)
      });
      break;
    }
    case 'startBankQuiz': {
      const [bCat, bLvl] = arg.split(':');
      const lv = +bLvl || 1;
      const meta = BANK_CATS.find(c => c.id === bCat) || BANK_CATS[0];
      startQuiz({
        key: `bank:${bCat}:L${lv}`,
        guide: [bCat, bCat === 'math' ? 'preAlgebra' : bCat === 'science' ? 'biology' : bCat === 'reading' ? 'stories' : bCat === 'geography' ? 'geo-solar' : bCat === 'history' ? 'hist-humanity' : 'fr'],
        title: `${meta.icon} ${meta.name} ${levelName(lv)} Quiz (from 1,200)`,
        back: 'curriculumBank',
        forceLevel: lv,
        total: 10,
        restart: () => go('curriculumBank'),
        make: () => CurriculumBank.makeQuizQuestion(bCat, lv)
      });
      break;
    }
    case 'selectPlan':
      pendingCheckoutPlan = PRICING_PLANS.find(p => p.id === arg) || null;
      render();
      break;
    case 'closeCheckout': pendingCheckoutPlan = null; render(); break;
    case 'relDev': License.releaseDevice(arg); render(); break;
    case 'deactivateLic': License.deactivate(); pendingCheckoutPlan = null; render(); break;
    case 'setGrade': gradeFilter = arg; render(); break;
    case 'setDiff':
      activeLevel = +arg;
      if (kid()) {
        // Persist chosen difficulty so clicking Medium / Difficult actually links all topics!
        kid().levels = kid().levels || {};
        save();
      }
      render();
      break;
    case 'startAge12': {
      const lvl = arg === 'all' ? null : +arg;
      const pool = lvl ? AGE12_EXERCISES.filter(e => e.lvl === lvl) : shuffle(AGE12_EXERCISES);
      startQuiz({
        key: 'age12:algebra', guide: ['math', 'preAlgebra'],
        title: `🎓 Age 12+ ${lvl ? levelName(lvl) : 'Mixed'} Quiz`,
        back: 'mathTopics', fixed: true, total: pool.length,
        restart: () => { gradeFilter = 'age12'; go('mathTopics'); },
        make: (_, qz) => {
          const it = pool[qz.i];
          const stepsHtml = `<ol class="step-demo">${it.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
          return {
            html: `<span class="a12-tag">${esc(it.tag)} · ${levelName(it.lvl)}</span>
              <div class="prompt long">${esc(it.q)}</div>
              <details class="step-peek"><summary>🔍 Peek at Step-by-Step Hint</summary><div class="step-body">${esc(it.steps[0])}</div></details>`,
            speak: it.q, choices: shuffle(it.c), answer: it.c[0],
            explain: it.steps.join(' → '), stepsHtml
          };
        }
      });
      break;
    }
    case 'ptab': parentTab = arg; render(); break;
    case 'parentLogout': state.parentSession = null; save(); go('profiles'); break;
    case 'parentLaunchAll': parentTab = 'access'; render(); break;
    case 'parentJump': {
      const [view, g] = arg.split(':');
      gradeFilter = g === 'age12' ? 'age12' : 'all';
      if (view === 'conceptsView') go('conceptsView', { guideCat: g || 'math', guideBack: 'parentPortal' });
      else go(view);
      break;
    }
    case 'toggleFollow': {
      const f = (state.followUps || []).find(x => x.id === arg);
      if (f) { f.done = !f.done; save(); render(); }
      break;
    }
    case 'delFollow':
      state.followUps = (state.followUps || []).filter(x => x.id !== arg);
      save(); render(); break;
    case 'delPNote': {
      const [kidId, idx] = arg.split(':');
      if (state.parentNotes && state.parentNotes[kidId]) {
        state.parentNotes[kidId].splice(+idx, 1); save(); render();
      }
      break;
    }
    case 'openGuide': go('conceptsView', { guideCat: arg, guideBack: b.dataset.back }); break;
    case 'sound': state.sound = !state.sound; save(); if (!state.sound) cancelSpeech(); b.textContent = state.sound ? '🔊' : '🔇'; break;

    // Math
    case 'startMath': startMath(arg); break;
    case 'startPack': startPack(+arg); break;
    case 'mtCell': {
      const [r, c] = arg.split('x').map(Number);
      mtState.r = r; mtState.c = c;
      if (mtState.hide) mtState.revealed.add(arg);
      render();
      speak(`${r} times ${c} equals ${r * c}`);
      break;
    }
    case 'mtRow': mtState.r = +arg; render(); speak(`Counting by ${arg}s`); break;
    case 'mtCol': mtState.c = +arg; render(); speak(`Column ${arg}`); break;
    case 'mtMode':
      mtState.hide = arg === 'hide';
      mtState.revealed = new Set();
      render();
      break;
    case 'mtRange': {
      const [a, b] = arg.split('-').map(Number);
      mtState.start = a; mtState.end = b; mtState.range = arg;
      mtState.r = a; mtState.c = a; mtState.revealed = new Set();
      render();
      break;
    }
    case 'mtSay': speak(`${mtState.r} times ${mtState.c} equals ${(mtState.r * mtState.c).toLocaleString()}`); break;
    case 'dvRange': {
      const [a, b] = arg.split('-').map(Number);
      divState.start = a; divState.end = b; divState.range = arg;
      divState.dividend = a; divState.divisor = 1; divState.revealed = new Set();
      render();
      break;
    }
    case 'dvCell': {
      const [d, v] = arg.split('/').map(Number);
      divState.dividend = d; divState.divisor = v;
      if (divState.hide) divState.revealed.add(arg);
      render();
      const qv = Math.floor(d / v), rm = d % v;
      speak(`${d} divided by ${v} equals ${qv}${rm ? ' with remainder ' + rm : ''}`);
      break;
    }
    case 'dvRow': divState.dividend = +arg; render(); break;
    case 'dvCol': divState.divisor = +arg; render(); break;
    case 'dvExact': divState.exactOnly = !divState.exactOnly; render(); break;
    case 'dvMode': divState.hide = !divState.hide; divState.revealed = new Set(); render(); break;
    case 'dvSay': {
      const qv = Math.floor(divState.dividend / divState.divisor), rm = divState.dividend % divState.divisor;
      speak(`${divState.dividend} divided by ${divState.divisor} equals ${qv}${rm ? ' with remainder ' + rm : ''}`);
      break;
    }
    case 'oeSet': oeNum = +arg; render(); speak(`${oeNum} is ${oeNum % 2 === 0 ? 'even' : 'odd'}`); break;
    case 'oeSay': speak(`${oeNum} is ${oeNum % 2 === 0 ? 'even! Every buddy has a partner!' : 'odd! One buddy is left alone!'}`); break;
    case 'prSet': prNum = +arg; render(); speak(`${prNum} is ${isPrime(prNum) ? 'prime' : 'composite'}`); break;
    case 'prSay': speak(isPrime(prNum) ? `${prNum} is a prime number. It can only make one rectangle: 1 by ${prNum}.` : `${prNum} is a composite number. It can make extra rectangles!`); break;

    // Science & 6 Disciplines
    case 'startSci': startSci(arg); break;
    case 'openDisc': sciDiscState = { id: arg, page: 0, query: '' }; go('sciDiscipline'); break;
    case 'discPage': sciDiscState.page = Math.max(0, +arg); render(); break;
    case 'sayDiscItem': {
      const [did, idx] = arg.split(':');
      const d = SCIENCE_DISCIPLINES.find(x => x.id === did);
      if (d && d.items[+idx]) speak(`${d.items[+idx].title}. ${d.items[+idx].lesson}`);
      break;
    }
    case 'startDiscQuiz': {
      const [did, mode] = arg.split(':');
      const d = SCIENCE_DISCIPLINES.find(x => x.id === did);
      if (!d) break;
      const pool = mode === 'page'
        ? d.items.slice(sciDiscState.page * 20, sciDiscState.page * 20 + 20)
        : shuffle(d.items).slice(0, 10);
      startQuiz({
        key: `disc:${did}`, guide: ['science', did], title: `${d.icon} ${d.name} Quiz`, back: 'sciDiscipline',
        fixed: true, total: pool.length,
        restart: () => { sciDiscState.id = did; startQuiz({ key: `disc:${did}`, guide: ['science', did], title: `${d.icon} ${d.name} Quiz`, back: 'sciDiscipline', fixed: true, total: pool.length, make: (_, qz) => { const it = pool[qz.i]; return { html: `<div class="big-emoji">${it.icon}</div><div class="prompt long">${esc(it.q)}</div>`, speak: it.q, choices: shuffle(it.c), answer: it.c[0], fact: it.lesson, explain: `The answer is ${it.c[0]}. ${it.lesson}` }; } }); },
        make: (_, qz) => {
          const it = pool[qz.i];
          return {
            html: `<div class="big-emoji">${it.icon}</div><div class="prompt long">${esc(it.q)}</div>`,
            speak: it.q, choices: shuffle(it.c), answer: it.c[0], fact: it.lesson,
            explain: `The answer is ${it.c[0]}. ${it.lesson}`
          };
        }
      });
      break;
    }

    // Reading
    case 'openRead':
      if (arg === 'sight') go('sightPick');
      else if (arg === 'stories') go('storyPick');
      else startReading(arg);
      break;
    case 'sightOpen': go('sightCards', { sightLvl: +arg, i: 0 }); setTimeout(saySight, 300); break;
    case 'sightNav': screen.i = +arg; render(); saySight(); break;
    case 'saySight': saySight(); break;
    case 'startSightQuiz': startSightQuiz(+arg); break;
    case 'openStory': go('storyRead', { storyId: arg }); break;
    case 'sayStory': {
      const s = SHORT_STORIES.find(x => x.id === arg);
      if (s) speak(s.title + '. ' + s.text, 'en-US', 0.9);
      break;
    }
    case 'startStoryQuiz': startStoryQuiz(arg); break;

    // Languages
    case 'pickLang': go('langTopics', { lang: arg }); break;
    case 'pickVocab': go('langMode', { lang: screen.lang, vocab: arg }); break;
    case 'flash': go('flashcards', { lang: screen.lang, vocab: screen.vocab, i: 0 }); setTimeout(() => sayWord(false), 300); break;
    case 'card': screen.i = +arg; render(); sayWord(false); break;
    case 'sayWord': sayWord(false); break;
    case 'sayWordSlow': sayWord(true); break;
    case 'startLang': startLang(); break;

    // Quiz
    case 'sayQ': quiz.q.speakAgain ? quiz.q.speakAgain() : speak(quiz.q.speak); break;
    case 'answer': answer(b, arg); break;
    case 'next':
      if (typeof License !== 'undefined' && !License.canStartExercise()) { go('licensingView'); break; }
      next();
      break;
    case 'again': quiz.restart(); break;
  }
});

function sayWord(slow = false) {
  const L = LANGUAGES.find(l => l.id === screen.lang), V = VOCAB.find(v => v.id === screen.vocab);
  const w = V.words[screen.i || 0][LANG_INDEX[L.id]];
  speak(w, L.voice, slow ? 0.58 : 0.82, getPhonetic(w) || w);
}
function saySight() {
  const [word, sent] = SIGHT_WORDS[screen.sightLvl || 1][screen.i || 0];
  speak(`${word}. ${sent}`, 'en-US', 0.88);
}

render();
