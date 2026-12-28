// ===== Guide Voice Studio (Age 18 Young-Adult Guides: Leo & Maya) =====
// Supports custom recorded/uploaded voice clips via IndexedDB or bundled assets/audio/<leo|maya>/<screen>.mp3,
// paired with natural young-adult Web Speech API voices (matching Age 18 cleanly).

const VoiceStudio = {
  dbName: 'little-learners-voices',
  storeName: 'clips',
  _dbPromise: null,
  _audio: null,
  _objectUrl: null,
  _clipKeys: new Set(),
  _recorder: null,
  _recChunks: [],
  _recordingKey: null,

  openDB() {
    if (this._dbPromise) return this._dbPromise;
    this._dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return resolve(null);
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return this._dbPromise;
  },

  clipKey(who, screenName) {
    return `${who === 'boy' ? 'leo' : 'maya'}:${screenName}`;
  },

  async refreshKeys() {
    const db = await this.openDB();
    if (!db) return;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).getAllKeys();
        req.onsuccess = () => {
          this._clipKeys = new Set(req.result || []);
          if (typeof Avatar !== 'undefined') Avatar.renderDock();
          resolve();
        };
        req.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  },

  hasClip(who, screenName) {
    return this._clipKeys.has(this.clipKey(who, screenName));
  },

  countFor(who) {
    const prefix = (who === 'boy' ? 'leo' : 'maya') + ':';
    let n = 0;
    this._clipKeys.forEach(k => { if (String(k).startsWith(prefix)) n++; });
    return n;
  },

  async getClip(who, screenName) {
    const db = await this.openDB();
    if (!db) return null;
    const key = this.clipKey(who, screenName);
    return new Promise(resolve => {
      try {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  },

  async saveClip(who, screenName, blob) {
    const db = await this.openDB();
    if (!db) throw new Error('Offline audio storage is unavailable in this browser.');
    const key = this.clipKey(who, screenName);
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, 'readwrite');
      tx.objectStore(this.storeName).put(blob, key);
      tx.oncomplete = () => {
        this._clipKeys.add(key);
        if (typeof Avatar !== 'undefined') Avatar.renderDock();
        resolve();
      };
      tx.onerror = () => reject(tx.error || new Error('Could not save audio clip.'));
    });
  },

  async deleteClip(who, screenName) {
    const db = await this.openDB();
    if (!db) return;
    const key = this.clipKey(who, screenName);
    return new Promise(resolve => {
      const tx = db.transaction(this.storeName, 'readwrite');
      tx.objectStore(this.storeName).delete(key);
      tx.oncomplete = () => {
        this._clipKeys.delete(key);
        if (typeof Avatar !== 'undefined') Avatar.renderDock();
        resolve();
      };
      tx.onerror = () => resolve();
    });
  },

  stopAudio() {
    if (this._audio) {
      try { this._audio.pause(); this._audio.src = ''; } catch { /* ignore */ }
      this._audio = null;
    }
    if (this._objectUrl) {
      try { URL.revokeObjectURL(this._objectUrl); } catch { /* ignore */ }
      this._objectUrl = null;
    }
  },

  playBlob(blob, gesture) {
    return new Promise(resolve => {
      this.stopAudio();
      if (typeof cancelSpeech === 'function') cancelSpeech();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      this._audio = audio;
      this._objectUrl = url;
      audio.onplay = () => {
        if (typeof Avatar !== 'undefined') Avatar.startTalking(gesture || 'wave');
      };
      audio.onended = () => {
        this.stopAudio();
        if (typeof Avatar !== 'undefined') Avatar.stopTalking();
        resolve(true);
      };
      audio.onerror = () => {
        this.stopAudio();
        if (typeof Avatar !== 'undefined') Avatar.stopTalking();
        resolve(false);
      };
      audio.play().catch(() => {
        this.stopAudio();
        if (typeof Avatar !== 'undefined') Avatar.stopTalking();
        resolve(false);
      });
    });
  },

  async tryPlayForScreen(who, screenName, gesture) {
    // 1. Play custom recorded / uploaded real 8yo voice clip from IndexedDB
    if (this.hasClip(who, screenName)) {
      const blob = await this.getClip(who, screenName);
      if (blob) {
        const ok = await this.playBlob(blob, gesture);
        if (ok) return 'recorded';
      }
    }
    // 2. Try bundled real voice MP3 inside assets/audio/<leo|maya>/<screenName>.mp3
    if (typeof Audio !== 'undefined' && typeof location !== 'undefined' && /^https?:/.test(location.protocol || '')) {
      const folder = who === 'boy' ? 'leo' : 'maya';
      const src = `assets/audio/${folder}/${screenName}.mp3`;
      try {
        const r = await fetch(src, { method: 'HEAD' });
        if (r.ok) {
          this.stopAudio();
          if (typeof cancelSpeech === 'function') cancelSpeech();
          const audio = new Audio(src);
          this._audio = audio;
          audio.onplay = () => { if (typeof Avatar !== 'undefined') Avatar.startTalking(gesture || 'wave'); };
          audio.onended = () => { this.stopAudio(); if (typeof Avatar !== 'undefined') Avatar.stopTalking(); };
          audio.onerror = () => { this.stopAudio(); if (typeof Avatar !== 'undefined') Avatar.stopTalking(); };
          await audio.play();
          return 'bundled';
        }
      } catch { /* fall through to Web Speech API */ }
    }
    return null;
  },

  // Describes the active voice source for Leo & Maya (Age 18 young-adult guides).
  describeActiveVoice(who, screenName) {
    if (screenName && this.hasClip(who, screenName)) {
      return { kind: 'recorded', badge: '🎙️ Custom Clip', detail: 'Playing your recorded/uploaded 18-year-old guide voice clip.' };
    }
    if (typeof findVoiceFor === 'function') {
      const v = findVoiceFor('en-US', who === 'boy');
      if (v && typeof isNaturalVoice === 'function' && isNaturalVoice(v)) {
        return { kind: 'natural-tts', badge: '⭐ Natural Voice', detail: `Using natural young-adult voice: ${v.name}` };
      }
      if (v) {
        return {
          kind: 'desktop-tts',
          badge: '🔊 Desktop Voice',
          detail: `Using installed desktop voice "${v.name}" at natural Age 18 pitch. Open in Microsoft Edge for Neural voices or upload custom clips below.`
        };
      }
    }
    return { kind: 'none', badge: '🔇 No Voice', detail: 'Upload or record custom voice clips below.' };
  },

  async startRecording(who, screenName, onDone, onError) {
    if (this._recorder && this._recorder.state === 'recording') {
      this._recorder.stop();
      return;
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onError) onError('Microphone recording is only supported in a browser over HTTPS or localhost. You can upload an MP3/WAV/M4A file instead!');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      this._recChunks = [];
      this._recordingKey = this.clipKey(who, screenName);
      this._recorder = rec;
      rec.ondataavailable = e => { if (e.data && e.data.size > 0) this._recChunks.push(e.data); };
      rec.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(this._recChunks, { type: rec.mimeType || 'audio/webm' });
        this._recorder = null;
        this._recordingKey = null;
        try {
          await this.saveClip(who, screenName, blob);
          if (onDone) onDone(blob);
        } catch (err) {
          if (onError) onError(err.message);
        }
      };
      rec.start();
    } catch {
      if (onError) onError('Microphone access was blocked or unavailable. Use Upload MP3/WAV to attach a real 8yo voice clip instead.');
    }
  },

  stopRecording() {
    if (this._recorder && this._recorder.state === 'recording') {
      this._recorder.stop();
    }
  },

  // Renders the custom voice clip studio panel inside the Voice Settings modal
  renderStudioSection(who, container) {
    if (!container) return;
    const nm = who === 'boy' ? 'Leo (Age 18)' : 'Maya (Age 18)';
    const screens = Object.keys(typeof AVATAR_SCRIPTS !== 'undefined' ? AVATAR_SCRIPTS : {});
    const count = this.countFor(who);
    const info = this.describeActiveVoice(who, (typeof screen !== 'undefined' && screen.name) || 'home');

    const rows = screens.map(sc => {
      const has = this.hasClip(who, sc);
      const isRec = this._recordingKey === this.clipKey(who, sc);
      const text = (AVATAR_SCRIPTS[sc].text || '').replace('{name}', who === 'boy' ? 'Leo' : 'Maya');
      return `<div class="vs-row ${has ? 'has-clip' : ''}" data-vs-sc="${esc(sc)}">
        <div class="vs-info">
          <b>${esc(sc)}</b> ${has ? '<span class="vs-tag ok">🎙️ Custom Clip</span>' : '<span class="vs-tag">Voice TTS</span>'}
          <div class="vs-line">${esc(text)}</div>
        </div>
        <div class="vs-actions">
          <button type="button" class="vs-btn rec ${isRec ? 'active' : ''}" data-vs-act="rec" data-vs-sc="${esc(sc)}">${isRec ? '⏹ Stop' : '🔴 Rec'}</button>
          <label class="vs-btn up">📁 Upload<input type="file" accept="audio/*" data-vs-file="${esc(sc)}" hidden></label>
          ${has ? `<button type="button" class="vs-btn play" data-vs-act="play" data-vs-sc="${esc(sc)}">▶</button><button type="button" class="vs-btn del" data-vs-act="del" data-vs-sc="${esc(sc)}">🗑️</button>` : ''}
        </div>
      </div>`;
    }).join('');

    container.innerHTML = `
      <div class="vs-head">
        <h3>🎙️ Custom Voice Clips — ${esc(nm)} (${count}/${screens.length} saved)</h3>
        <div class="vs-status ok">${esc(info.badge)}: ${esc(info.detail)}</div>
        <p class="vs-tip">Leo and Maya are now <b>18-year-old young-adult guides</b>, so built-in natural OS voices match their age cleanly! Optionally record or upload <b>.mp3 / .wav / .m4a</b> clips below to customize any section offline.</p>
      </div>
      <div class="vs-list">${rows}</div>
      <div id="vs-msg" class="vs-msg"></div>`;

    const msgEl = container.querySelector('#vs-msg');
    const showMsg = (t, isErr = false) => {
      if (!msgEl) return;
      msgEl.textContent = t;
      msgEl.className = 'vs-msg ' + (isErr ? 'err' : 'ok');
    };

    container.querySelectorAll('[data-vs-act]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const sc = btn.dataset.vsSc;
        const act = btn.dataset.vsAct;
        if (act === 'rec') {
          if (this._recordingKey === this.clipKey(who, sc)) {
            this.stopRecording();
            showMsg(`Saving recording for "${sc}"...`);
          } else {
            showMsg(`Recording "${sc}" — speak now, then tap Stop!`);
            await this.startRecording(who, sc, () => {
              showMsg(`Saved real 8yo voice clip for "${sc}"!`);
              this.renderStudioSection(who, container);
            }, err => showMsg(err, true));
            this.renderStudioSection(who, container);
          }
        } else if (act === 'play') {
          const blob = await this.getClip(who, sc);
          if (blob) { showMsg(`Playing "${sc}"...`); await this.playBlob(blob, 'wave'); }
        } else if (act === 'del') {
          await this.deleteClip(who, sc);
          showMsg(`Removed clip for "${sc}".`);
          this.renderStudioSection(who, container);
        }
      });
    });

    container.querySelectorAll('[data-vs-file]').forEach(inp => {
      inp.addEventListener('change', async () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        try {
          await this.saveClip(who, inp.dataset.vsFile, f);
          showMsg(`Uploaded "${f.name}" for "${inp.dataset.vsFile}"!`);
          this.renderStudioSection(who, container);
        } catch (err) {
          showMsg(err.message, true);
        }
      });
    });
  }
};

if (typeof document !== 'undefined') {
  VoiceStudio.refreshKeys();
}
