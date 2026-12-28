// ===== Licensing, Free-Mode 20-Exercise Limit & Pricing =====
// Supports:
//  - Free mode restriction (20 exercises included before activation required)
//  - License key activation format: XXXXX-XXXXX-XXXXX-XXXXX (no spaces, 4x5 uppercase alphanumeric)
//  - Single-device (1) and multi-device (5 Family / 10 Classroom) tiers via SHA-256 hash verification
//  - Subscription-based & One-Time Lifetime payment plans (UI + Stripe/IAP checkout handoff note)

const FREE_LESSON_LIMIT = 20;
const FREE_EXERCISE_LIMIT = 20;
const LICENSE_KEY_RE = /^[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}$/;
const LICENSE_SIGNED_RE = /^LL1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
// ECDSA P-256 PUBLIC key ONLY (private signing key lives strictly in ../little-learners-admin-keygen/keys/private.jwk.json)
const LICENSE_PUBLIC_JWK = { kty: 'EC', x: 'koXeA8CObdcNMvspYTlZtOyocxPZqzVB1QY83aBJqNk', y: '9i9heEr7qJmYqevDdzTosyJi4Ihi-iJE0aYff8f31Yk', crv: 'P-256' };

function _fromB64Url(s) {
  const pad = s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// SHA-256 hashes only (plaintext keys live privately in LICENSE-KEYS-ADMIN.txt, never shipped to clients)
const LICENSE_HASHES = {
  '2d42ac6839ca5af901dd631164197b202a227882786e6e6f05392b4585073581': { tier: 'monthly-1', billing: 'subscription', plan: 'Monthly Subscription', maxDevices: 1, price: '$6.99/mo' },
  '0a6cb05fd2091075c353516fc1c03ceffdb20750d6c47053a27c467ddf7227f8': { tier: 'monthly-1', billing: 'subscription', plan: 'Monthly Subscription', maxDevices: 1, price: '$6.99/mo' },
  '60117ff71302fdfad9fecb88fb02afb60559ad35d869c94547f4b033c02c5265': { tier: 'monthly-1', billing: 'subscription', plan: 'Monthly Subscription', maxDevices: 1, price: '$6.99/mo' },
  '48d96c79af4560789173f8d71684f8915fec8357f6822b510263176b4167db15': { tier: 'monthly-1', billing: 'subscription', plan: 'Monthly Subscription', maxDevices: 1, price: '$6.99/mo' },
  '7566f6853166537d6b6e3ec2c043d47d9a5e710ca48e75c76baaee371be60291': { tier: 'monthly-1', billing: 'subscription', plan: 'Monthly Subscription', maxDevices: 1, price: '$6.99/mo' },
  '12d69cef07f890ab84e7f0a8e0298b7bf4c7c76e20c5460834e23883fb2c1ba8': { tier: 'annual-1', billing: 'subscription', plan: 'Annual Subscription (Single)', maxDevices: 1, price: '$34.99/yr' },
  '03a0bf3fd8a80144fc2e56e1d2a209dc8ae6406f5a951de0b3dceac5dfa743f0': { tier: 'annual-1', billing: 'subscription', plan: 'Annual Subscription (Single)', maxDevices: 1, price: '$34.99/yr' },
  'b5f126a0e3d7af8667e81d1cfd75bd3daa2095f13e33f5a0568dc46c2c1121c3': { tier: 'annual-1', billing: 'subscription', plan: 'Annual Subscription (Single)', maxDevices: 1, price: '$34.99/yr' },
  '0705b088943ebd1402df9a8c36e47a23689a2bc6e18e0e8bd8f2ee67738c8c60': { tier: 'annual-1', billing: 'subscription', plan: 'Annual Subscription (Single)', maxDevices: 1, price: '$34.99/yr' },
  '01a9d45cf05386d831ba183810e2dc85087996f7b0bd28081062429c44198bb1': { tier: 'annual-1', billing: 'subscription', plan: 'Annual Subscription (Single)', maxDevices: 1, price: '$34.99/yr' },
  'cf69534839fb22750e8f0203a48eadf4b28500457509348033afd10916b4c673': { tier: 'lifetime-1', billing: 'one-time', plan: 'One-Time Lifetime (Single)', maxDevices: 1, price: '$79.99 once' },
  'b86c5cccb90420d80092e3cac60df34bcfacaaf9c39f3670dfd39c5609e34929': { tier: 'lifetime-1', billing: 'one-time', plan: 'One-Time Lifetime (Single)', maxDevices: 1, price: '$79.99 once' },
  '619341e31d7fc5ab4ed23e17b9639814aeaa2d8f9b07d18962825f8b94099c34': { tier: 'lifetime-1', billing: 'one-time', plan: 'One-Time Lifetime (Single)', maxDevices: 1, price: '$79.99 once' },
  '8782bfa0dd9e9611062fbac7aa6a8dcb9176f53d272c538c75d3030fb61781d1': { tier: 'lifetime-1', billing: 'one-time', plan: 'One-Time Lifetime (Single)', maxDevices: 1, price: '$79.99 once' },
  'ec03b9523e148adcf04b9e9ee3faf28baade8d50d97d32679f343a0fd6d9870f': { tier: 'lifetime-1', billing: 'one-time', plan: 'One-Time Lifetime (Single)', maxDevices: 1, price: '$79.99 once' },
  '50c2c93b60ae11c39cc1df1446ec1b7465b9aefb1a192ecb09c52d2812bd41d4': { tier: 'annual-5', billing: 'subscription', plan: 'Annual Family (5 Devices)', maxDevices: 5, price: '$49.99/yr' },
  '9a0419337068652d7b013536e40c03fb82134622c9699ceb60f36d4b2c230441': { tier: 'annual-5', billing: 'subscription', plan: 'Annual Family (5 Devices)', maxDevices: 5, price: '$49.99/yr' },
  '32db6587e19feca4451c74ce8288e284bb6f1790a615752cac1c53b4662ad05f': { tier: 'annual-5', billing: 'subscription', plan: 'Annual Family (5 Devices)', maxDevices: 5, price: '$49.99/yr' },
  '5fdb1f6f2fee03773560e6fc1cd98cf2d76277b008203f4e565191a73e69437c': { tier: 'annual-5', billing: 'subscription', plan: 'Annual Family (5 Devices)', maxDevices: 5, price: '$49.99/yr' },
  'fca0d2424cd4608ea3c882b050612f368aabd0ea18b56b9ad019ebd04e10ad1f': { tier: 'annual-5', billing: 'subscription', plan: 'Annual Family (5 Devices)', maxDevices: 5, price: '$49.99/yr' },
  '764f59ce3dafb229448277ded6bef2f590fbb0791ae4ea6988a1810139c5420b': { tier: 'lifetime-5', billing: 'one-time', plan: 'One-Time Family (5 Devices)', maxDevices: 5, price: '$119.99 once' },
  'fff3cc151ab43b9ecf5abbb952ded1844f17eeb8663a392b29d24bf2b67704fa': { tier: 'lifetime-5', billing: 'one-time', plan: 'One-Time Family (5 Devices)', maxDevices: 5, price: '$119.99 once' },
  '0977d5a4b68314cad9ab9f47cd4947d5f0f31410dc68fd1f1b17c66f6bb278ac': { tier: 'lifetime-5', billing: 'one-time', plan: 'One-Time Family (5 Devices)', maxDevices: 5, price: '$119.99 once' },
  'f79deb583fa4e816fc05870f3c920d4a1e78b402de10c6fc0547c3fc1b7a7e72': { tier: 'lifetime-5', billing: 'one-time', plan: 'One-Time Family (5 Devices)', maxDevices: 5, price: '$119.99 once' },
  '8dd0a7138612cf0534e2b3ee5ec645b2bf2daf3ab7c56480edc859a5faff6983': { tier: 'lifetime-5', billing: 'one-time', plan: 'One-Time Family (5 Devices)', maxDevices: 5, price: '$119.99 once' },
  '0f8fbf12e7b3ece7e941d70e2c8ae4db098fc788479c563981aecaaad9a80618': { tier: 'lifetime-10', billing: 'one-time', plan: 'One-Time Classroom (10 Devices)', maxDevices: 10, price: '$199.99 once' },
  '00217d9f93e7d1b0dc7cacaa3671312f98d671ec1fc562207a67291fe4b94610': { tier: 'lifetime-10', billing: 'one-time', plan: 'One-Time Classroom (10 Devices)', maxDevices: 10, price: '$199.99 once' },
  'a70c67d1c42924fecdbf095a351374d5d39170e0555110c05735d0bebf030614': { tier: 'lifetime-10', billing: 'one-time', plan: 'One-Time Classroom (10 Devices)', maxDevices: 10, price: '$199.99 once' },
  '3b8befefafe708557b1081f9cc7c600a6af8b0b5291e8ce1532563a01760c045': { tier: 'lifetime-10', billing: 'one-time', plan: 'One-Time Classroom (10 Devices)', maxDevices: 10, price: '$199.99 once' },
  'a5ec927eefa63181ce7872e6751c896bf0ede09b2a542f4425c7acbf039f923b': { tier: 'lifetime-10', billing: 'one-time', plan: 'One-Time Classroom (10 Devices)', maxDevices: 10, price: '$199.99 once' },
  'f26dd5b8ef14a590deb7ca7f81d7a8486ffdc5a4cd47d6780927ac55f217170e': { tier: 'lifetime-100', billing: 'one-time', plan: 'One-Time Classroom (100 Devices)', maxDevices: 100, price: '$799.99 once' },
  '37ec426876ee992964b7d23e25686d7d882fa52da687ade4a0c651bc4d1fb237': { tier: 'lifetime-100', billing: 'one-time', plan: 'One-Time Classroom (100 Devices)', maxDevices: 100, price: '$799.99 once' },
  'aa8bb61043fefbfaeb0a23e2623b596948c5f81f7a0fd20087abf47721550b53': { tier: 'lifetime-100', billing: 'one-time', plan: 'One-Time Classroom (100 Devices)', maxDevices: 100, price: '$799.99 once' },
  '9e9ae678e6b2089407fb9edfb3ef2333bd7bd249b8d7b6b0b8a49c54b1a484c0': { tier: 'lifetime-100', billing: 'one-time', plan: 'One-Time Classroom (100 Devices)', maxDevices: 100, price: '$799.99 once' },
  '6b5a648cee80bd214d1f2f6dce50d25984c86921fd884ca5693ab55622f8d749': { tier: 'lifetime-100', billing: 'one-time', plan: 'One-Time Classroom (100 Devices)', maxDevices: 100, price: '$799.99 once' },
};

const PRICING_PLANS = [
  { id: 'free', name: 'Free Trial', billing: 'free', price: '$0', period: 'Default access', devices: '1 device', highlight: 'DEFAULT', features: ['Max 20 lessons unlocked', 'Max 20 exercises & quizzes', '20 Age 18+ Guides & voices', 'Preview all 6 subjects'] },
  { id: 'monthly-1', name: 'Monthly Single', billing: 'subscription', price: '$6.99', period: 'per month', devices: '1 device', highlight: '', features: ['Full 43,200 lessons & quizzes', 'Math, Science, Reading, Languages, Geo & History', 'Age 12+ Algebra & Parent Portal', 'Cancel anytime'] },
  { id: 'annual-5', name: 'Annual Family', billing: 'subscription', price: '$49.99', period: 'per year', devices: 'Up to 5 devices', highlight: '⭐ BEST VALUE', features: ['Full 43,200 lessons & quizzes', '5 activation slots for family', 'Saves 40% vs monthly billing', 'All future updates included'] },
  { id: 'lifetime-1', name: 'One-Time Single', billing: 'one-time', price: '$79.99', period: 'one-time', devices: '1 device', highlight: '', features: ['Pay once — own forever', 'No recurring subscription', 'Full 43,200-item library unlocked', 'Offline Windows / Mobile support'] },
  { id: 'lifetime-5', name: 'One-Time Family', billing: 'one-time', price: '$119.99', period: 'one-time', devices: 'Up to 5 devices', highlight: '👨‍👩‍👧 POPULAR', features: ['Pay once — own forever', '5 device activation slots', 'Full 43,200-item library unlocked', 'Great for siblings & tablets'] },
  { id: 'lifetime-100', name: 'One-Time Classroom', billing: 'one-time', price: '$799.99', period: 'one-time', devices: 'Up to 100 devices', highlight: '🏫 SCHOOLS', features: ['Pay once — own forever', '100 device activation slots', 'Built for schools & districts', 'All grades 1–6 + Age 12+ Math'] },
];

// Compact pure-JS SHA-256 (synchronous — works offline on file://, Electron, Capacitor & HTTPS)
function _sha256Hex(ascii) {
  const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words = [];
  const asciiBitLength = ascii.length * 8;
  let hash = _sha256Hex.h = _sha256Hex.h || [];
  let k = _sha256Hex.k = _sha256Hex.k || [];
  let primeCounter = k.length;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while (ascii.length % 64 - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  const h = hash.slice(0);
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, j += 16);
    const oldHash = h.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = h[0], e = h[4];
      const temp1 = h[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & h[5]) ^ (~e & h[6])) + k[i] + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
      h.unshift((temp1 + temp2) | 0);
      h[4] = (h[4] + temp1) | 0;
      h.pop();
    }
    for (let i = 0; i < 8; i++) h[i] = (h[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (h[i] >> (j * 8)) & 255;
      result += ((b < 16) ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

const License = {
  deviceId() {
    if (!state.deviceId) {
      const rnd = Math.floor(Math.random() * 0xffffffff).toString(16).toUpperCase().padStart(8, '0');
      state.deviceId = 'DEV-' + rnd;
      if (typeof save === 'function') save();
    }
    return state.deviceId;
  },

  isActive() {
    if (!state || !state.license) return false;
    const lic = state.license;
    if (lic.exp && lic.exp !== 'LIFETIME' && new Date().toISOString().slice(0, 10) > lic.exp) return false;
    if (lic.signed && lic.sigVerified) return true;
    return !!(lic.hash && LICENSE_HASHES[lic.hash]);
  },

  info() {
    if (!this.isActive()) return null;
    if (state.license.signed) {
      return { ...state.license, devices: state.license.devices || [this.deviceId()] };
    }
    const meta = LICENSE_HASHES[state.license.hash];
    return { ...meta, ...state.license, devices: state.license.devices || [this.deviceId()] };
  },

  freeUsed() {
    return Number((state && state.freeExercisesUsed) || 0);
  },

  freeRemaining() {
    return Math.max(0, FREE_EXERCISE_LIMIT - this.freeUsed());
  },

  lessonsUsed() {
    return (state && Array.isArray(state.freeLessonIds)) ? state.freeLessonIds.length : Number((state && state.freeLessonsUsed) || 0);
  },

  lessonsRemaining() {
    return Math.max(0, FREE_LESSON_LIMIT - this.lessonsUsed());
  },

  canStartExercise() {
    return this.isActive() || this.freeUsed() < FREE_EXERCISE_LIMIT;
  },

  canViewLesson(lessonId) {
    if (this.isActive()) return true;
    const ids = (state && Array.isArray(state.freeLessonIds)) ? state.freeLessonIds : [];
    if (lessonId && ids.includes(lessonId)) return true;
    return this.lessonsUsed() < FREE_LESSON_LIMIT;
  },

  recordLessonView(lessonId) {
    if (this.isActive()) return true;
    state.freeLessonIds = Array.isArray(state.freeLessonIds) ? state.freeLessonIds : [];
    if (lessonId && !state.freeLessonIds.includes(lessonId)) {
      if (state.freeLessonIds.length >= FREE_LESSON_LIMIT) return false;
      state.freeLessonIds.push(lessonId);
      state.freeLessonsUsed = state.freeLessonIds.length;
      if (typeof save === 'function') save();
    }
    return true;
  },

  recordExerciseUse() {
    if (this.isActive()) return true;
    state.freeExercisesUsed = this.freeUsed() + 1;
    if (typeof save === 'function') save();
    return state.freeExercisesUsed <= FREE_EXERCISE_LIMIT;
  },

  normalizeKey(raw) {
    return String(raw || '').toUpperCase().replace(/\s+/g, '');
  },

  maskKey(k) {
    const clean = this.normalizeKey(k);
    if (!LICENSE_KEY_RE.test(clean)) return '•••••-•••••-•••••-•••••';
    const parts = clean.split('-');
    return `${parts[0]}-•••••-•••••-${parts[3]}`;
  },

  async activateSignedKey(rawKey, deviceLabel) {
    const key = String(rawKey || '').trim();
    if (!LICENSE_SIGNED_RE.test(key)) {
      return { ok: false, error: 'Invalid signed key format (expected LL1.<payload>.<signature>).' };
    }
    if (typeof crypto === 'undefined' || !crypto.subtle) {
      return { ok: false, error: 'Web Crypto signature verification is unavailable in this environment.' };
    }
    try {
      const parts = key.split('.');
      const payloadB64 = parts[1], sigB64 = parts[2];
      const pubKey = await crypto.subtle.importKey('jwk', LICENSE_PUBLIC_JWK, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      const signedBytes = new TextEncoder().encode('LL1.' + payloadB64);
      const sigBytes = _fromB64Url(sigB64);
      const valid = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pubKey, sigBytes, signedBytes);
      if (!valid) return { ok: false, error: 'Invalid signature! This activation key was tampered with or not signed by Little Learners.' };

      const payload = JSON.parse(new TextDecoder().decode(_fromB64Url(payloadB64)));
      const devId = (deviceLabel || '').trim().toUpperCase() || this.deviceId();
      if (payload.cid !== '*' && payload.cid !== devId) {
        return { ok: false, error: `Key is bound to Computer ID ${payload.cid}, not this device (${devId}).` };
      }
      const today = new Date().toISOString().slice(0, 10);
      if (payload.exp && payload.exp !== 'LIFETIME' && today > payload.exp) {
        return { ok: false, error: `Subscription key expired on ${payload.exp}. Renew to obtain a new key.` };
      }

      const maxDev = Number(payload.max) || 1;
      const devices = [devId];
      state.license = {
        signed: true,
        sigVerified: true,
        jti: payload.jti || '',
        cid: payload.cid,
        masked: `LL1-${(payload.jti || 'KEY').slice(0, 6)}`,
        tier: payload.tier,
        plan: payload.plan,
        billing: payload.billing,
        price: payload.price || '',
        maxDevices: maxDev,
        devices,
        exp: payload.exp || 'LIFETIME',
        activatedAt: today,
      };
      if (typeof save === 'function') save();
      return { ok: true, license: this.info() };
    } catch (err) {
      return { ok: false, error: 'Could not verify signed key: ' + err.message };
    }
  },

  async activateKeyAsync(rawKey, deviceLabel) {
    const trimmed = String(rawKey || '').trim();
    if (trimmed.startsWith('LL1.')) return this.activateSignedKey(trimmed, deviceLabel);
    return this.activateKey(rawKey, deviceLabel);
  },

  activateKey(rawKey, deviceLabel) {
    const raw = String(rawKey || '');
    if (/\s/.test(raw.trim())) {
      return { ok: false, error: 'License key must contain NO blank spaces (format: XXXXX-XXXXX-XXXXX-XXXXX).' };
    }
    const key = raw.trim().toUpperCase();
    if (!LICENSE_KEY_RE.test(key)) {
      return { ok: false, error: 'Invalid format. Use 4 groups of 5 characters separated by hyphens: XXXXX-XXXXX-XXXXX-XXXXX.' };
    }
    const hash = _sha256Hex('LL-KEY-V1:' + key);
    const meta = LICENSE_HASHES[hash];
    if (!meta) {
      return { ok: false, error: 'License key not recognized. Check your characters and try again.' };
    }
    const devId = (deviceLabel || '').trim() || this.deviceId();
    const prev = (state.license && state.license.hash === hash) ? (state.license.devices || []) : [];
    const devices = prev.slice();
    if (!devices.includes(devId)) {
      if (devices.length >= meta.maxDevices) {
        return { ok: false, error: `Device limit reached (${devices.length}/${meta.maxDevices}). Release a device slot first or upgrade to a Multi-Device plan.` };
      }
      devices.push(devId);
    }
    state.license = {
      hash,
      masked: this.maskKey(key),
      tier: meta.tier,
      plan: meta.plan,
      billing: meta.billing,
      price: meta.price,
      maxDevices: meta.maxDevices,
      devices,
      activatedAt: new Date().toISOString().slice(0, 10),
    };
    if (typeof save === 'function') save();
    return { ok: true, license: this.info() };
  },

  releaseDevice(devId) {
    if (!this.isActive()) return;
    state.license.devices = (state.license.devices || []).filter(d => d !== devId);
    if (!state.license.devices.length) state.license = null;
    if (typeof save === 'function') save();
  },

  deactivate() {
    state.license = null;
    if (typeof save === 'function') save();
  },

  statusBannerHtml() {
    if (this.isActive()) {
      const info = this.info();
      return `<button class="lic-banner active" data-act="nav" data-arg="licensingView">
        <span>✅ <b>${esc(info.plan)}</b> · ${info.devices.length}/${info.maxDevices} device${info.maxDevices > 1 ? 's' : ''} active</span>
        <span>Manage ›</span>
      </button>`;
    }
    const rem = this.freeRemaining();
    const lRem = this.lessonsRemaining();
    const cls = (rem <= 5 || lRem <= 5) ? 'warn' : 'free';
    return `<button class="lic-banner ${cls}" data-act="nav" data-arg="licensingView">
      <span>${(rem > 0 || lRem > 0) ? `🆓 <b>Free Trial:</b> ${this.lessonsUsed()}/${FREE_LESSON_LIMIT} lessons · ${this.freeUsed()}/${FREE_EXERCISE_LIMIT} exercises &amp; quizzes` : `🔒 <b>Free Trial Limit Reached (20/20 lessons &amp; 20/20 exercises)</b>`}</span>
      <span>Unlock Full Access ›</span>
    </button>`;
  }
};

let pendingCheckoutPlan = null;

function licensingView() {
  const active = License.isActive();
  const info = License.info();
  const rem = License.freeRemaining();
  const lRem = License.lessonsRemaining();
  const devId = License.deviceId();
  const hasProfile = !!(typeof kid === 'function' && kid());

  const planCards = PRICING_PLANS.map(p => `
    <div class="card price-card ${p.highlight ? 'featured' : ''}">
      ${p.highlight ? `<div class="price-badge">${p.highlight}</div>` : ''}
      <h3>${esc(p.name)}</h3>
      <div class="price-amt">${esc(p.price)}</div>
      <div class="price-per">${esc(p.period)} · <b>${esc(p.devices)}</b></div>
      <ul class="price-list">${p.features.map(f => `<li>✓ ${esc(f)}</li>`).join('')}</ul>
      ${p.id === 'free'
        ? `<button class="btn" data-act="nav" data-arg="profiles">${active ? 'Included in Pro →' : `Try Free Trial (${License.lessonsUsed()}/20L · ${License.freeUsed()}/20Q) →`}</button>`
        : `<button class="btn primary" data-act="selectPlan" data-arg="${p.id}">${p.billing === 'subscription' ? 'Select Subscription' : 'Select One-Time Plan'}</button>`}
    </div>`).join('');

  const activeBox = active ? `
    <div class="card lic-active-card">
      <h3>✅ Full Access Active — ${esc(info.plan)}</h3>
      <div class="caption">Key: <code>${esc(info.masked)}</code> · Billing: <b>${esc(info.billing)}</b> (${esc(info.price)}) · Expires: <b>${esc(info.exp || 'LIFETIME')}</b> · Activated: ${esc(info.activatedAt)}</div>
      <div class="caption">Device Slots: <b>${info.devices.length} / ${info.maxDevices}</b> (${info.maxDevices === 1 ? 'Single-Device' : `Multi-Device up to ${info.maxDevices}`})</div>
      <div class="dev-list">${info.devices.map(d => `<span class="dev-chip">${esc(d)} ${d === devId ? '(this device)' : ''}<button data-act="relDev" data-arg="${esc(d)}" title="Release slot">✕</button></span>`).join('')}</div>
      ${info.maxDevices > 1 ? `
        <form id="add-dev-form" class="row" style="margin-top:10px;justify-content:flex-start">
          <input id="add-dev-id" type="text" placeholder="Register another device ID (e.g. TABLET-2)" maxlength="24" class="lic-input">
          <button type="submit" class="btn">+ Add Device Slot</button>
        </form>` : ''}
      <div class="row" style="justify-content:flex-start;margin-top:10px">
        <button class="btn" data-act="deactivateLic">Deactivate License</button>
        <button class="btn primary" data-act="nav" data-arg="profiles">Continue to Learner Profiles →</button>
      </div>
    </div>` : '';

  return `${topbar('Little Learners · Academy &amp; Licensing', hasProfile ? 'home' : '')}
    <div class="card brand-hero">
      <div class="brand-sub">Powered by Google Antigravity</div>
      <div class="brand-title">Little Learners Academy</div>
      <p class="caption">Default mode is <b>Free Trial</b> (max <b>20 lessons</b> &amp; <b>20 exercises/quizzes</b>). Choose a Subscription or One-Time Plan, or enter your Activation Key below to unlock all <b>61,200 lessons &amp; exercises</b> (incl. the 18,000-item Language Mastery Studio).</p>
      <div class="row" style="gap:10px;flex-wrap:wrap">
        <button class="btn primary" data-act="nav" data-arg="profiles">${active ? 'Open Learner Profiles (Full Access) →' : `Continue to Learner Profiles (Free: ${License.lessonsUsed()}/20L · ${License.freeUsed()}/20Q) →`}</button>
        <button class="btn" data-act="openGuidePicker">Preview 20 Age 18+ Guides</button>
      </div>
      <div class="hero-metrics">
        <div class="hero-metric"><strong>61,200+</strong><span>Curated Lessons &amp; Exercises</span></div>
        <div class="hero-metric"><strong>6 Disciplines</strong><span>Core K–12 Mastery</span></div>
        <div class="hero-metric"><strong>360° &amp; 62 Maps</strong><span>Interactive Atlas &amp; Planets</span></div>
        <div class="hero-metric"><strong>EN · FR · ES</strong><span>Multilingual &amp; Offline-Ready</span></div>
      </div>
    </div>
    ${!active && (rem === 0 || lRem === 0) ? `<div class="card lic-lock-alert"><b>🔒 Free Trial Limit Reached (${License.lessonsUsed()}/20 lessons · ${License.freeUsed()}/20 exercises &amp; quizzes).</b> Enter a license key or pick a Subscription / One-Time plan below to unlock full access!</div>` : ''}
    ${activeBox}
    <h2 class="sec-title">💳 Subscription &amp; One-Time Payment Plans</h2>
    <div class="price-grid">${planCards}</div>
    ${pendingCheckoutPlan ? (typeof PaymentHub !== 'undefined' ? PaymentHub.renderCheckout(pendingCheckoutPlan, devId) : `<div class="card checkout-note"><h3>🛒 Selected Plan: ${esc(pendingCheckoutPlan.name)}</h3></div>`) : ''}
    <div class="card lic-key-card">
      <h3>🔑 Activate Full Access with a License Key</h3>
      <p class="caption">Supports <b>both</b> classic <code>XXXXX-XXXXX-XXXXX-XXXXX</code> codes (no spaces) <b>and</b> Computer-ID signed keys (<code>LL1.…</code>) from the private Admin Key Generator.</p>
      <form id="lic-form" class="lic-form" autocomplete="off">
        <input id="lic-input" type="text" placeholder="XXXXX-XXXXX-XXXXX-XXXXX or LL1...." class="lic-input lic-key-inp" spellcheck="false" />
        <button type="submit" class="btn primary">Activate ✅</button>
      </form>
      <div id="lic-msg" class="lic-msg"></div>
      <div class="row" style="justify-content:flex-start;margin-top:8px;gap:8px;flex-wrap:wrap">
        <span class="caption">This Computer ID: <code id="my-cid">${esc(devId)}</code></span>
        <button type="button" class="btn" id="copy-cid-btn" style="padding:4px 10px;font-size:.82rem">📋 Copy Computer ID</button>
      </div>
    </div>
    <p class="footnote">“Little Learners” · Powered by Google Antigravity · Offline-Ready Learning Suite</p>`;
}

function bindLicensingForms() {
  if (typeof PaymentHub !== 'undefined') PaymentHub.bindForms();
  const form = document.getElementById('lic-form');
  const inp = document.getElementById('lic-input');
  const msg = document.getElementById('lic-msg');
  if (inp) {
    inp.addEventListener('input', () => {
      const v = inp.value.trim();
      // Preserve exact case for base64url signed LL1 keys; uppercase classic 4x5 codes
      if (!v.startsWith('LL1.') && !v.startsWith('ll1.')) {
        inp.value = inp.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
      }
    });
  }
  const copyCid = document.getElementById('copy-cid-btn');
  if (copyCid) {
    copyCid.onclick = () => {
      const cid = License.deviceId();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cid).then(() => { copyCid.textContent = '✅ Copied!'; setTimeout(() => { copyCid.textContent = '📋 Copy Computer ID'; }, 1500); });
      }
    };
  }
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const res = await License.activateKeyAsync(inp.value);
      if (res.ok) {
        beep('win');
        render();
      } else if (msg) {
        msg.textContent = '❌ ' + res.error;
        msg.className = 'lic-msg err';
      }
    });
  }
  const devForm = document.getElementById('add-dev-form');
  if (devForm) {
    devForm.addEventListener('submit', e => {
      e.preventDefault();
      const did = (document.getElementById('add-dev-id').value || '').trim().toUpperCase();
      if (!did || !License.isActive()) return;
      const info = License.info();
      if (info.devices.includes(did)) { render(); return; }
      if (info.devices.length >= info.maxDevices) {
        alert(`Device limit reached (${info.devices.length}/${info.maxDevices}). Release a slot first.`);
        return;
      }
      state.license.devices.push(did);
      save();
      render();
    });
  }
}
