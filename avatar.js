// ===== 18-Year-Old Young-Adult Guides (Leo & Maya) =====
// Features realistic shaded SVG human portraits (default) with a toggle to switch to
// studio photo portraits, natural human voice selection, blinking, lip-sync,
// articulated gestures (wave, point, think, cheer, read), and section intros.

const AVATAR_SCRIPTS = {
  profiles: { gesture: 'wave', text: 'Hi there! I am {name}, your learning buddy! Pick your profile or tap Add Learner to start our adventure!' },
  home: { gesture: 'wave', text: 'Welcome back! Today we can explore Math, Science, Reading, or Languages. What would you like to learn first?' },
  mathTopics: { gesture: 'point', text: 'Welcome to Math! Explore the 100 by 100 Multiplication Table, Division Table up to 300, Odd and Even Lab, Prime Numbers, or 210 exercises!' },
  mathPacks: { gesture: 'point', text: 'Here are all 210 Math exercises across Grades 1 through 6! You can pick multiple-choice or type your own answer!' },
  multTable: { gesture: 'point', text: 'Expand the Multiplication Table all the way up to 100 by 100, and scroll beneath it for the Interactive Division Table up to 300!' },
  oddEvenLesson: { gesture: 'think', text: 'Let us pair up buddies! If every buddy has a partner, the number is even. If one is left alone, it is odd!' },
  primeLesson: { gesture: 'think', text: 'A prime number can only make one skinny rectangle. Tap any number from 2 to 30 to test it yourself!' },
  scienceTopics: { gesture: 'point', text: 'Welcome to Science! Explore six full disciplines — Biology, Chemistry, Physics, Astronomy, Earth Science, and Robotics — each with 200 lessons and quizzes!' },
  sciDiscipline: { gesture: 'read', text: 'Browse any of the 200 lessons here, or launch a timed quiz where you can click OR type your answer!' },
  readingTopics: { gesture: 'read', text: 'Welcome to Reading! Practice phonics, sight words, rhymes, spelling, vocabulary, grammar, and exciting stories!' },
  sightPick: { gesture: 'read', text: 'Choose Grade 1 or Grade 2 sight words to practice reading smoothly and confidently!' },
  sightCards: { gesture: 'read', text: 'Tap the card to hear the sight word and sentence, then say it out loud with me!' },
  storyPick: { gesture: 'read', text: 'Pick a story to read together! Tap Read Aloud if you would like me to narrate it.' },
  storyRead: { gesture: 'read', text: 'Enjoy this story! When you finish reading, tap Answer Questions to check what you remember.' },
  langPick: { gesture: 'wave', text: 'Bonjour! Hola! Ciao! Hallo! Pick French, Spanish, Italian, or German and learn real words and everyday phrases!' },
  langTopics: { gesture: 'point', text: 'Pick a word group! Listen at normal or slow speed, then practice by clicking or typing your answers!' },
  langMode: { gesture: 'point', text: 'Start with Learn Words to practice pronunciation, or jump straight into Play Quiz to earn stars!' },
  flashcards: { gesture: 'read', text: 'Tap Listen or Slow to hear the word clearly, and check the pronunciation helper right below it!' },
  conceptsView: { gesture: 'think', text: 'Understanding why something matters makes it easy to remember! Read these real-life examples with me.' },
  stickers: { gesture: 'cheer', text: 'Look at your awesome sticker book! You unlock a brand-new sticker for every ten stars you earn!' },
  results: { gesture: 'cheer', text: 'Hooray! You finished the quiz! Great effort and keep growing your brain every single day!' },
  editProfile: { gesture: 'wave', text: 'Grown-ups can update names, ages, animal friends, pick natural human voices, and check progress right here!' },
  parentPortal: { gesture: 'point', text: 'Welcome to the Parent Portal! Here you have full 18 plus unrestricted access, mastery coaching guides, follow-up scheduling, and progress tracking.' },
  geographyTopics: { gesture: 'point', text: 'Welcome to Geography! Blast off into the Universe and Solar System, dive inside Planet Earth, and explore 62 countries, capitals, and global economic cities!' },
  geoModule: { gesture: 'read', text: 'Take your time exploring this Geography guide, and tap Quiz This Topic whenever you are ready to test what you discovered!' },
  historyTopics: { gesture: 'wave', text: 'Welcome to World History! Discover the story of humanity, nations, cultures, diversity, population growth, and 18 world heritage wonders!' },
  histModule: { gesture: 'read', text: 'History connects all of us across time and continents! Read the timeline and tap Quiz This Topic to earn stars.' },
  languageStudio: { gesture: 'point', text: 'Welcome to the 5-Module Language Mastery Studio! Follow the Weekly Practice Matrix across Dictation, Conjugation, Speaking, Writing, and Reasoning.' },
  languageStudioMod: { gesture: 'read', text: 'Try the interactive drill right at the top — listen, type, shift tenses, shadow out loud, or record your monologue!' }
};

const GESTURE_EMOJI = { wave: '👋', point: '👉', think: '🤔', cheer: '🎉', read: '📖' };

const Avatar = {
  talking: false,
  gesture: 'wave',
  minimized: false,
  lastScreen: null,
  bubbleText: '',
  mouthTimer: null,
  blinkTimer: null,
  mouthIdx: 0,

  profile() { return (typeof getActiveGuide === 'function') ? getActiveGuide() : { id: this.who() === 'boy' ? 'leo' : 'maya', name: this.who() === 'boy' ? 'Leo' : 'Maya', age: 18, gender: this.who(), photo: this.who() === 'boy' ? 'assets/leo.jpg' : 'assets/maya.jpg' }; },
  who() { return (state && state.guide === 'boy') ? 'boy' : 'girl'; },
  name() { return this.profile().name; },
  mode() { return (state && state.avatarMode === 'svg') ? 'svg' : (this.profile().photo ? 'photo' : 'svg'); },
  photo(who = this.who()) {
    const p = this.profile();
    if (p && p.photo) return p.photo;
    return who === 'boy' ? 'assets/leo.jpg' : 'assets/maya.jpg';
  },
  autoIntro() { return state ? state.avatarAuto !== false : true; },

  // Realistic human-proportioned shaded SVG portrait of an 18-year-old young man (Leo) or young woman (Maya)
  realisticSvg(who = this.who()) {
    const boy = who === 'boy';
    const id = 'rsvg-' + who;
    const hairMain = boy ? '#4a311f' : '#4a2c17';
    const hairDark = boy ? '#24150b' : '#231208';
    const hairLight = boy ? '#8b6240' : '#8d5b3a';
    const shirt1 = boy ? '#1e3a8a' : '#db2777';
    const shirt2 = boy ? '#172554' : '#9d174d';
    const shirtHi = boy ? '#3b82f6' : '#f472b6';
    const iris1 = boy ? '#4c7c57' : '#7b5536';
    const iris2 = boy ? '#1f3b26' : '#3a2210';

    return `<svg class="rsvg" viewBox="0 0 180 220" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-bg" cx="50%" cy="35%" r="72%">
          <stop offset="0%" stop-color="#f0f9ff"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </radialGradient>
        <radialGradient id="${id}-skin" cx="42%" cy="34%" r="68%">
          <stop offset="0%" stop-color="#ffead6"/>
          <stop offset="50%" stop-color="#f3c7a4"/>
          <stop offset="86%" stop-color="#d8a27b"/>
          <stop offset="100%" stop-color="#be825c"/>
        </radialGradient>
        <radialGradient id="${id}-cheek" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(220,105,115,0.22)"/>
          <stop offset="100%" stop-color="rgba(220,105,115,0)"/>
        </radialGradient>
        <linearGradient id="${id}-neck" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#c38761"/>
          <stop offset="48%" stop-color="#efc19e"/>
          <stop offset="100%" stop-color="#bb7d58"/>
        </linearGradient>
        <radialGradient id="${id}-hair" cx="38%" cy="22%" r="72%">
          <stop offset="0%" stop-color="${hairLight}"/>
          <stop offset="46%" stop-color="${hairMain}"/>
          <stop offset="100%" stop-color="${hairDark}"/>
        </radialGradient>
        <linearGradient id="${id}-shirt" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="${shirtHi}"/>
          <stop offset="35%" stop-color="${shirt1}"/>
          <stop offset="100%" stop-color="${shirt2}"/>
        </linearGradient>
        <radialGradient id="${id}-iris" cx="40%" cy="35%" r="62%">
          <stop offset="0%" stop-color="${iris1}"/>
          <stop offset="70%" stop-color="${iris2}"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </radialGradient>
        <clipPath id="${id}-clip">
          <circle cx="90" cy="108" r="82"/>
        </clipPath>
      </defs>

      <!-- Circular Portrait Background -->
      <circle cx="90" cy="108" r="84" fill="#ffffff"/>
      <g clip-path="url(#${id}-clip)">
        <rect x="0" y="0" width="180" height="220" fill="url(#${id}-bg)"/>

        <!-- Back layered hair volume for 18yo Maya -->
        ${boy ? '' : `
          <path d="M44 74 C36 124 38 168 48 198 L132 198 C142 168 144 124 136 74 Z" fill="url(#${id}-hair)"/>
          <path d="M50 86 Q44 138 54 188" fill="none" stroke="${hairLight}" stroke-width="2.5" opacity="0.38"/>
          <path d="M130 86 Q136 138 126 188" fill="none" stroke="${hairLight}" stroke-width="2.5" opacity="0.38"/>`}

        <!-- Broader young-adult shoulders & tailored outfit -->
        <g class="rsvg-body">
          <path d="M10 212 Q18 156 64 145 L116 145 Q162 156 170 212 Z" fill="url(#${id}-shirt)"/>
          ${boy
            ? `<!-- Crisp white crew-neck tee under tailored navy overshirt jacket -->
               <path d="M68 145 L90 194 L112 145 Z" fill="#f8fafc"/>
               <path d="M66 144 L78 160 L72 198" fill="none" stroke="#93c5fd" stroke-width="1.5" opacity="0.5"/>
               <path d="M114 144 L102 160 L108 198" fill="none" stroke="#93c5fd" stroke-width="1.5" opacity="0.5"/>
               <path d="M62 145 L75 164 L68 171 L54 152 Z" fill="#1e40af"/>
               <path d="M118 145 L105 164 L112 171 L126 152 Z" fill="#1e40af"/>`
            : `<!-- Refined knit sweater with crisp soft-white collared V-neck -->
               <path d="M72 145 L90 174 L108 145 Z" fill="#fdf2f8"/>
               <path d="M64 144 Q90 166 116 144" fill="none" stroke="#fbcfe8" stroke-width="4" stroke-linecap="round"/>
               <path d="M74 168 Q90 176 106 168" fill="none" stroke="#ffffff" opacity="0.32" stroke-width="1.8"/>`}
        </g>

        <!-- Proportional young-adult neck with jawline & collarbone shadow -->
        <rect x="77" y="121" width="26" height="34" rx="10" fill="url(#${id}-neck)"/>
        <path d="M77 125 Q90 140 103 125 L103 132 Q90 146 77 132 Z" fill="rgba(115,58,32,0.28)"/>

        <!-- Subtle gesturing hand (kept sleek & proportional for age 18) -->
        <g class="rsvg-arm">
          <path d="M144 190 Q154 164 148 138" fill="none" stroke="${shirt1}" stroke-width="19" stroke-linecap="round"/>
          <g transform="translate(146,130)">
            <ellipse cx="0" cy="0" rx="9" ry="11" fill="url(#${id}-skin)"/>
            <rect x="-7" y="-15" width="3.5" height="10" rx="1.8" fill="url(#${id}-skin)" transform="rotate(-11 -5 -10)"/>
            <rect x="-1.8" y="-17" width="3.5" height="11" rx="1.8" fill="url(#${id}-skin)"/>
            <rect x="3.4" y="-15" width="3.5" height="10" rx="1.8" fill="url(#${id}-skin)" transform="rotate(9 5 -10)"/>
            <rect x="-11" y="-7" width="3.5" height="8.5" rx="1.8" fill="url(#${id}-skin)" transform="rotate(-40 -9 -3)"/>
          </g>
        </g>

        <!-- Realistic 18-Year-Old Young-Adult Head Rig -->
        <g class="rsvg-head">
          <!-- Proportional ears -->
          <ellipse cx="52" cy="84" rx="7" ry="11.5" fill="url(#${id}-skin)"/>
          <ellipse cx="53" cy="84" rx="3.2" ry="6.5" fill="rgba(145,82,48,0.3)"/>
          <ellipse cx="128" cy="84" rx="7" ry="11.5" fill="url(#${id}-skin)"/>
          <ellipse cx="127" cy="84" rx="3.2" ry="6.5" fill="rgba(145,82,48,0.3)"/>

          <!-- Defined young-adult oval face with sculpted jawline & tapered chin -->
          <path d="${boy
            ? 'M54 74 C53 40 69 27 90 27 C111 27 127 40 126 74 C125 99 116 119 102 128 Q90 133 78 128 C64 119 55 99 54 74 Z'
            : 'M55 74 C54 40 70 28 90 28 C110 28 126 40 125 74 C124 98 114 118 100 127 Q90 132 80 127 C66 118 56 98 55 74 Z'}" fill="url(#${id}-skin)"/>

          <!-- Forehead, nose-bridge & chin lighting highlights -->
          <ellipse cx="81" cy="52" rx="13" ry="7" fill="#fff" opacity="0.18" transform="rotate(-10 81 52)"/>
          <ellipse cx="90" cy="122" rx="10" ry="3.2" fill="#fff" opacity="0.16"/>

          <!-- Subtle natural cheek warmth (adult/college tone, no heavy baby blush) -->
          <ellipse cx="69" cy="95" rx="10" ry="5.5" fill="url(#${id}-cheek)"/>
          <ellipse cx="111" cy="95" rx="10" ry="5.5" fill="url(#${id}-cheek)"/>

          <!-- Mature styled hairstyle for 18yo Leo & Maya -->
          ${boy
            ? `<path d="M51 74 C49 36 66 20 92 19 C117 18 132 36 129 74 C125 54 118 42 106 39 C95 45 81 36 67 45 C58 49 54 60 51 74 Z" fill="url(#${id}-hair)"/>
               <path d="M64 31 Q88 18 115 31" fill="none" stroke="${hairLight}" stroke-width="3.6" stroke-linecap="round" opacity="0.48"/>
               <path d="M74 37 Q92 28 112 37" fill="none" stroke="${hairDark}" stroke-width="2" opacity="0.35"/>`
            : `<path d="M50 86 C47 36 66 20 90 20 C114 20 133 36 130 86 C125 52 114 40 97 38 C82 42 64 49 50 86 Z" fill="url(#${id}-hair)"/>
               <path d="M62 34 Q86 22 112 34" fill="none" stroke="${hairLight}" stroke-width="3.6" stroke-linecap="round" opacity="0.52"/>
               <!-- Sleek side hair waves framing face -->
               <path d="M53 68 Q49 102 58 138" fill="none" stroke="${hairMain}" stroke-width="6.5" stroke-linecap="round"/>
               <path d="M127 68 Q131 102 122 138" fill="none" stroke="${hairMain}" stroke-width="6.5" stroke-linecap="round"/>`}

          <!-- Defined young-adult eyebrows -->
          <path d="${boy ? 'M64 69 Q74 64 84 67.5 M96 67.5 Q106 64 116 69' : 'M65 69 Q75 63.5 84 67 M96 67 Q105 63.5 115 69'}" fill="none" stroke="${hairDark}" stroke-width="${boy ? '2.8' : '2.2'}" stroke-linecap="round"/>

          <!-- Refined almond eyes with natural proportional irises & lashes -->
          <g class="rsvg-eyes">
            <g transform="translate(74,80)">
              <path d="M-9.5 0 Q0 -6.5 9.5 0 Q0 5 -9.5 0 Z" fill="#fefefe"/>
              <circle cx="0.3" cy="0" r="4.1" fill="url(#${id}-iris)"/>
              <circle cx="0.3" cy="0" r="1.9" fill="#0f172a"/>
              <circle cx="-1.3" cy="-1.5" r="1.3" fill="#ffffff"/>
              <path d="M-9.5 0 Q0 -7 9.5 0" fill="none" stroke="#241710" stroke-width="${boy ? '1.8' : '2.2'}" stroke-linecap="round"/>
              <path d="M-8.5 -5.5 Q0 -9.5 8.5 -5.5" fill="none" stroke="rgba(120,68,40,0.28)" stroke-width="1.1"/>
            </g>
            <g transform="translate(106,80)">
              <path d="M-9.5 0 Q0 -6.5 9.5 0 Q0 5 -9.5 0 Z" fill="#fefefe"/>
              <circle cx="-0.3" cy="0" r="4.1" fill="url(#${id}-iris)"/>
              <circle cx="-0.3" cy="0" r="1.9" fill="#0f172a"/>
              <circle cx="-1.9" cy="-1.5" r="1.3" fill="#ffffff"/>
              <path d="M-9.5 0 Q0 -7 9.5 0" fill="none" stroke="#241710" stroke-width="${boy ? '1.8' : '2.2'}" stroke-linecap="round"/>
              <path d="M-8.5 -5.5 Q0 -9.5 8.5 -5.5" fill="none" stroke="rgba(120,68,40,0.28)" stroke-width="1.1"/>
            </g>
          </g>

          <!-- Sculpted young-adult nose bridge & tip -->
          <path d="M88.5 79 L86.5 95 Q90 99 95.5 95" fill="none" stroke="rgba(145,82,48,0.38)" stroke-width="1.7" stroke-linecap="round"/>
          <ellipse cx="90" cy="95.5" rx="2.6" ry="1.5" fill="#ffffff" opacity="0.28"/>

          <!-- Animated natural smiling / talking lips -->
          <g class="rsvg-mouth">
            <path class="rm-smile" d="M77 109 Q90 119 103 109 Q90 111.5 77 109 Z" fill="${boy ? '#b85c62' : '#be4c65'}"/>
            <path class="rm-teeth-s" d="M79 109.5 Q90 115 101 109.5 Q90 111.5 79 109.5 Z" fill="#ffffff"/>
            <ellipse class="rm-open" cx="90" cy="112" rx="8.5" ry="6" fill="#7f1d32" style="display:none"/>
            <path class="rm-teeth-o" d="M82.5 108.5 Q90 110 97.5 108.5 L96.5 110.5 Q90 111.5 83.5 110.5 Z" fill="#ffffff" style="display:none"/>
            <ellipse class="rm-tongue" cx="90" cy="115" rx="4.8" ry="2.5" fill="#fb7185" style="display:none"/>
          </g>
        </g>
      </g>
      <!-- Outer ring -->
      <circle cx="90" cy="108" r="83" fill="none" stroke="${boy ? '#2563eb' : '#db2777'}" stroke-width="5" class="rsvg-ring"/>
    </svg>`;
  },

  frameHtml(who = this.who()) {
    const p = this.profile();
    const nm = p.name;
    const badge = GESTURE_EMOJI[this.gesture] || '👋';
    const inner = this.mode() === 'photo' && p.photo
      ? `<div class="photo-av-ring"><img class="photo-av-img" src="${p.photo}" alt="${nm}, your age ${p.age} learning guide" draggable="false" /></div>`
      : `<div class="photo-av-ring svg-ring-wrap">${typeof guidePortraitSvg === 'function' ? guidePortraitSvg(p, 'dock') : this.realisticSvg(who)}</div>`;
    return `<div class="photo-av-wrap">
      ${inner}
      <span class="photo-av-badge" id="gd-badge">${badge}</span>
      <span class="photo-av-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="photo-av-sparkles" aria-hidden="true">✨ ⭐</span>
    </div>`;
  },

  ensureDock() {
    let dock = document.getElementById('guide-dock');
    if (!dock) {
      dock = document.createElement('aside');
      dock.id = 'guide-dock';
      dock.className = 'guide-dock photo-mode';
      dock.setAttribute('aria-label', 'Learning guide avatar');
      document.body.appendChild(dock);
      dock.addEventListener('click', e => this.handleClick(e));
    }
    this.renderDock();
    this.startBlinkLoop();
  },

  renderDock() {
    const dock = document.getElementById('guide-dock');
    if (!dock) return;
    const who = this.who();
    const nm = this.name();
    dock.classList.toggle('minimized', !!this.minimized);
    dock.classList.toggle('talking', !!this.talking);
    dock.dataset.gesture = this.gesture;

    if (this.minimized) {
      dock.innerHTML = `<button class="gd-restore" data-avact="restore" title="Show ${nm}">
        <span>${who === 'boy' ? '👦' : '👧'}</span><span>${nm}</span>
      </button>`;
      return;
    }

    const vInfo = (typeof VoiceStudio !== 'undefined')
      ? VoiceStudio.describeActiveVoice(who, (typeof screen !== 'undefined' && screen.name) || 'home')
      : { badge: 'Age 18', kind: 'unknown' };
    const shortTag = vInfo.kind === 'recorded' ? 'Custom Voice'
      : vInfo.kind === 'natural-tts' ? 'Age 18 · Natural'
      : 'Age 18';

    const p = this.profile();
    const bubble = this.bubbleText || `Hi! I'm ${nm}. Tap 🔊 to hear me introduce this section!`;
    dock.innerHTML = `
      <div class="gd-bubble" id="gd-bubble">
        <div class="gd-bubble-head">
          <span class="gd-name" title="${esc(vInfo.detail || '')}">${who === 'boy' ? '🧑' : '👩'} ${esc(p.name)} (${p.age}) · ${shortTag}</span>
          <div class="gd-mini-btns">
            <button data-avact="gallery" title="Choose from 20 Age 18+ Guides">👥</button>
            <button data-avact="switch" title="Switch Leo / Maya">${who === 'boy' ? '👩' : '🧑'}</button>
            ${p.photo ? `<button data-avact="style" title="Switch SVG / Photo">${this.mode() === 'svg' ? '📷' : '🎨'}</button>` : ''}
            <button data-avact="voice" title="Choose voice (20 presets + Voice Studio)">🎙️</button>
            <button data-avact="replay" title="Hear intro">🔊</button>
            <button data-avact="auto" title="Auto-speak intros: ${this.autoIntro() ? 'ON' : 'OFF'}">${this.autoIntro() ? '💬' : '🔕'}</button>
            <button data-avact="min" title="Minimize">−</button>
          </div>
        </div>
        <p class="gd-text" id="gd-text">${esc(bubble)}</p>
      </div>
      <button class="gd-stage photo-stage" data-avact="replay" aria-label="Tap ${nm} to speak">
        ${this.frameHtml(who)}
      </button>`;
  },

  handleClick(e) {
    const b = e.target.closest('[data-avact]');
    if (!b) return;
    const act = b.dataset.avact;
    if (act === 'gallery') {
      if (typeof openGuidePickerModal === 'function') openGuidePickerModal('all');
    } else if (act === 'switch') {
      const next = this.who() === 'boy' ? 'girl' : 'boy';
      state.guide = next;
      state.guideId = next === 'boy' ? 'leo' : 'maya';
      save(); this.renderDock(); this.introduce(screen.name, true);
    } else if (act === 'style') {
      state.avatarMode = this.mode() === 'svg' ? 'photo' : 'svg';
      save(); this.renderDock();
    } else if (act === 'voice') {
      if (typeof openVoiceModal === 'function') openVoiceModal();
    } else if (act === 'replay') {
      this.introduce(screen.name, true);
    } else if (act === 'auto') {
      state.avatarAuto = !this.autoIntro();
      save(); this.renderDock();
    } else if (act === 'min') {
      this.minimized = true; this.stopTalking(); this.renderDock();
    } else if (act === 'restore') {
      this.minimized = false; this.renderDock(); this.introduce(screen.name, true);
    }
  },

  setGesture(g = 'wave') {
    this.gesture = g;
    const dock = document.getElementById('guide-dock');
    if (dock) dock.dataset.gesture = g;
    const badge = document.getElementById('gd-badge');
    if (badge) badge.textContent = GESTURE_EMOJI[g] || '👋';
  },

  setBubble(text) {
    this.bubbleText = text;
    const el = document.getElementById('gd-text');
    if (el) el.textContent = text;
  },

  startTalking(gesture) {
    this.talking = true;
    if (gesture) this.setGesture(gesture);
    const dock = document.getElementById('guide-dock');
    if (dock) dock.classList.add('talking');
    if (this.mouthTimer) clearInterval(this.mouthTimer);
    const seq = [6.2, 3.0, 7.2, 4.0, 0];
    this.mouthTimer = setInterval(() => {
      if (!this.talking) { this.stopTalking(); return; }
      this.mouthIdx = (this.mouthIdx + 1) % seq.length;
      this.applyMouth(seq[this.mouthIdx]);
    }, 125);
  },

  stopTalking() {
    this.talking = false;
    if (this.mouthTimer) { clearInterval(this.mouthTimer); this.mouthTimer = null; }
    const dock = document.getElementById('guide-dock');
    if (dock) dock.classList.remove('talking');
    this.applyMouth(0);
  },

  applyMouth(ry) {
    const m = document.querySelector('#guide-dock .rsvg-mouth');
    if (!m) return;
    const sm = m.querySelector('.rm-smile'), ts = m.querySelector('.rm-teeth-s');
    const op = m.querySelector('.rm-open'), to = m.querySelector('.rm-teeth-o'), tg = m.querySelector('.rm-tongue');
    if (ry <= 0.5) {
      if (sm) sm.style.display = ''; if (ts) ts.style.display = '';
      if (op) op.style.display = 'none'; if (to) to.style.display = 'none'; if (tg) tg.style.display = 'none';
    } else {
      if (sm) sm.style.display = 'none'; if (ts) ts.style.display = 'none';
      if (op) { op.style.display = ''; op.setAttribute('ry', ry); }
      if (to) to.style.display = ''; if (tg) tg.style.display = ry > 4 ? '' : 'none';
    }
  },

  startBlinkLoop() {
    if (this.blinkTimer) return;
    this.blinkTimer = setInterval(() => {
      const eyes = document.querySelector('#guide-dock .rsvg-eyes');
      if (!eyes) return;
      eyes.classList.add('blink');
      setTimeout(() => eyes.classList.remove('blink'), 155);
    }, 3400);
  },

  react(gesture, line, forceSpeak = false) {
    this.setGesture(gesture);
    if (line) this.setBubble(line);
    if (forceSpeak && line && state.sound) speak(line, 'en-US', undefined, undefined, { gesture });
  },

  introduce(screenName, force = false) {
    this.ensureDock();
    const cfg = AVATAR_SCRIPTS[screenName];
    const i18nLine = (typeof I18n !== 'undefined') ? I18n.introFor(screenName, this.name()) : null;
    if (!cfg && !i18nLine) return;
    const gesture = (cfg && cfg.gesture) || 'wave';
    const line = i18nLine || cfg.text.replace('{name}', this.name());
    const spLang = (i18nLine && typeof I18n !== 'undefined') ? I18n.speechLang() : 'en-US';
    this.setGesture(gesture);
    this.setBubble(line);
    const shouldSpeak = force || (this.autoIntro() && this.lastScreen !== screenName && !this.minimized);
    this.lastScreen = screenName;
    if (!shouldSpeak || !state.sound) return;
    if (spLang === 'en-US' && typeof VoiceStudio !== 'undefined') {
      VoiceStudio.tryPlayForScreen(this.who(), screenName, gesture).then(source => {
        if (!source && state.sound) {
          speak(line, spLang, undefined, undefined, { gesture });
        }
      });
    } else {
      speak(line, spLang, undefined, undefined, { gesture });
    }
  }
};
